import { Link } from 'react-router-dom';
import { useFestival } from './useFestival';
import { Deco, Art } from './art';
import Pic from '../components/common/Pic';
import Icon from '../components/common/Icon';

const isExternal = (href) => /^https?:\/\//i.test(href || '');

/**
 * Homepage festival band: greeting, headline and CTA on a themed background
 * with festival decorations. Uses the admin's banner photo on the right when
 * one is uploaded, otherwise that festival's illustration.
 */
export default function FestiveBanner() {
  const festival = useFestival();
  if (!festival?.effects.banner) return null;
  const { greeting, headline, sub, cta, ctaHref, image } = festival;

  return (
    <section className="festive-banner-wrap">
      <div className="container">
        <div className={`festive-banner theme-${festival.preset.key} ${image ? 'has-image' : ''}`}>
          <div className="festive-banner-copy">
            {greeting && <span className="kicker kicker-script festive-greeting">{greeting}</span>}
            {headline && <h2>{headline}</h2>}
            {sub && <p>{sub}</p>}
            {cta && (
              isExternal(ctaHref) ? (
                <a className="btn btn-primary btn-lg festive-cta" href={ctaHref} target="_blank" rel="noopener noreferrer">
                  {cta}
                  <Icon name="aright" className="icon icon-sm" />
                </a>
              ) : (
                <Link className="btn btn-primary btn-lg festive-cta" to={ctaHref || '/shop'}>
                  {cta}
                  <Icon name="aright" className="icon icon-sm" />
                </Link>
              )
            )}
            <Deco preset={festival.preset} />
          </div>
          <div className="festive-banner-art">
            {image ? (
              <Pic src={image} alt={headline || 'Festive offer'} ph={['#3a2a2a', '#1a1010']} sizes="100vw"/>
            ) : (
              <Art preset={festival.preset} />
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
