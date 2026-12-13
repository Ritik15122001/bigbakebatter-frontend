import { useState } from 'react';
import { Link, useNavigate, useSearchParams } from 'react-router-dom';
import { resetPassword } from '../../services/userService';
import { useUserStore } from '../../store/userStore';
import { useUiStore } from '../../store/uiStore';
import { useDocumentTitle } from '../../hooks/useDocumentTitle';

export default function ResetPassword() {
  useDocumentTitle('Reset password');
  const navigate = useNavigate();
  const token = useSearchParams()[0].get('token') || '';
  const logout = useUserStore((s) => s.logout);
  const pushToast = useUiStore((s) => s.pushToast);
  const [password, setPassword] = useState('');
  const [confirm, setConfirm] = useState('');
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);

  const submit = async (e) => {
    e.preventDefault();
    if (password !== confirm) {
      setError('The two passwords do not match.');
      return;
    }
    setBusy(true);
    setError('');
    try {
      await resetPassword(token, password);
      logout(); // the server has ended every old session, this browser's included
      pushToast({ title: 'Password updated', subtitle: 'Sign in with your new password.', kind: 'ok' });
      navigate('/login', { replace: true });
    } catch (err) {
      setError(err.message);
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="container section">
      <div className="auth-card auth-solo">
        <div className="auth-head">
          <h1>Choose a new password</h1>
          <p className="muted">{token ? 'Use at least 6 characters.' : 'This link is incomplete. Request a new one below.'}</p>
        </div>
        {token && (
          <form onSubmit={submit} className="stack gap-4">
            <div className="field">
              <label htmlFor="rp-new">New password</label>
              <input id="rp-new" className="input" type="password" required minLength={6} autoComplete="new-password" value={password} onChange={(e) => setPassword(e.target.value)} />
            </div>
            <div className="field">
              <label htmlFor="rp-confirm">Repeat new password</label>
              <input id="rp-confirm" className="input" type="password" required minLength={6} autoComplete="new-password" value={confirm} onChange={(e) => setConfirm(e.target.value)} />
            </div>
            {error && <p className="small form-error" role="alert">{error}</p>}
            <button className="btn btn-primary btn-block" type="submit" disabled={busy}>
              {busy ? 'Saving…' : 'Save new password'}
            </button>
          </form>
        )}
        <p className="tiny muted" style={{ textAlign: 'center' }}><Link className="link-underline" to="/forgot-password">Request a new link</Link></p>
      </div>
    </div>
  );
}
