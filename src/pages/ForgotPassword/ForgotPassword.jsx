import { useState } from 'react';
import { Link } from 'react-router-dom';
import { requestPasswordReset } from '../../services/userService';
import { useDocumentTitle } from '../../hooks/useDocumentTitle';

export default function ForgotPassword() {
  useDocumentTitle('Forgot password');
  const [email, setEmail] = useState('');
  const [sent, setSent] = useState('');
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);

  const submit = async (e) => {
    e.preventDefault();
    setBusy(true);
    setError('');
    try {
      await requestPasswordReset(email.trim());
      setSent(email.trim());
    } catch (err) {
      setError(err.message);
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="container section">
      <div className="auth-card auth-solo">
        {sent ? (
          <>
            <h1>Check your email</h1>
            <p className="muted" role="status">
              If an account exists for <b>{sent}</b>, we have sent a link to reset your password. It works once and expires in 30 minutes. Do check your spam folder.
            </p>
            <Link className="btn btn-primary btn-block" to="/login">Back to sign in</Link>
          </>
        ) : (
          <>
            <div className="auth-head">
              <h1>Forgot your password?</h1>
              <p className="muted">Enter the email you signed up with and we'll send you a reset link.</p>
            </div>
            <form onSubmit={submit} className="stack gap-4">
              <div className="field">
                <label htmlFor="fp-email">Email</label>
                <input id="fp-email" className="input" type="email" required autoComplete="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="you@example.com" />
              </div>
              {error && <p className="small form-error" role="alert">{error}</p>}
              <button className="btn btn-primary btn-block" type="submit" disabled={busy}>
                {busy ? 'Sending…' : 'Send reset link'}
              </button>
            </form>
            <p className="tiny muted" style={{ textAlign: 'center' }}><Link className="link-underline" to="/login">Back to sign in</Link></p>
          </>
        )}
      </div>
    </div>
  );
}
