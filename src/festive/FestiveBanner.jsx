import { Link } from 'react-router-dom';
import { useFestival } from './useFestival';
import Diya from './Diya';
import Pic from '../components/common/Pic';
import Icon from '../components/common/Icon';

const isExternal = (href) => /^https?:\/\//i.test(href || '');

/**
 * Homepage festival band: greeting, headline and CTA on a rangoli-patterned
 * night background with a row of flickering diyas. Uses the admin's banner
 * photo on the right when one is uploaded, otherwise an illustrated rangoli.
 */
export default function FestiveBanner() {
  const festival = useFestival();
  if (!festival?.effects.banner) return null;
  const { greeting, headline, sub, cta, ctaHref, image } = festival;

  return (
    <section className="festive-banner-wrap">
      <div className="container">
        <div className={`festive-banner ${image ? 'has-image' : ''}`}>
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
            <div className="festive-diyas">
              {[0, 1, 2, 3, 4].map((i) => (
                <Diya key={i} delay={i * 230} />
              ))}
            </div>
          </div>
          <div className="festive-banner-art">
            {image ? (
              <Pic src={image} alt={headline || 'Festive offer'} ph={['#5c1a10', '#2a0b06']} sizes="100vw"/>
            ) : (
              <svg className="festive-rangoli" viewBox="0 0 200 200" aria-hidden="true">
                {Array.from({ length: 12 }, (_, i) => (
                  <ellipse key={`o${i}`} cx="100" cy="46" rx="14" ry="40" transform={`rotate(${i * 30} 100 100)`} fill={i % 2 ? '#ff9f1c' : '#e63946'} opacity="0.9" />
                ))}
                {Array.from({ length: 12 }, (_, i) => (
                  <ellipse key={`m${i}`} cx="100" cy="64" rx="9" ry="24" transform={`rotate(${i * 30 + 15} 100 100)`} fill={i % 2 ? '#ffd166' : '#06d6a0'} />
                ))}
                {Array.from({ length: 8 }, (_, i) => (
                  <ellipse key={`i${i}`} cx="100" cy="78" rx="6" ry="14" transform={`rotate(${i * 45} 100 100)`} fill="#c77dff" />
                ))}
                <circle cx="100" cy="100" r="16" fill="#ffd166" />
                <circle cx="100" cy="100" r="9" fill="#e63946" />
                <circle cx="100" cy="100" r="3.5" fill="#fff7d6" />
                {Array.from({ length: 24 }, (_, i) => (
                  <circle key={`d${i}`} cx="100" cy="6" r="2.4" transform={`rotate(${i * 15} 100 100)`} fill="#fff1c1" />
                ))}
              </svg>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
