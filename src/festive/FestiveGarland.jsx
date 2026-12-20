import { useFestival } from './useFestival';

const SWAGS = 6; // scallops across the width
const PER_SWAG = 9; // marigolds per scallop
const DIP = 11; // px depth of each scallop — kept shallow so it never hides page text

/**
 * Garland hanging just below the sticky header, styled per festival: marigold
 * toran (Diwali), holly and baubles (Christmas), stars (New Year) or tricolour
 * bunting (Republic Day). Evenly spaced swags with a bell at every joint where it suits. Positions are computed on one shared
 * curve so flowers, string and bells always line up. Click-through, decorative.
 */
export default function FestiveGarland() {
  const festival = useFestival();
  if (!festival?.effects.garland) return null;

  const kind = festival.preset.garland;
  const flowers = [];
  for (let s = 0; s < SWAGS; s += 1) {
    for (let i = 1; i < PER_SWAG; i += 1) {
      const t = i / PER_SWAG;
      flowers.push({ left: ((s + t) / SWAGS) * 100, top: Math.sin(t * Math.PI) * DIP, alt: (s * PER_SWAG + i) % 3 === 0, tone: (s * PER_SWAG + i) % 3 });
    }
  }
  const rope = Array.from({ length: SWAGS }, (_, s) => {
    const x0 = (s / SWAGS) * 1000;
    const x1 = ((s + 1) / SWAGS) * 1000;
    return `M${x0} 4 Q ${(x0 + x1) / 2} ${4 + DIP * 2} ${x1} 4`;
  }).join(' ');

  return (
    <div className="festive-garland" aria-hidden="true">
      <svg viewBox="0 0 1000 26" preserveAspectRatio="none" className="festive-garland-rope">
        <path d={rope} fill="none" stroke={festival.preset.rope} strokeWidth="1.4" opacity="0.55" vectorEffect="non-scaling-stroke" />
      </svg>
      {flowers.map((f, i) => (
        <span
          key={i}
          className={kind === 'marigold' ? `marigold ${f.alt ? 'alt' : ''}` : `g-item g-${kind} t${f.tone}`}
          style={{ left: `${f.left}%`, top: `${f.top + 4}px`, animationDelay: `${(i % 7) * 160}ms` }}
        />
      ))}
      {(kind === 'marigold' || kind === 'holly') && Array.from({ length: SWAGS + 1 }, (_, i) => (
        <span key={`b${i}`} className="festive-bell" style={{ left: `${(i / SWAGS) * 100}%` }} />
      ))}
    </div>
  );
}
