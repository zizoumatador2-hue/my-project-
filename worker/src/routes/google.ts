import { Hono, type Context } from 'hono';
import { deleteCookie, getCookie, setCookie } from 'hono/cookie';
import type { AppEnv } from '../env';
import { audit } from '../lib/audit';
import { createSession } from '../lib/auth';
import {
  authorizationUrl, displayNameFrom, ensureIdentitiesTable, exchangeCode, googleConfigured, newOAuthState, openState,
  OAUTH_COOKIE, OAUTH_COOKIE_PATH, OAUTH_TTL_MS, safeNext, sealState, unusablePassword, validateIdToken,
  type GoogleErrorCode, type GoogleMode, type OAuthState,
} from '../lib/google';
import { rateLimit } from '../lib/ratelimit';
import { getSettings } from '../lib/settings';
import { clientIp, HttpError, newId, now } from '../lib/util';

const r = new Hono<AppEnv>();

function fail(c: Context<AppEnv>, code: GoogleErrorCode, mode: GoogleMode = 'login', next = '/') {
  const page = mode === 'link' ? '/account' : mode === 'signup' ? '/signup' : '/login';
  const q = new URLSearchParams({ google_error: code });
  if (next !== '/' && mode !== 'link') q.set('next', next);
  return c.redirect(`${page}?${q}`, 302);
}

function clearStateCookie(c: Context<AppEnv>) {
  deleteCookie(c, OAUTH_COOKIE, { path: OAUTH_COOKIE_PATH, secure: c.env.ENVIRONMENT === 'production' });
}

/** Step 1: browser navigates here; we set the signed state cookie and redirect to Google. */
r.get('/auth/google/start', async (c) => {
  const q = c.req.query();
  const mode: GoogleMode = q.mode === 'link' ? 'link' : q.mode === 'signup' ? 'signup' : 'login';
  const next = safeNext(q.next);
  if (!googleConfigured(c.env)) return fail(c, 'not_configured', mode, next);
  try {
    await rateLimit(c.env, 'google-start', clientIp(c.req.raw), 30, 15 * 60_000);
  } catch {
    return fail(c, 'rate_limited', mode, next);
  }
  const user = c.get('user');
  if (mode === 'link' && !user) return c.redirect(`/login?next=${encodeURIComponent('/account')}`, 302);
  const s = await newOAuthState({
    redirectUri: `${new URL(c.req.url).origin}/api/auth/google/callback`,
    next,
    mode,
    consent: q.consent === '1',
    uid: mode === 'link' ? user!.id : null,
  });
  setCookie(c, OAUTH_COOKIE, await sealState(c.env.SESSION_SECRET!, s), {
    httpOnly: true,
    secure: c.env.ENVIRONMENT === 'production',
    sameSite: 'Lax', // Google returns via a top-level GET, which Lax allows.
    path: OAUTH_COOKIE_PATH,
    maxAge: OAUTH_TTL_MS / 1000,
  });
  return c.redirect(await authorizationUrl(c.env, s), 302);
});

