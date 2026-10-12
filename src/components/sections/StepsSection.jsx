import Reveal from '../common/Reveal';
import SectionHead from '../common/SectionHead';
import { useSection } from '../../hooks/useSection';

export default function StepsSection() {
  const c = useSection('home.steps');

  return (
    <section className="section-tight">
      <div className="container">
        <Reveal>
          <SectionHead kicker={c.kicker} title={c.title} />
        </Reveal>
        <Reveal className="steps">
          {c.steps.map((s, i) => (
            <div className="step" key={i}>
              <span className="n">{String(i + 1).padStart(2, '0')}</span>
              <h3>{s.title}</h3>
              <p>{s.text}</p>
            </div>
          ))}
        </Reveal>
      </div>
    </section>
  );
}
