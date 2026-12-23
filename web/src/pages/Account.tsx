import { useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { ROLE_LABELS } from '../../../shared/domain';
import { ApiError, post } from '../lib/api';
import { useSession } from '../lib/session';
import { Alert, Button, Field, useFetch, useToast } from '../ui/kit';
import { GOOGLE_ERRORS, GoogleButton } from '../ui/GoogleButton';
import { PageHeader } from '../ui/Shell';

export default function Account() {
  const { user, config } = useSession();
  const toast = useToast();
  const [params] = useSearchParams();
  const ids = useFetch<{ google: { email: string; picture: string | null; created_at: number; last_login_at: number | null } | null }>(config?.googleLogin ? '/auth/identities' : null, [config?.googleLogin]);
  const googleErr = params.get('google_error');
  const [f, setF] = useState({ current: '', next: '' });
  const [err, setErr] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);
  const [theme, setTheme] = useState(() => { try { return localStorage.getItem('theme') ?? 'auto'; } catch { return 'auto'; } });

  function applyTheme(t: string) {
    setTheme(t);
    try { localStorage.setItem('theme', t); } catch { /* storage unavailable */ }
    if (t === 'auto') document.documentElement.removeAttribute('data-theme'); else document.documentElement.setAttribute('data-theme', t);
  }

  async function change() {
    setErr(null); setBusy(true);
    try { await post('/auth/password', f); toast('success', 'تم تغيير كلمة المرور وتسجيل الخروج من الأجهزة الأخرى'); setF({ current: '', next: '' }); }
    catch (e) { setErr(e instanceof ApiError ? Object.values(e.fields)[0] ?? e.message : 'تعذّر التغيير'); }
    finally { setBusy(false); }
  }

  return (
    <div className="container page narrow">
      <PageHeader title="حسابي" />
      <div className="stack">
        <div className="card stack-sm">
          <dl className="kv">
            <dt>الاسم</dt><dd>{user?.display_name}</dd>
            <dt>البريد</dt><dd className="ltr">{user?.email}</dd>
            <dt>الدور</dt><dd>{user && ROLE_LABELS[user.role]}</dd>
          </dl>
          <div className="row"><Link to={`/u/${user?.id}`} className="btn btn-secondary btn-sm">ملفي العام ومؤشر الثقة</Link><Link to="/sell" className="btn btn-secondary btn-sm">إعلاناتي</Link></div>
        </div>
        {config?.googleLogin && (
          <div className="card stack">
            <h2 style={{ fontSize: '1.1rem', margin: 0 }}>الدخول بحساب Google</h2>
            {params.get('google') === 'linked' && <Alert kind="info">تم ربط حساب Google. يمكنك الآن الدخول بضغطة واحدة.</Alert>}
            {googleErr && <Alert kind="danger">{GOOGLE_ERRORS[googleErr] ?? GOOGLE_ERRORS.provider_error}</Alert>}
            {ids.data?.google ? (
              <div className="row" style={{ alignItems: 'center', gap: 12 }}>
                {ids.data.google.picture && <img src={ids.data.google.picture} alt="" width={36} height={36} style={{ borderRadius: '50%' }} referrerPolicy="no-referrer" />}
                <div><div>مرتبط بـ <span className="ltr">{ids.data.google.email}</span></div></div>
              </div>
            ) : ids.loading ? null : (
              <>
                <p className="muted small" style={{ margin: 0 }}>اربط حساب Google الذي يحمل نفس بريدك لتدخل بضغطة واحدة.</p>
                <GoogleButton mode="link" label="ربط حساب Google" />
              </>
            )}
          </div>
        )}
        <div className="card stack">
          <h2 style={{ fontSize: '1.1rem', margin: 0 }}>المظهر</h2>
          <div className="seg" role="group" aria-label="المظهر">
            {[['auto', 'تلقائي'], ['light', 'فاتح'], ['dark', 'داكن']].map(([k, l]) => <button key={k} aria-pressed={theme === k} onClick={() => applyTheme(k)}>{l}</button>)}
          </div>
        </div>
        <div className="card stack">
          <h2 style={{ fontSize: '1.1rem', margin: 0 }}>تغيير كلمة المرور</h2>
          {err && <Alert kind="danger">{err}</Alert>}
          <Field label="كلمة المرور الحالية" htmlFor="cur"><input id="cur" className="input ltr-input" type="password" autoComplete="current-password" value={f.current} onChange={(e) => setF((x) => ({ ...x, current: e.target.value }))} /></Field>
          <Field label="كلمة المرور الجديدة" htmlFor="nxt" hint="10 أحرف على الأقل، حروف وأرقام."><input id="nxt" className="input ltr-input" type="password" autoComplete="new-password" value={f.next} onChange={(e) => setF((x) => ({ ...x, next: e.target.value }))} /></Field>
          <div className="row end"><Button loading={busy} disabled={!f.current || f.next.length < 10} onClick={change}>تغيير</Button></div>
        </div>
      </div>
    </div>
  );
}
