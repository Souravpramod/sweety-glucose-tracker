function FeatureIcon({ type }) {
  const commonProps = {
    width: 28,
    height: 28,
    viewBox: '0 0 24 24',
    fill: 'none',
    stroke: 'currentColor',
    strokeWidth: 1.7,
    strokeLinecap: 'round',
    strokeLinejoin: 'round',
    'aria-hidden': true,
  };

  switch (type) {
    case 'recording':
      return (
        <svg {...commonProps}>
          <rect x="5" y="4" width="14" height="17" rx="2" />
          <path d="M9 4V2h6v2" />
          <path d="M9 10h6M9 14h6M9 18h3" />
        </svg>
      );

    case 'reports':
      return (
        <svg {...commonProps}>
          <path d="M3 3v18h18" />
          <rect x="7" y="12" width="3" height="6" rx="1" />
          <rect x="13" y="8" width="3" height="10" rx="1" />
          <rect x="19" y="5" width="2" height="13" rx="1" />
        </svg>
      );

    case 'history':
      return (
        <svg {...commonProps}>
          <rect x="3" y="5" width="18" height="16" rx="2" />
          <path d="M7 3v4M17 3v4M3 10h18" />
          <path d="M8 14h3M8 17h3M15 14h2" />
        </svg>
      );

    case 'personal':
      return (
        <svg {...commonProps}>
          <path d="M12 22s8-4 8-11V5l-8-3-8 3v6c0 7 8 11 8 11Z" />
          <path d="m9 12 2 2 4-4" />
        </svg>
      );

    default:
      return null;
  }
}

export default function FeatureCard({ icon, title, description }) {
  return (
    <article className="feature-card">
      <div className="feature-card__icon">
        <FeatureIcon type={icon} />
      </div>

      <h3>{title}</h3>
      <p>{description}</p>
    </article>
  );
}