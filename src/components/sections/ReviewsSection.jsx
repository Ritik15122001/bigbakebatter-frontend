import Reveal from '../common/Reveal';
import SectionHead from '../common/SectionHead';
import ReviewCard from '../product/ReviewCard';
import { useContentStore } from '../../store/contentStore';
import { useSection } from '../../hooks/useSection';

export default function ReviewsSection() {
  const reviews = useContentStore((s) => s.reviews);
  const c = useSection('home.reviews');

  return (
    <section className="section">
      <div className="container">
        <Reveal>
          <SectionHead kicker={c.kicker} title={c.title} sub={c.sub} />
        </Reveal>
        <Reveal className="rev-grid">
          {reviews.map((r) => (
            <ReviewCard key={r.name} review={r} />
          ))}
        </Reveal>
      </div>
    </section>
  );
}
