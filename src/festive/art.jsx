import Diya from './Diya';

/** Decorative row under the banner text: lit diyas, baubles, sparkles or flags. */
export function Deco({ preset }) {
  const row = [0, 1, 2, 3, 4];
  if (preset.key === 'christmas') {
    const colours = ['#c62828', '#f4b740', '#166534', '#c62828', '#f4b740'];
    return (
      <div className="festive-diyas">
        {row.map((i) => (
          <svg key={i} className="bauble" viewBox="0 0 40 52" aria-hidden="true" style={{ '--d': `${i * 260}ms` }}>
            <rect x="16" y="0" width="8" height="8" rx="1.5" fill="#d4a017" />
            <circle cx="20" cy="30" r="17" fill={colours[i]} />
            <path d="M8 26c4-9 14-12 24-7" fill="none" stroke="#fff" strokeOpacity=".55" strokeWidth="3" strokeLinecap="round" />
            <path d="M5 33h30" stroke="#fff" strokeOpacity=".35" strokeWidth="2" strokeDasharray="2 4" />
          </svg>
        ))}
      </div>
    );
  }
  if (preset.key === 'newyear') {
    return (
      <div className="festive-diyas">
        {row.map((i) => (
          <svg key={i} className="sparkle" viewBox="0 0 40 40" aria-hidden="true" style={{ '--d': `${i * 300}ms` }}>
            <path d="M20 1l4.6 14.4L39 20l-14.4 4.6L20 39l-4.6-14.4L1 20l14.4-4.6Z" fill={['#ffd166', '#fff', '#a78bfa', '#fb7185', '#38bdf8'][i]} />
          </svg>
        ))}
      </div>
    );
  }
  if (preset.key === 'republic') {
    return (
      <div className="festive-diyas">
        {[0, 1, 2].map((i) => (
          <svg key={i} className="flag" viewBox="0 0 44 52" aria-hidden="true" style={{ '--d': `${i * 350}ms` }}>
            <rect x="3" y="2" width="3" height="48" rx="1.5" fill="#d4d4d8" />
            <g className="flag-cloth">
              <rect x="6" y="4" width="34" height="9" fill="#ff9933" />
              <rect x="6" y="13" width="34" height="9" fill="#fff" />
              <rect x="6" y="22" width="34" height="9" fill="#138808" />
              <circle cx="23" cy="17.5" r="3.4" fill="none" stroke="#1e3a8a" strokeWidth="1" />
            </g>
          </svg>
        ))}
      </div>
    );
  }
  return (
    <div className="festive-diyas">
      {row.map((i) => (
        <Diya key={i} delay={i * 230} />
      ))}
    </div>
  );
}

/** The illustration on the right of the banner, used when no photo is uploaded. */
export function Art({ preset }) {
  if (preset.key === 'christmas') {
    const balls = [[100, 104, '#f4b740'], [78, 132, '#c62828'], [124, 140, '#f4b740'], [96, 168, '#c62828'], [60, 172, '#f4b740'], [138, 176, '#c62828']];
    return (
      <svg className="festive-art-svg" viewBox="0 0 200 220" aria-hidden="true">
        <rect x="90" y="190" width="20" height="24" rx="3" fill="#7a4a21" />
        <path d="M100 30 150 100H128l36 50H138l44 52H18l44-52H36l36-50H50Z" fill="#166534" />
        <path d="M100 30 128 100H72Z M100 70 138 150H62Z" fill="#15803d" opacity=".55" />
        {balls.map(([x, y, c], i) => <circle key={i} cx={x} cy={y} r="6" fill={c} className="tree-ball" style={{ '--d': `${i * 220}ms` }} />)}
        <path className="tree-star" d="M100 6l5.4 11.4 12.6 1.6-9.2 8.6 2.4 12.4L100 33.6 88.8 40l2.4-12.4L82 19l12.6-1.6Z" fill="#fde047" />
      </svg>
    );
  }
  if (preset.key === 'newyear') {
    const now = new Date();
    const year = now.getMonth() === 11 ? now.getFullYear() + 1 : now.getFullYear();
    return (
      <svg className="festive-art-svg" viewBox="0 0 200 200" aria-hidden="true">
        {Array.from({ length: 16 }, (_, i) => (
          <rect key={i} x="98" y="6" width="4" height={i % 2 ? 22 : 34} rx="2" transform={`rotate(${i * 22.5} 100 100)`} fill={i % 2 ? '#a78bfa' : '#f4b740'} />
        ))}
        <circle cx="100" cy="100" r="62" fill="#111127" stroke="#f4b740" strokeWidth="3" />
        <text x="100" y="112" textAnchor="middle" fontSize="38" fontWeight="800" fill="#f4b740" fontFamily="Inter, system-ui, sans-serif">{year}</text>
        <text x="100" y="136" textAnchor="middle" fontSize="11" letterSpacing="3" fill="#e5e7eb" fontFamily="Inter, system-ui, sans-serif">NEW YEAR</text>
      </svg>
    );
  }
  if (preset.key === 'republic') {
    return (
      <svg className="festive-art-svg" viewBox="0 0 220 160" aria-hidden="true">
        <rect x="10" y="10" width="200" height="45" rx="6" fill="#ff9933" />
        <rect x="10" y="55" width="200" height="50" fill="#fff" />
        <rect x="10" y="105" width="200" height="45" rx="6" fill="#138808" />
        <g className="chakra" transform="translate(110 80)">
          <circle r="21" fill="none" stroke="#1e3a8a" strokeWidth="2.4" />
          <circle r="3.4" fill="#1e3a8a" />
          {Array.from({ length: 24 }, (_, i) => (
            <line key={i} x1="0" y1="4" x2="0" y2="20" stroke="#1e3a8a" strokeWidth="1.2" transform={`rotate(${i * 15})`} />
          ))}
        </g>
      </svg>
    );
  }
  return (
    <svg className="festive-rangoli" viewBox="0 0 200 200" aria-hidden="true">
      {Array.from({ length: 12 }, (_, i) => (
        <ellipse key={`o${i}`} cx="100" cy="46" rx="14" ry="40" transform={`rotate(${i * 30} 100 100)`} fill={i % 2 ? '#ff9f1c' : '#e63946'} opacity="0.9" />
      ))}
      {Array.from({ length: 12 }, (_, i) => (
        <ellipse key={`m${i}`} cx="100" cy="64" rx="9" ry="24" transform={`rotate(${i * 30 + 15} 100 100)`} fill={i % 2 ? '#ffd166' : '#06d6a0'} />
      ))}
      {Array.from({ length: 8 }, (_, i) => (
        <ellipse key={`i${i}`} cx="100" cy="78" rx="6" ry="14" transform={`rotate(${i * 45} 100 100)`} fill="#c77dff" />
      ))}
      <circle cx="100" cy="100" r="16" fill="#ffd166" />
      <circle cx="100" cy="100" r="9" fill="#e63946" />
      <circle cx="100" cy="100" r="3.5" fill="#fff7d6" />
      {Array.from({ length: 24 }, (_, i) => (
        <circle key={`d${i}`} cx="100" cy="6" r="2.4" transform={`rotate(${i * 15} 100 100)`} fill="#fff1c1" />
      ))}
    </svg>
  );
}
