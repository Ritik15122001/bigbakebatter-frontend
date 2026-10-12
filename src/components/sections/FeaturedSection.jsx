import { useMemo } from 'react';
import Reveal from '../common/Reveal';
import SectionHead from '../common/SectionHead';
import ProductCard from '../product/ProductCard';
import { useProductStore } from '../../store/productStore';
import { useSection } from '../../hooks/useSection';

export default function FeaturedSection() {
  const products = useProductStore((s) => s.products);
  const c = useSection('home.featured');
  const featured = useMemo(
    () => [...products.filter((p) => p.tag), ...products.filter((p) => !p.tag)].slice(0, 4),
    [products]
  );

  return (
    <section className="section">
      <div className="container">
        <Reveal>
          <SectionHead
            kicker={c.kicker}
            title={c.title}
            sub={c.sub}
            link={{ to: c.linkTo, label: c.linkLabel }}
          />
        </Reveal>
        <Reveal className="grid-products">
          {featured.map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </Reveal>
      </div>
    </section>
  );
}
