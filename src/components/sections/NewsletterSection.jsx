import Reveal from '../common/Reveal';
import NewsletterForm from '../forms/NewsletterForm';
import { useSection } from '../../hooks/useSection';

export default function NewsletterSection() {
  const c = useSection('home.newsletter');
  return (
    <section className="section-tight">
      <div className="container">
        <Reveal className="news">
          <div>
            <span className="kicker kicker-script">{c.kicker}</span>
            <h2 className="display-sm" style={{ margin: '12px 0 10px' }}>
              {c.title}
            </h2>
            <p className="lede">{c.text}</p>
          </div>
          <NewsletterForm />
        </Reveal>
      </div>
    </section>
  );
}
