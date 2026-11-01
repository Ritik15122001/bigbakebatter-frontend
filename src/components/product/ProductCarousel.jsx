import { useRef } from 'react';
import Icon from '../common/Icon';
import Reveal from '../common/Reveal';
import SmartLink from '../common/SmartLink';
import ProductCard from './ProductCard';

/**
 * Section heading + a swipeable row of product cards (4 / 3 / 2 per view) with
 * prev/next arrows that wrap around at either end.
 * link: { to, label } for an optional "View all" button.
 */
export default function ProductCarousel({ products, kicker, title, sub, link }) {
  const railRef = useRef(null);

  const scroll = (dir) => {
    const r = railRef.current;
    if (!r) return;
    const max = r.scrollWidth - r.clientWidth;
    if (dir > 0 && r.scrollLeft >= max - 4) return r.scrollTo({ left: 0, behavior: 'smooth' });
    if (dir < 0 && r.scrollLeft <= 4) return r.scrollTo({ left: max, behavior: 'smooth' });
    r.scrollBy({ left: dir * r.clientWidth, behavior: 'smooth' });
  };

  return (
    <>
      <Reveal className="section-head">
        <div className="st">
          {kicker && <span className="kicker kicker-script">{kicker}</span>}
          <h2 className="display-md">{title}</h2>
          {sub && <p className="lede">{sub}</p>}
        </div>
        <div className="row gap-3 center">
          {products.length > 4 && (
            <div className="rail-btns">
              <button aria-label="Previous cakes" onClick={() => scroll(-1)}>
                <Icon name="cleft" className="icon icon-sm" />
              </button>
              <button aria-label="Next cakes" onClick={() => scroll(1)}>
                <Icon name="cright" className="icon icon-sm" />
              </button>
            </div>
          )}
          {link?.to && (
            <SmartLink className="btn btn-outline btn-sm" to={link.to}>
              {link.label}
              <Icon name="aright" className="icon icon-sm" />
            </SmartLink>
          )}
        </div>
      </Reveal>
      <div className="rail rail-featured" ref={railRef}>
        {products.map((p) => (
          <ProductCard key={p.id} product={p} />
        ))}
      </div>
    </>
  );
}
