/** Hand-drawn diya (oil lamp) with an animated flame; colours come from CSS. */
export default function Diya({ className = '', delay = 0 }) {
  return (
    <svg className={`diya ${className}`} viewBox="0 0 64 48" aria-hidden="true" style={{ '--flicker-delay': `${delay}ms` }}>
      <g className="diya-flame">
        <path d="M32 4c4 6 6 10 6 13.5a6 6 0 0 1-12 0C26 14 28 10 32 4Z" fill="url(#diyaFlame)" />
        <ellipse cx="32" cy="18" rx="2.2" ry="3.6" fill="#fff7d6" />
      </g>
      <path d="M6 26h52c-2 11-12.5 18-26 18S8 37 6 26Z" fill="#b5451b" />
      <path d="M6 26h52c-.4 2-1 3.8-1.8 5.4H7.8C7 29.8 6.4 28 6 26Z" fill="#e0782f" />
      <path d="M12 34c5 4 12 5.5 20 5.5S47 38 52 34" fill="none" stroke="#f6c453" strokeWidth="1.6" strokeLinecap="round" strokeDasharray="1 4" />
      <ellipse cx="32" cy="26" rx="26" ry="3" fill="#7a2410" />
      <defs>
        <radialGradient id="diyaFlame" cx="50%" cy="70%" r="70%">
          <stop offset="0%" stopColor="#fff3b0" />
          <stop offset="55%" stopColor="#ffb703" />
          <stop offset="100%" stopColor="#fb5607" />
        </radialGradient>
      </defs>
    </svg>
  );
}
