import Reveal from '../common/Reveal';
import SectionHead from '../common/SectionHead';
import OccasionCard from '../product/OccasionCard';
import { useProductStore } from '../../store/productStore';
import { useSection } from '../../hooks/useSection';

export default function OccasionsSection() {
  const occasions = useProductStore((s) => s.occasions);
  const c = useSection('home.occasions');

  return (
    <section className="section-tight">
      <div className="container">
        <Reveal>
          <SectionHead kicker={c.kicker} title={c.title} />
        </Reveal>
        <Reveal className="occ-grid">
          {occasions.map((o) => (
            <OccasionCard key={o.name} occasion={o} />
          ))}
        </Reveal>
      </div>
    </section>
  );
}
