import { useMemo } from 'react';
import { Link } from 'react-router-dom';
import Icon from '../common/Icon';
import Pic from '../common/Pic';
import SmartLink from '../common/SmartLink';
import { useProductStore } from '../../store/productStore';
import { useSection } from '../../hooks/useSection';

function MerchThumb({ product, label }) {
  return (
    <Link to={`/product/${product.id}`} aria-label={product.name}>
      <Pic src={product.img[0]} alt={product.name} ph={product.ph} sizes="(max-width: 719px) 40vw, 300px" />
      <span className="cap">{label || product.name}</span>
    </Link>
  );
}

export default function MerchGrid() {
  const products = useProductStore((s) => s.products);
  const c = useSection('home.merch');

  const cards = useMemo(() => {
    if (!products.length) return [];
    const cheap = products.filter((p) => p.base < c.valueMaxPrice).slice(0, 4);
    const egg = products.filter((p) => p.eggless).slice(0, 4);
    const best = [...products].sort((a, b) => b.sold - a.sold).slice(0, 4);
    // One tile per configured category: its first cake, captioned with the category (or a custom caption).
    const occ = c.occasionTiles
      .slice(0, 4)
      .map((t) => {
        const product = products.find((p) => p.cat === t.category);
        return product ? { product, label: t.label || t.category } : null;
      })
      .filter(Boolean);

    return [
      { title: c.occasionTitle, items: occ.map((o) => o.product), labels: occ.map((o) => o.label), link: c.occasionLink, to: c.occasionLinkTo },
      { title: c.bestTitle, items: best, labels: null, link: c.bestLink, to: c.bestLinkTo },
      { title: c.valueTitle, items: cheap, labels: null, link: c.valueLink, to: c.valueLinkTo },
      { title: c.vegTitle, items: egg, labels: null, link: c.vegLink, to: c.vegLinkTo },
    ];
  }, [products, c]);

  if (!cards.length) return null;

  return (
    <div className="merch-grid">
      {cards.map((card, ci) => (
        <article className="merch-card" key={ci}>
          <h3>{card.title}</h3>
          <div className="merch-thumbs">
            {card.items.map((p, i) => (
              <MerchThumb key={p.id} product={p} label={card.labels ? card.labels[i] : null} />
            ))}
          </div>
          <SmartLink className="mlink" to={card.to}>
            {card.link}
            <Icon name="aright" className="icon icon-sm" />
          </SmartLink>
        </article>
      ))}
    </div>
  );
}
