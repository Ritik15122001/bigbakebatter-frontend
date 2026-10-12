import Reveal from '../common/Reveal';
import SectionHead from '../common/SectionHead';
import BlogCard from '../product/BlogCard';
import { useContentStore } from '../../store/contentStore';
import { useSection } from '../../hooks/useSection';

const HOME_COUNT = 6;

export default function JournalSection() {
  const blogs = useContentStore((s) => s.blogs);
  const c = useSection('home.journal');
  const shown = blogs.slice(0, HOME_COUNT);

  if (!shown.length) return null;

  return (
    <section className="section-tight">
      <div className="container">
        <Reveal>
          <SectionHead kicker={c.kicker} title={c.title} link={{ to: c.linkTo, label: c.linkLabel }} />
        </Reveal>
        <Reveal className="blog-grid">
          {shown.map((b) => (
            <BlogCard key={b.id} post={b} />
          ))}
        </Reveal>
      </div>
    </section>
  );
}
