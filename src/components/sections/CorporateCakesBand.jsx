import Reveal from '../common/Reveal';
import Icon from '../common/Icon';
import Pic from '../common/Pic';
import SmartLink from '../common/SmartLink';
import { useSection } from '../../hooks/useSection';

export default function CorporateCakesBand() {
  const c = useSection('home.corporateBand');

  return (
    <section className="section-tight">
      <div className="container">
        <Reveal className="band">
          <div className="band-media">
            <Pic src={c.image} alt={c.imageAlt} ph={['#5A3B27', '#2F1B10', '#7A5334']} sizes="(max-width: 1023px) 100vw, 50vw"/>
          </div>
          <div className="band-copy">
            <span className="kicker kicker-script" style={{ color: 'var(--c-accent)' }}>
              {c.kicker}
            </span>
            <h2>{c.title}</h2>
            <p>{c.text}</p>
            <div className="band-list">
              {c.points.map((pt, i) => (
                <div key={i}>
                  <Icon name={pt.icon} className="icon icon-sm" />
                  {pt.text}
                </div>
              ))}
            </div>
            <div className="hero-cta">
              <SmartLink className="btn btn-primary btn-lg" to={c.buttonLink}>
                {c.buttonLabel}
                <Icon name="aright" className="icon icon-sm" />
              </SmartLink>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
