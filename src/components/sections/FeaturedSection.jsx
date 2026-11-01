import { useMemo } from 'react';
import ProductCarousel from '../product/ProductCarousel';
import { useProductStore } from '../../store/productStore';
import { useSection } from '../../hooks/useSection';

export default function FeaturedSection() {
  const products = useProductStore((s) => s.products);
  const c = useSection('home.featured');
  // Every cake, with tagged ones (Bestseller, New, Signature…) first.
  const featured = useMemo(() => [...products.filter((p) => p.tag), ...products.filter((p) => !p.tag)], [products]);

  return (
    <section className="section">
      <div className="container">
        <ProductCarousel products={featured} kicker={c.kicker} title={c.title} sub={c.sub} link={{ to: c.linkTo, label: c.linkLabel }} />
      </div>
    </section>
  );
}
