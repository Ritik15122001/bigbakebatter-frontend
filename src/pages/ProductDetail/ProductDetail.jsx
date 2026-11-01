import { useMemo, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import Breadcrumbs from '../../components/common/Breadcrumbs';
import Icon from '../../components/common/Icon';
import Pic from '../../components/common/Pic';
import Stars from '../../components/common/Stars';
import PureVegMark from '../../components/common/PureVegMark';
import Reveal from '../../components/common/Reveal';
import SectionHead from '../../components/common/SectionHead';
import ProductGrid from '../../components/product/ProductGrid';
import QuantitySelector from '../../components/cart/QuantitySelector';
import DeliveryCalendarModal from '../../components/product/DeliveryCalendarModal';
import { weightsForProduct, isBox } from '../../data/products';
import { useOrderStore } from '../../store/orderStore';
import { useDocumentTitle } from '../../hooks/useDocumentTitle';
import { money, fmtDateShort } from '../../utils/format';
import { useCartStore } from '../../store/cartStore';
import { useWishlistStore } from '../../store/wishlistStore';
import { useUiStore } from '../../store/uiStore';
import { useProductStore } from '../../store/productStore';
import { shareProduct } from '../../utils/share';
import RichText from '../../components/common/RichText';
import { useContentStore } from '../../store/contentStore';
import { useSection } from '../../hooks/useSection';

// Tab ids; their visible names come from the editable `product.page` section.
const TABS = [
  { id: 'desc', label: 'descriptionTab' },
  { id: 'ingredients', label: 'ingredientsTab' },
  { id: 'delivery', label: 'deliveryTab' },
  { id: 'reviews', label: 'reviewsTab' },
];

export default function ProductDetail() {
  const { id } = useParams();
  const products = useProductStore((s) => s.products);
  // Look up in allProducts so a direct link still works if its category is switched off.
  const allProducts = useProductStore((s) => s.allProducts);
  const product = allProducts.find((p) => p.id === id);
  const setCheckoutField = useOrderStore((s) => s.setCheckoutField);
  useDocumentTitle(product?.name);

  const addItem = useCartStore((s) => s.addItem);
  const isWished = useWishlistStore((s) => s.isWished(id));
  const toggleWish = useWishlistStore((s) => s.toggle);
  const pushToast = useUiStore((s) => s.pushToast);
  const openAddonsModal = useUiStore((s) => s.openAddonsModal);

  const [activeImg, setActiveImg] = useState(0);
  const [weightIdx, setWeightIdx] = useState(0);
  const [qty, setQty] = useState(1);
  const [msg, setMsg] = useState('');
  const [date, setDate] = useState(null);
  const [slot, setSlot] = useState(null);
  const [calOpen, setCalOpen] = useState(false);
  const [tab, setTab] = useState(TABS[0].id);
  const copy = useSection('product.page');
  const siteReviews = useContentStore((s) => s.reviews);
  // Reviews tied to this cake (admin → Reviews → cake) come first; general ones fill the rest.
  const productReviews = useMemo(() => {
    const pid = product?.id;
    const own = siteReviews.filter((r) => r.product && r.product === pid);
    const general = siteReviews.filter((r) => !r.product);
    return [...own, ...general].slice(0, Math.max(2, own.length));
  }, [siteReviews, product?.id]);

  const related = useMemo(
    () => (product ? products.filter((p) => p.cat === product.cat && p.id !== product.id).slice(0, 4) : []),
    [product, products]
  );

  if (!product) {
    return (
      <div className="container section text-center">
        <h1>{copy.notFoundTitle}</h1>
        <p className="lede">{copy.notFoundText}</p>
        <Link className="btn btn-primary" to="/shop">
          {copy.notFoundButton}
        </Link>
      </div>
    );
  }

  const weights = weightsForProduct(product);
  // Box products sell at one fixed price: no weight picker, always the first option.
  const box = isBox(product);
  const wIdx = box ? 0 : Math.min(weightIdx, weights.length - 1);
  const price = weights[wIdx].amount;
  const images = Array.isArray(product.img) ? product.img : [];
  const out = product.stock === 'Out of stock';

  const buildOpts = () => ({ eggless: true, msg });

  const handleAdd = () => {
    addItem(product, wIdx, qty, buildOpts());
    pushToast({ title: 'Added to cart', subtitle: box ? product.name : `${product.name} · ${weights[wIdx].w}`, kind: 'ok' });
  };

  const handleBuyNow = () => {
    addItem(product, wIdx, qty, buildOpts());
    openAddonsModal();
  };

  const handleWish = () => {
    toggleWish(product.id);
    pushToast({ title: isWished ? 'Removed from wishlist' : 'Added to wishlist', kind: isWished ? 'info' : 'ok' });
  };

  const handleShare = () => shareProduct(product, pushToast);

  return (
    <div className="container section">
      <Breadcrumbs
        items={[
          { label: 'Home', to: '/' },
          { label: product.cat, to: `/shop?category=${encodeURIComponent(product.cat)}` },
          { label: product.name },
        ]}
      />

      <div className="pdp">
        <div className="gallery">
          <div className="gal-main">
            <Pic src={images[activeImg]} alt={product.name} ph={product.ph} priority sizes="(max-width: 1023px) 92vw, 45vw" />
          </div>
          <div className="gal-thumbs">
            {images.map((src, i) => (
              <button key={src} className={i === activeImg ? 'on' : ''} onClick={() => setActiveImg(i)} aria-label={`Photo ${i + 1}`}>
                <Pic src={src} alt="" ph={product.ph} sizes="72px" />
              </button>
            ))}
          </div>
        </div>

        <div>
          <span className="row gap-2 center" style={{ marginBottom: 6 }}>
            <PureVegMark label={copy.vegLabel} />
            {product.tag && <span className="badge">{product.tag}</span>}
          </span>
          <h1 className="pdp-title">{product.name}</h1>
          <p className="muted" style={{ marginBottom: 10 }}>{product.flavour}</p>
          <span className="row gap-2 center" style={{ marginBottom: 18 }}>
            <Stars rating={product.rating} />
            <b className="small">{product.rating}</b>
            <span className="small muted">({product.reviews} reviews) · {product.sold} sold</span>
          </span>

          <div className="price-block" style={{ marginBottom: 20 }}>
            <span className="now">{money(price)}</span>
            {product.stock === 'Low stock' && <span className="badge warn">Only {product.qty} left</span>}
            {out && <span className="badge err">Sold out</span>}
          </div>

          {!box && (
            <div className="field" style={{ marginBottom: 18 }}>
              <label>Weight</label>
              <div className="opt-row">
                {weights.map((w, i) => (
                  <button key={w.w} className={`opt ${i === wIdx ? 'on' : ''}`} onClick={() => setWeightIdx(i)}>
                    {w.w}
                    <small>{money(w.amount)}</small>
                  </button>
                ))}
              </div>
            </div>
          )}

          <div className="field" style={{ marginBottom: 18 }}>
            <label htmlFor="cakemsg">Message on cake (free, optional)</label>
            <input
              id="cakemsg"
              className="input"
              placeholder="e.g. Happy Birthday Aanya!"
              maxLength={30}
              value={msg}
              onChange={(e) => setMsg(e.target.value)}
            />
          </div>

          <div className="field" style={{ marginBottom: 18 }}>
            <label>Delivery</label>
            <button className="field" style={{ border: '1.5px solid var(--c-border-strong)', borderRadius: 'var(--r-md)', padding: '11px 14px', flexDirection: 'row', alignItems: 'center', gap: 10, width: '100%', textAlign: 'left' }} onClick={() => setCalOpen(true)}>
              <Icon name="cal" className="icon icon-sm" />
              <span className="grow small">
                {date ? `${fmtDateShort(date)}${slot ? ' · ' + slot : ''}` : 'Choose a delivery date & slot'}
              </span>
              <Icon name="cright" className="icon icon-sm" />
            </button>
          </div>

          <div className="row gap-3 center" style={{ marginBottom: 20 }}>
            <QuantitySelector qty={qty} onChange={(v) => setQty(Math.max(1, v))} />
            <button className={`btn-icon ${isWished ? 'on' : ''}`} aria-label="Wishlist" onClick={handleWish} style={isWished ? { color: 'var(--c-accent)' } : undefined}>
              <Icon name="heart" />
            </button>
            <button className="btn-icon" aria-label="Share this cake" onClick={handleShare}>
              <Icon name="share" />
            </button>
          </div>

          <div className="pdp-actions">
            <button className="btn btn-outline" disabled={out} onClick={handleAdd}>
              <Icon name="bag" className="icon icon-sm" />
              Add to cart
            </button>
            <button className="btn btn-primary" disabled={out} onClick={handleBuyNow}>
              Buy now
            </button>
          </div>

          <dl className="spec-list" style={{ marginTop: 20 }}>
            <div>
              <dt>{copy.categoryLabel}</dt>
              <dd>{product.cat}</dd>
            </div>
            {copy.specs.map((sp, i) => (
              <div key={i}>
                <dt>{sp.label}</dt>
                <dd>{sp.value}</dd>
              </div>
            ))}
            <div>
              <dt>{copy.availabilityLabel}</dt>
              <dd>{product.stock}</dd>
            </div>
          </dl>
        </div>
      </div>

      <div className="pdp-tabbody">
        <div className="tabs" role="tablist">
          {TABS.map((t) => (
            <button key={t.id} role="tab" aria-selected={tab === t.id} className={tab === t.id ? 'on' : ''} onClick={() => setTab(t.id)}>
              {copy[t.label]}
            </button>
          ))}
        </div>

        {tab === 'desc' && (
          <div style={{ paddingTop: 24, maxWidth: '70ch' }}>
            <p>{product.desc}</p>
          </div>
        )}

        {tab === 'ingredients' && (
          <div style={{ paddingTop: 24, maxWidth: '70ch' }}>
            <RichText text={copy.ingredients} />
          </div>
        )}

        {tab === 'delivery' && (
          <div style={{ paddingTop: 24, maxWidth: '70ch' }}>
            <RichText text={copy.delivery} />
          </div>
        )}

        {tab === 'reviews' && (
          <div style={{ paddingTop: 24 }} className="tab-split">
            {/* Real customer reviews (admin → Reviews), same card markup the placeholder used. */}
            <div className="review-grid">
              {productReviews.map((r, i) => (
                <div className="review" key={r.id || i}>
                  <p className="quote">{r.text}</p>
                  <div className="who">
                    <span className="avatar">{(r.name || '?')[0]}</span>
                    <span>
                      <b style={{ display: 'block', fontSize: 'var(--fs-sm)' }}>{r.name}</b>
                    </span>
                    <Stars rating={r.rating} />
                  </div>
                </div>
              ))}
            </div>
            <div className="rate-summary" style={{ flexDirection: 'column', alignItems: 'flex-start', gap: 14 }}>
              <span className="rate-big">{product.rating}</span>
              <Stars rating={product.rating} />
              <span className="small muted">{product.reviews} reviews</span>
              {[5, 4, 3, 2, 1].map((n) => (
                <span key={n} className="row gap-3 center" style={{ width: '100%' }}>
                  <span className="tiny muted" style={{ width: 12 }}>{n}</span>
                  <span className="bar">
                    <i style={{ width: `${n === Math.round(product.rating) ? 70 : 20 / n}%` }} />
                  </span>
                </span>
              ))}
            </div>
          </div>
        )}
      </div>

      {related.length > 0 && (
        <div style={{ marginTop: 'var(--s-9)' }}>
          <Reveal>
            <SectionHead kicker={copy.relatedKicker} title={copy.relatedTitle} />
          </Reveal>
          <ProductGrid products={related} />
        </div>
      )}

      <div className="pdp-sticky">
        <span className="grow">
          <b className="pricetag">{money(price)}</b>
        </span>
        <button className="btn btn-outline" disabled={out} onClick={handleAdd} style={{ flex: 1 }}>
          Add to cart
        </button>
        <button className="btn btn-primary" disabled={out} onClick={handleBuyNow} style={{ flex: 1 }}>
          Buy now
        </button>
      </div>

      <DeliveryCalendarModal
        open={calOpen}
        onClose={() => setCalOpen(false)}
        date={date}
        slot={slot}
        onPick={(d, s) => {
          setDate(d);
          setSlot(s);
          // Carry the choice into checkout as its default.
          setCheckoutField('date', d);
          setCheckoutField('slot', s);
          setCalOpen(false);
        }}
      />
    </div>
  );
}
