import { useState } from 'react';
import { Link, Navigate, useNavigate } from 'react-router-dom';
import { ArrowLeft, Eye, EyeOff, Lock, Mail } from 'lucide-react';
import Logo from '../../components/Logo';
import TextileArt from '../../components/TextileArt';
import ThemeToggle from '../../components/ThemeToggle';
import { Spinner } from '../../components/Loader';
import { useAuth } from '../../context/AuthContext';
import { useToast } from '../../context/ToastContext';

export default function AdminLogin() {
  const { admin, loading, login } = useAuth();
  const { push } = useToast();
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [show, setShow] = useState(false);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');

  if (loading) {
    return (
      <div className="admin-login admin-login--loading">
        <Spinner size={26} />
      </div>
    );
  }

  if (admin) return <Navigate to="/admin" replace />;

  const onSubmit = async (event) => {
    event.preventDefault();
    setBusy(true);
    setError('');
    try {
      await login(email.trim(), password);
      push('Welcome back to the atelier.');
      navigate('/admin', { replace: true });
    } catch (err) {
      setError(err.message);
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="admin-login">
      <aside className="admin-login__art">
        <div className="admin-login__art-bg" aria-hidden="true">
          <TextileArt palette="emerald" motif="zari" type="lehenga" seal={false} frame={false} />
        </div>
        <div className="admin-login__art-overlay" />
        <div className="admin-login__art-inner">
          <Link to="/" aria-label="Back to the store">
            <Logo light />
          </Link>
          <div>
            <p className="eyebrow eyebrow--light">The Private Room</p>
            <h1>
              Keep the house in <em>order</em>.
            </h1>
            <p>
              Products, client notes and store details — everything that keeps Meri
              Bulbul running, in one quiet place.
            </p>
          </div>
          <p className="admin-login__quote">
            “Fabric is a feeling before it is a purchase.”
          </p>
        </div>
      </aside>

      <main className="admin-login__panel">
        <div className="admin-login__top">
          <Link to="/" className="text-link">
            <ArrowLeft size={15} strokeWidth={1.5} /> Back to the store
          </Link>
          <ThemeToggle />
        </div>

        <form className="admin-login__form" onSubmit={onSubmit}>
          <div className="admin-login__brand">
            <span className="admin-login__mark">
              <Lock size={18} strokeWidth={1.3} />
            </span>
            <p className="eyebrow">Admin access</p>
            <h2>Welcome back.</h2>
            <p className="admin-login__sub">
              Sign in to manage the collection, reviews and store details.
            </p>
          </div>

          {error && <div className="form-alert form-alert--error">{error}</div>}

          <label className="field">
            <span>Email address</span>
            <div className="field__with-icon">
              <Mail size={16} strokeWidth={1.4} />
              <input
                type="email"
                value={email}
                onChange={(event) => setEmail(event.target.value)}
                placeholder="you@meribulbul.com"
                autoComplete="username"
                required
              />
            </div>
          </label>

          <label className="field">
            <span>Password</span>
            <div className="field__with-icon">
              <Lock size={16} strokeWidth={1.4} />
              <input
                type={show ? 'text' : 'password'}
                value={password}
                onChange={(event) => setPassword(event.target.value)}
                placeholder="Your password"
                autoComplete="current-password"
                required
              />
              <button
                type="button"
                className="field__eye"
                onClick={() => setShow((value) => !value)}
                aria-label={show ? 'Hide password' : 'Show password'}
              >
                {show ? <EyeOff size={15} /> : <Eye size={15} />}
              </button>
            </div>
          </label>

          <button type="submit" className="btn btn--gold admin-login__submit" disabled={busy}>
            {busy ? <Spinner size={16} /> : null}
            {busy ? 'Signing in…' : 'Enter the atelier'}
          </button>

          <p className="admin-login__hint">
            Authorised access only. Your session is kept for seven days on this device.
          </p>
        </form>
      </main>
    </div>
  );
}
