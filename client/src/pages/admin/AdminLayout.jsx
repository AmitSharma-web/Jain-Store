import { useState } from 'react';
import { NavLink, Navigate, Outlet, useLocation } from 'react-router-dom';
import {
  ExternalLink,
  LayoutDashboard,
  LogOut,
  Menu,
  MessageSquareQuote,
  Package,
  Settings,
  X,
} from 'lucide-react';
import Logo from '../../components/Logo';
import ThemeToggle from '../../components/ThemeToggle';
import { Spinner } from '../../components/Loader';
import { useAuth } from '../../context/AuthContext';

const NAV = [
  { to: '/admin', label: 'Dashboard', icon: LayoutDashboard, end: true },
  { to: '/admin/products', label: 'Products', icon: Package },
  { to: '/admin/reviews', label: 'Reviews', icon: MessageSquareQuote },
  { to: '/admin/settings', label: 'Store settings', icon: Settings },
];

const TITLES = {
  '/admin': 'Dashboard',
  '/admin/products': 'Products',
  '/admin/reviews': 'Reviews',
  '/admin/settings': 'Store settings',
};

export default function AdminLayout() {
  const { admin, loading, logout } = useAuth();
  const [open, setOpen] = useState(false);
  const location = useLocation();

  if (loading) {
    return (
      <div className="admin-loading">
        <Spinner size={26} />
        <p>Opening the private room…</p>
      </div>
    );
  }

  if (!admin) {
    return <Navigate to="/admin/login" replace state={{ from: location.pathname }} />;
  }

  const title = TITLES[location.pathname] || 'Dashboard';

  return (
    <div className="admin">
      <aside className={`admin-side ${open ? 'is-open' : ''}`}>
        <div className="admin-side__brand">
          <NavLink to="/admin" onClick={() => setOpen(false)}>
            <Logo light />
          </NavLink>
          <button
            type="button"
            className="admin-side__close"
            onClick={() => setOpen(false)}
            aria-label="Close menu"
          >
            <X size={18} />
          </button>
        </div>

        <p className="admin-side__label">Manage</p>
        <nav className="admin-side__nav">
          {NAV.map((item) => {
            const Icon = item.icon;
            return (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.end}
                onClick={() => setOpen(false)}
                className={({ isActive }) => `admin-side__link ${isActive ? 'is-active' : ''}`}
              >
                <Icon size={17} strokeWidth={1.4} />
                <span>{item.label}</span>
              </NavLink>
            );
          })}
        </nav>

        <div className="admin-side__foot">
          <a href="/" target="_blank" rel="noreferrer" className="admin-side__link">
            <ExternalLink size={16} strokeWidth={1.4} />
            <span>View store</span>
          </a>
          <button type="button" className="admin-side__link" onClick={logout}>
            <LogOut size={16} strokeWidth={1.4} />
            <span>Sign out</span>
          </button>
          <div className="admin-side__user">
            <span className="admin-side__avatar">
              {admin.email?.[0]?.toUpperCase() || 'M'}
            </span>
            <div>
              <strong>Administrator</strong>
              <span>{admin.email}</span>
            </div>
          </div>
        </div>
      </aside>

      {open && (
        <button
          type="button"
          className="admin-side__scrim"
          onClick={() => setOpen(false)}
          aria-label="Close menu"
        />
      )}

      <div className="admin-main">
        <header className="admin-top">
          <div className="admin-top__left">
            <button
              type="button"
              className="admin-top__burger"
              onClick={() => setOpen(true)}
              aria-label="Open menu"
            >
              <Menu size={20} />
            </button>
            <div>
              <p className="eyebrow">Meri Bulbul · Admin</p>
              <h1>{title}</h1>
            </div>
          </div>
          <div className="admin-top__right">
            <ThemeToggle />
            <a href="/" target="_blank" rel="noreferrer" className="btn btn--outline btn--sm admin-top__store">
              View store <ExternalLink size={13} strokeWidth={1.5} />
            </a>
          </div>
        </header>

        <div className="admin-content">
          <Outlet />
        </div>
      </div>
    </div>
  );
}