/** Step 2: Google redirects back here with ?code&state (or ?error). */
r.get('/auth/google/callback', async (c) => {
  const env = c.env;
  const ip = clientIp(c.req.raw);
  if (!googleConfigured(env)) return fail(c, 'not_configured');
  const raw = getCookie(c, OAUTH_COOKIE);
  clearStateCookie(c);
  const s: OAuthState | null = await openState(env.SESSION_SECRET!, raw);
  const mode = s?.mode ?? 'login';
  const next = s?.next ?? '/';
  const q = c.req.query();
  if (q.error) return fail(c, q.error === 'access_denied' ? 'cancelled' : 'provider_error', mode, next);
  if (!s || !q.state || !q.code || !(q.state.length < 512 && q.state === s.state)) {
    await audit(env, { actorId: null, action: 'user.google_invalid_state', ip });
    return fail(c, 'invalid_state', mode, next);
  }
  try {
    await rateLimit(env, 'google-callback', ip, 30, 15 * 60_000);
  } catch {
    return fail(c, 'rate_limited', mode, next);
  }

  let payload: Record<string, unknown> | null;
  try {
    payload = await exchangeCode(env, q.code, s);
  } catch {
    payload = null;
  }
  const claims = validateIdToken(payload, env.GOOGLE_CLIENT_ID!, s.nonce);
  if (claims === 'email_unverified') return fail(c, 'email_unverified', mode, next);
  if (!claims) return fail(c, 'provider_error', mode, next);

  await ensureIdentitiesTable(env);
  const t = now();
  const identity = await env.DB.prepare('SELECT user_id FROM user_identities WHERE provider = ? AND subject = ?')
    .bind('google', claims.sub).first<{ user_id: string }>();

  let userId: string;
  if (identity) {
    // Known Google account → sign in to the account it is linked to.
    if (s.mode === 'link' && identity.user_id !== s.uid) return fail(c, 'link_conflict', 'link');
    userId = identity.user_id;
    await env.DB.prepare('UPDATE user_identities SET email = ?, name = ?, picture = ?, last_login_at = ? WHERE provider = ? AND subject = ?')
      .bind(claims.email, claims.name ?? null, claims.picture ?? null, t, 'google', claims.sub).run();
  } else if (s.mode === 'link') {
    // Signed-in user connecting Google from the account page. Same e-mail only, so one person = one account.
    const me = c.get('user');
    if (!me || me.id !== s.uid) return fail(c, 'invalid_state', 'link');
    if (me.email.toLowerCase() !== claims.email) return fail(c, 'email_mismatch', 'link');
    const other = await env.DB.prepare('SELECT 1 FROM user_identities WHERE user_id = ? AND provider = ?').bind(me.id, 'google').first();
    if (other) return fail(c, 'link_conflict', 'link');
    await env.DB.prepare('INSERT INTO user_identities (provider, subject, user_id, email, name, picture, created_at, last_login_at) VALUES (?,?,?,?,?,?,?,?)')
      .bind('google', claims.sub, me.id, claims.email, claims.name ?? null, claims.picture ?? null, t, t).run();
    await audit(env, { actorId: me.id, action: 'user.google_linked', subjectType: 'user', subjectId: me.id, ip });
    return c.redirect('/account?google=linked', 302);
  } else {
    const existing = await env.DB.prepare('SELECT id FROM users WHERE email = ?').bind(claims.email).first<{ id: string }>();
    if (existing) {
      // Never merge silently: an account with this e-mail already exists (password signups don't verify e-mail,
      // so auto-linking would let whoever registered the address first keep access). The owner signs in and links.
      await audit(env, { actorId: null, action: 'user.google_account_exists', subjectType: 'user', subjectId: existing.id, ip });
      return fail(c, 'account_exists', 'login', next);
    }
    if (!s.consent) return fail(c, 'terms_required', 'signup', next);
    const settings = await getSettings(env);
    if (!settings.flags.signups_enabled) return fail(c, 'signups_disabled', 'signup', next);
    userId = newId('usr');
    const pw = unusablePassword();
    // Google sign-ups are always plain users; staff roles are granted only by an admin (or the existing bootstrap rule on password signup).
    await env.DB.batch([
      env.DB.prepare('INSERT INTO users (id, email, password_hash, password_salt, display_name, role, created_at, last_seen_at) VALUES (?,?,?,?,?,?,?,?)')
        .bind(userId, claims.email, pw.hash, pw.salt, displayNameFrom(claims), 'user', t, t),
      env.DB.prepare('INSERT INTO user_identities (provider, subject, user_id, email, name, picture, created_at, last_login_at) VALUES (?,?,?,?,?,?,?,?)')
        .bind('google', claims.sub, userId, claims.email, claims.name ?? null, claims.picture ?? null, t, t),
    ]);
    await audit(env, { actorId: userId, action: 'user.signup_google', subjectType: 'user', subjectId: userId, ip });
  }

  const u = await env.DB.prepare('SELECT status FROM users WHERE id = ?').bind(userId).first<{ status: string }>();
  if (!u) return fail(c, 'provider_error', mode, next);
  if (u.status !== 'active') return fail(c, 'suspended', mode, next);
  await env.DB.prepare('UPDATE users SET failed_logins = 0, locked_until = NULL, last_seen_at = ? WHERE id = ?').bind(t, userId).run();
  await audit(env, { actorId: userId, action: 'user.login_google', subjectType: 'user', subjectId: userId, ip });
  const prev = c.get('sessionId');
  if (prev) await env.DB.prepare('DELETE FROM sessions WHERE id = ?').bind(prev).run(); // no session fixation / stale rows
  await createSession(c, userId);
  return c.redirect(safeNext(next), 302);
});

/** Linked providers for the account page. */
r.get('/auth/identities', async (c) => {
  const u = c.get('user');
  if (!u) throw new HttpError(401, 'unauthenticated', 'يجب تسجيل الدخول.');
  if (!googleConfigured(c.env)) return c.json({ google: null });
  await ensureIdentitiesTable(c.env);
  const g = await c.env.DB.prepare('SELECT email, picture, created_at, last_login_at FROM user_identities WHERE user_id = ? AND provider = ?')
    .bind(u.id, 'google').first<{ email: string; picture: string | null; created_at: number; last_login_at: number | null }>();
  return c.json({ google: g ?? null });
});

export default r;
