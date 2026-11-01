import { Link } from 'react-router-dom';
import Icon from '../common/Icon';
import Pic from '../common/Pic';
import { useHeroSlider } from '../../hooks/useHeroSlider';

export default function Hero({ banners: bannersProp }) {
  const banners = Array.isArray(bannersProp) ? bannersProp.filter(Boolean) : [];
  const { index, goTo, next, prev, setPaused, swipe } = useHeroSlider(banners.length, 6000);

  return (
    <section className="hero">
      <div
        className="hero-shell"
        onMouseEnter={() => setPaused(true)}
        onMouseLeave={() => setPaused(false)}
        {...swipe}
      >
        <div className="hero-slides">
          {banners.map((b, i) => (
            <div key={b.id} className={`hero-slide ${i === index ? 'on' : ''}`} role="group" aria-roledescription="slide" aria-label={`${i + 1} of ${banners.length}`}>
              <div className="hero-bg">
                <Pic src={b.img} alt={b.headline} ph={b.ph} priority={i === index} sizes="100vw" />
              </div>
              <div className="hero-copy">
                <span className="kicker kicker-script">{b.kicker}</span>
                <h1>{b.headline}</h1>
                <p>{b.sub}</p>
                {b.cta && (
                  <div className="hero-cta">
                    <Link className="btn btn-primary btn-lg" to={b.ctaHref || '/shop'}>
                      {b.cta}
                      <Icon name="aright" className="icon icon-sm" />
                    </Link>
                  </div>
                )}
              </div>
              {(() => {
                const [big, sm] = Array.isArray(b.badge) ? b.badge : [];
                if (!big && !sm) return null;
                return (
                  <div className="hero-promo">
                    {big && <span className="big">{big}</span>}
                    {sm && <span className="sm">{sm}</span>}
                  </div>
                );
              })()}
            </div>
          ))}
        </div>

        <div className="hero-dots" role="tablist" aria-label="Slides">
          {banners.map((b, i) => (
            <button
              key={b.id}
              className={i === index ? 'on' : ''}
              role="tab"
              aria-label={`Slide ${i + 1}`}
              aria-selected={i === index}
              onClick={() => goTo(i)}
            />
          ))}
        </div>
        <div className="hero-nav">
          <button aria-label="Previous slide" onClick={prev}>
            <Icon name="cleft" />
          </button>
          <button aria-label="Next slide" onClick={next}>
            <Icon name="cright" />
          </button>
        </div>
      </div>
    </section>
  );
}
