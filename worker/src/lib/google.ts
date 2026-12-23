import type { Env } from '../env';
import { b64, b64url, hmacB64url, randomToken, timingSafeEqual, unb64url } from './crypto';
import { now } from './util';

/**
 * "Sign in with Google" — OAuth 2.0 authorization-code flow with PKCE + OpenID Connect.
 *
 * - Scopes are limited to `openid email profile`.
 * - state, nonce and the PKCE verifier live in a short-lived, HMAC-signed, httpOnly cookie scoped to
 *   /api/auth/google (no server storage, works across Cloudflare POPs).
 * - The ID token is received directly from Google's token endpoint over TLS, so per OIDC Core §3.1.3.7
 *   TLS server validation stands in for signature checking; iss/aud/exp/nonce/email_verified are still checked.
 */

export const GOOGLE_AUTH_URL = 'https://accounts.google.com/o/oauth2/v2/auth';
export const GOOGLE_TOKEN_URL = 'https://oauth2.googleapis.com/token';
export const GOOGLE_SCOPES = 'openid email profile';
export const OAUTH_COOKIE = 'tt_google_oauth';
export const OAUTH_COOKIE_PATH = '/api/auth/google';
export const OAUTH_TTL_MS = 10 * 60_000;

export type GoogleMode = 'login' | 'signup' | 'link';

export interface OAuthState {
  state: string;
  nonce: string;
  verifier: string;
  redirectUri: string;
  next: string;
  mode: GoogleMode;
  /** Signup consent given on our signup page (terms + 18+), required to create a new account. */
  consent: boolean;
  /** For mode=link: the signed-in user who started the flow. */
  uid: string | null;
  exp: number;
}

export interface GoogleClaims {
  sub: string;
  email: string;
  email_verified: boolean;
  name?: string;
  given_name?: string;
  picture?: string;
}

/** Error codes the web app turns into friendly messages (see web/src/pages/Auth.tsx). */
export type GoogleErrorCode =
  | 'not_configured' | 'cancelled' | 'invalid_state' | 'provider_error' | 'email_unverified'
  | 'account_exists' | 'terms_required' | 'signups_disabled' | 'suspended' | 'link_conflict'
  | 'email_mismatch' | 'rate_limited';

export function googleConfigured(env: Env): boolean {
  return !!(env.GOOGLE_CLIENT_ID && env.GOOGLE_CLIENT_SECRET && env.SESSION_SECRET);
}

export function safeNext(n: string | null | undefined): string {
  return n && n.startsWith('/') && !n.startsWith('//') && !n.startsWith('/\\') && n.length < 512 ? n : '/';
}

const enc = new TextEncoder();
const dec = new TextDecoder();

export async function sealState(secret: string, s: OAuthState): Promise<string> {
  const payload = b64url(enc.encode(JSON.stringify(s)));
  return `${payload}.${await hmacB64url(secret, `google-oauth:${payload}`)}`;
}

export async function openState(secret: string, raw: string | undefined, t = now()): Promise<OAuthState | null> {
  if (!raw || raw.length > 4096) return null;
  const [payload, sig] = raw.split('.');
  if (!payload || !sig) return null;
  const expected = await hmacB64url(secret, `google-oauth:${payload}`);
  if (!timingSafeEqual(sig, expected)) return null;
  try {
    const s = JSON.parse(dec.decode(unb64url(payload))) as OAuthState;
    if (typeof s.exp !== 'number' || s.exp < t) return null;
    return s;
  } catch {
    return null;
  }
}

export async function pkceChallenge(verifier: string): Promise<string> {
  return b64url(await crypto.subtle.digest('SHA-256', enc.encode(verifier)));
}

export async function newOAuthState(opts: { redirectUri: string; next: string; mode: GoogleMode; consent: boolean; uid: string | null }): Promise<OAuthState> {
  return {
    state: randomToken(24),
    nonce: randomToken(24),
    verifier: randomToken(48),
    exp: now() + OAUTH_TTL_MS,
    ...opts,
  };
}

export async function authorizationUrl(env: Env, s: OAuthState): Promise<string> {
  const u = new URL(GOOGLE_AUTH_URL);
  u.searchParams.set('client_id', env.GOOGLE_CLIENT_ID!);
  u.searchParams.set('redirect_uri', s.redirectUri);
  u.searchParams.set('response_type', 'code');
  u.searchParams.set('scope', GOOGLE_SCOPES);
  u.searchParams.set('state', s.state);
  u.searchParams.set('nonce', s.nonce);
  u.searchParams.set('code_challenge', await pkceChallenge(s.verifier));
  u.searchParams.set('code_challenge_method', 'S256');
  u.searchParams.set('prompt', 'select_account');
  u.searchParams.set('include_granted_scopes', 'false');
  return u.toString();
}

