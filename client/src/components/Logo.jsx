export default function Logo({ light = false, compact = false }) {
  return (
    <span className={`logo ${light ? 'logo--light' : ''}`}>
      <svg className="logo__mark" viewBox="0 0 48 48" aria-hidden="true">
        <circle cx="24" cy="24" r="22" fill="none" stroke="currentColor" strokeOpacity="0.45" />
        <path
          d="M14.5 32.5 V16.5 L24 27 L33.5 16.5 V32.5"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.3"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M24 4.5 l1.5 3.4 3.4 1.5 -3.4 1.5 -1.5 3.4 -1.5 -3.4 -3.4 -1.5 3.4 -1.5 z"
          fill="currentColor"
        />
      </svg>
      {!compact && (
        <span className="logo__text">
          <span className="logo__name">Meri Bulbul</span>
          <span className="logo__sub">The Fabric House</span>
        </span>
      )}
    </span>
  );
}
