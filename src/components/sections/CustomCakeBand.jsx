import Reveal from '../common/Reveal';
import Icon from '../common/Icon';
import Pic from '../common/Pic';
import SmartLink from '../common/SmartLink';
import { useSection } from '../../hooks/useSection';

export default function CustomCakeBand() {
  const c = useSection('home.customBand');

  return (
    <section className="section-tight">
      <div className="container">
        <Reveal className="band">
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
              <SmartLink className="btn btn-primary btn-lg" to={c.primaryLink}>
                {c.primaryLabel}
                <Icon name="aright" className="icon icon-sm" />
              </SmartLink>
              {c.secondaryLabel && (
                <SmartLink className="btn btn-ondark btn-lg" to={c.secondaryLink}>
                  {c.secondaryLabel}
                </SmartLink>
              )}
            </div>
          </div>
          <div className="band-media">
            <Pic src={c.image} alt={c.imageAlt} ph={['#E7E0D4', '#A08D72', '#FBF6F0']} sizes="(max-width: 1023px) 100vw, 50vw"/>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