export function decodeJwtPayload(jwt: string): Record<string, unknown> | null {
  const parts = jwt.split('.');
  if (parts.length !== 3) return null;
  try {
    return JSON.parse(dec.decode(unb64url(parts[1]))) as Record<string, unknown>;
  } catch {
    return null;
  }
}

/** Validates ID-token claims. Returns null when anything is off. */
export function validateIdToken(payload: Record<string, unknown> | null, clientId: string, nonce: string, t = now()): GoogleClaims | 'email_unverified' | null {
  if (!payload) return null;
  const iss = payload.iss;
  if (iss !== 'https://accounts.google.com' && iss !== 'accounts.google.com') return null;
  const aud = payload.aud;
  if (!(aud === clientId || (Array.isArray(aud) && aud.includes(clientId) && payload.azp === clientId))) return null;
  if (typeof payload.exp !== 'number' || payload.exp * 1000 < t - 60_000) return null;
  if (typeof payload.iat === 'number' && payload.iat * 1000 > t + 5 * 60_000) return null;
  if (typeof payload.nonce !== 'string' || !timingSafeEqual(payload.nonce, nonce)) return null;
  if (typeof payload.sub !== 'string' || !payload.sub || payload.sub.length > 255) return null;
  if (typeof payload.email !== 'string' || !payload.email.includes('@')) return null;
  if (payload.email_verified !== true && payload.email_verified !== 'true') return 'email_unverified';
  return {
    sub: payload.sub,
    email: payload.email.trim().toLowerCase(),
    email_verified: true,
    name: typeof payload.name === 'string' ? payload.name : undefined,
    given_name: typeof payload.given_name === 'string' ? payload.given_name : undefined,
    picture: typeof payload.picture === 'string' && payload.picture.startsWith('https://') ? payload.picture.slice(0, 1000) : undefined,
  };
}

/** Exchanges the authorization code at Google's token endpoint. Throws on any provider error. */
export async function exchangeCode(env: Env, code: string, s: OAuthState, fetcher: typeof fetch = fetch): Promise<Record<string, unknown> | null> {
  const r = await fetcher(GOOGLE_TOKEN_URL, {
    method: 'POST',
    headers: { 'Content-Type': 'application/x-www-form-urlencoded', Accept: 'application/json' },
    body: new URLSearchParams({
      code,
      client_id: env.GOOGLE_CLIENT_ID!,
      client_secret: env.GOOGLE_CLIENT_SECRET!,
      redirect_uri: s.redirectUri,
      grant_type: 'authorization_code',
      code_verifier: s.verifier,
    }),
  });
  if (!r.ok) {
    // Log only Google's error code, never the response body (it can echo request data).
    const e = await r.json<{ error?: string }>().catch(() => ({} as { error?: string }));
    console.warn('google token exchange failed', r.status, e.error ?? 'unknown');
    return null;
  }
  const tok = await r.json<{ id_token?: string }>();
  return tok.id_token ? decodeJwtPayload(tok.id_token) : null;
}

export function displayNameFrom(c: GoogleClaims): string {
  const raw = (c.name || c.given_name || c.email.split('@')[0] || '').replace(/[\u0000-\u001f<>]/g, '').trim();
  const name = raw.slice(0, 40);
  return name.length >= 2 ? name : `مستخدم ${name || ''}`.trim().slice(0, 40);
}

/**
 * Linked external identities. Created at runtime as well as by migration 0003, because the deploy
 * workflow tolerates tokens that cannot run D1 migrations.
 */
export const IDENTITIES_DDL = `CREATE TABLE IF NOT EXISTS user_identities (
  provider TEXT NOT NULL,
  subject TEXT NOT NULL,
  user_id TEXT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  email TEXT NOT NULL,
  name TEXT,
  picture TEXT,
  created_at INTEGER NOT NULL,
  last_login_at INTEGER,
  PRIMARY KEY (provider, subject)
)`;
export const IDENTITIES_INDEX_DDL = 'CREATE UNIQUE INDEX IF NOT EXISTS idx_user_identities_user_provider ON user_identities(user_id, provider)';

let ensured = false;
export async function ensureIdentitiesTable(env: Env): Promise<void> {
  if (ensured) return;
  await env.DB.batch([env.DB.prepare(IDENTITIES_DDL), env.DB.prepare(IDENTITIES_INDEX_DDL)]);
  ensured = true;
}

/** Unusable password for Google-only accounts: nobody knows the input, so password login can never match. */
export function unusablePassword(): { hash: string; salt: string } {
  return { hash: `!google-only:${randomToken(32)}`, salt: b64(crypto.getRandomValues(new Uint8Array(16))) };
}
