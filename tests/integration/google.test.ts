import { describe, expect, it } from 'vitest';
import { BASE, Client } from './client';

// Requires .dev.vars with GOOGLE_CLIENT_ID/SECRET (placeholders from .dev.vars.example are enough).
describe('sign in with Google (local worker)', () => {
  it('advertises Google login in /config', async () => {
    const c = new Client();
    const cfg = await c.ok('GET', '/config');
    expect(cfg.googleLogin).toBe(true);
  });

  it('start redirects to Google with PKCE + state and sets a scoped, httpOnly state cookie', async () => {
    const c = new Client();
    const r = await c.req('GET', '/auth/google/start?mode=login&next=%2Fdeals');
    expect(r.status).toBe(302);
    const loc = new URL(r.headers.get('location')!);
    expect(loc.host).toBe('accounts.google.com');
    expect(loc.searchParams.get('redirect_uri')).toBe(`${BASE}/api/auth/google/callback`);
    expect(loc.searchParams.get('scope')).toBe('openid email profile');
    expect(loc.searchParams.get('code_challenge_method')).toBe('S256');
    const cookie = r.headers.get('set-cookie') || '';
    expect(cookie).toMatch(/tt_google_oauth=/);
    expect(cookie).toMatch(/HttpOnly/i);
    expect(cookie).toMatch(/Path=\/api\/auth\/google/);
  });

  it('cancelled consent returns to login with a friendly error', async () => {
    const c = new Client();
    const r = await c.req('GET', '/auth/google/callback?error=access_denied&state=x');
    expect(r.status).toBe(302);
    expect(r.headers.get('location')).toBe('/login?google_error=cancelled');
  });

  it('rejects a callback whose state does not match the cookie', async () => {
    const c = new Client();
    const start = await c.req('GET', '/auth/google/start');
    const cookie = (start.headers.get('set-cookie') || '').split(';')[0];
    const r = await c.req('GET', '/auth/google/callback?code=abc&state=forged', undefined, { Cookie: cookie });
    expect(r.headers.get('location')).toBe('/login?google_error=invalid_state');
    const none = await c.req('GET', '/auth/google/callback?code=abc&state=forged');
    expect(none.headers.get('location')).toBe('/login?google_error=invalid_state');
  });

  it('linking requires a signed-in user', async () => {
    const c = new Client();
    const r = await c.req('GET', '/auth/google/start?mode=link');
    expect(r.status).toBe(302);
    expect(r.headers.get('location')).toBe('/login?next=%2Faccount');
  });

  it('identities endpoint needs a session', async () => {
    const c = new Client();
    expect((await c.get('/auth/identities')).status).toBe(401);
  });
});
