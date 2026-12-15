import { Loader2 } from 'lucide-react';

export function Spinner({ size = 22, label = 'Loading' }) {
  return (
    <span className="spinner" role="status" aria-label={label}>
      <Loader2 size={size} className="spin" />
    </span>
  );
}

export function PageLoader({ label = 'Preparing the collection…' }) {
  return (
    <div className="page-loader">
      <Spinner size={26} />
      <p>{label}</p>
    </div>
  );
}

export function EmptyState({ icon, title, message, action }) {
  return (
    <div className="empty-state">
      {icon && <div className="empty-state__icon">{icon}</div>}
      <h3>{title}</h3>
      {message && <p>{message}</p>}
      {action}
    </div>
  );
}
