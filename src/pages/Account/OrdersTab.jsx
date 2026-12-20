import { useCallback, useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import EmptyState from '../../components/common/EmptyState';
import Icon from '../../components/common/Icon';
import Pic from '../../components/common/Pic';
import Stars from '../../components/common/Stars';
import ReviewModal from '../../components/modals/ReviewModal';
import { money } from '../../utils/format';
import { useProductStore } from '../../store/productStore';
import { getMyReviews } from '../../services/reviewService';
import { statusTone, fmtDateTime } from './orderFormat';

const FLOW = ['New', 'Baking', 'Out for delivery', 'Delivered'];
const REVIEW_NOTE = { Pending: 'Awaiting approval', Published: 'Live on the website', Hidden: 'Not shown publicly' };

/**
 * One row per distinct cake in the order that is still in the shop. Add-ons are
 * skipped (their pid isn't a product), and older orders without a pid are matched by name.
 */
const reviewableItems = (o, products) => {
  const seen = new Set();
  return o.items
    .map((it) => {
      const product = products.find((p) => (it.pid ? p.id === it.pid : p.name === it.name));
      return product ? { ...it, pid: product.id } : null;
    })
    .filter((it) => it && !seen.has(it.pid) && seen.add(it.pid));
};

export default function OrdersTab({ orders, loaded }) {
  const products = useProductStore((s) => s.allProducts);
  const [myReviews, setMyReviews] = useState([]);
  const [reviewing, setReviewing] = useState(null); // { order, item }

  const loadReviews = useCallback(() => getMyReviews().then(setMyReviews).catch(() => {}), []);
  const hasDelivered = orders.some((o) => o.status === 'Delivered');
  useEffect(() => {
    if (hasDelivered) loadReviews();
  }, [hasDelivered, loadReviews]);

  const reviewFor = (o, pid) => myReviews.find((r) => String(r.order) === String(o.id) && String(r.product) === String(pid));

  if (!loaded) {
    return (
      <div className="stack gap-4">
        {[1, 2, 3].map((i) => (
          <div className="order-card" key={i} style={{ height: 150 }}>
            <div className="skel" style={{ height: '100%' }} />
          </div>
        ))}
      </div>
    );
  }

  if (orders.length === 0) {
    return (
      <EmptyState
        icon="bag"
        title="No orders yet"
        text="Once you place an order it shows up here with live status, delivery details and your invoice."
        action={{ to: '/shop', label: 'Start shopping' }}
      />
    );
  }

  const imgFor = (item) => products.find((p) => p.id === item.pid || p.name === item.name)?.img?.[0];
  const phFor = (item) => products.find((p) => p.id === item.pid || p.name === item.name)?.ph;

  return (
    <div className="stack gap-4">
      {orders.map((o) => {
        const stepIdx = o.status === 'Cancelled' ? FLOW.length : FLOW.indexOf(o.status);
        const shown = o.items.slice(0, 3);
        const extra = o.items.length - shown.length;
        return (
          <article className="order-card" key={o.id}>
            <div className="oc-head">
              <span className="row gap-3 center wrap">
                <span className="oc-code">{o.code}</span>
                <span className="tiny muted">{fmtDateTime(o.createdAt)}</span>
              </span>
              <span className={`badge ${statusTone(o.status)}`}>{o.status}</span>
            </div>

            <div className="oc-body">
              <span className="oc-thumbs">
                {shown.map((it, i) => (
                  <span className="oc-thumb" key={`${it.name}-${i}`}>
                    <Pic src={imgFor(it)} alt={it.name} ph={phFor(it)} sizes="(max-width: 719px) 40vw, 120px"/>
                    {i === shown.length - 1 && extra > 0 && <span className="more">+{extra}</span>}
                  </span>
                ))}
              </span>
              <span className="stack gap-2 grow" style={{ minWidth: 180 }}>
                <span className="small" style={{ color: 'var(--c-ink)', fontWeight: 500 }}>
                  {o.items.map((it) => `${it.name} × ${it.qty}`).join(', ')}
                </span>
                {o.fulfillment?.method === 'Shiprocket' && o.fulfillment.awbCode && (
                  <span className="small oc-courier">
                    <span className="muted">
                      {[o.fulfillment.courierName, o.fulfillment.currentStatus, o.fulfillment.etd && `Expected ${o.fulfillment.etd}`].filter(Boolean).join(' · ')}
                    </span>
                    {o.fulfillment.trackingUrl && (
                      <a className="link-btn" href={o.fulfillment.trackingUrl} target="_blank" rel="noopener noreferrer">
                        Track ↗
                      </a>
                    )}
                  </span>
                )}
                <span className={`oc-steps ${o.status === 'Cancelled' ? 'cancelled' : ''}`} aria-hidden="true">
                  {FLOW.map((s, i) => (
                    <i key={s} className={i <= stepIdx ? 'on' : ''} />
                  ))}
                </span>
              </span>
              <span className="stack gap-2" style={{ alignItems: 'flex-end' }}>
                <b style={{ fontSize: '1.1rem' }}>{money(o.amount)}</b>
                <Link className="btn btn-dark btn-sm" to={`/track?order=${encodeURIComponent(o.code)}`}>
                  <Icon name="truck" className="icon icon-sm" />
                  {o.status === 'Delivered' || o.status === 'Cancelled' ? 'View details' : 'Track order'}
                </Link>
              </span>
            </div>

            <dl className="oc-meta">
              <div>
                <dt>Deliver by</dt>
                <dd>{o.deliver || '—'}</dd>
              </div>
              <div>
                <dt>Slot</dt>
                <dd>{o.slot || '—'}</dd>
              </div>
              <div>
                <dt>Paid via</dt>
                <dd>{o.pay}</dd>
              </div>
              <div className="oc-wide">
                <dt>Delivery address</dt>
                <dd>{o.addr}</dd>
              </div>
            </dl>

            {o.status === 'Delivered' && reviewableItems(o, products).length > 0 && (
              <div className="oc-rate">
                <p className="oc-rate-title">Rate your cake{reviewableItems(o, products).length === 1 ? '' : 's'}</p>
                {reviewableItems(o, products).map((it) => {
                  const review = reviewFor(o, it.pid);
                  return (
                    <div className="oc-rate-row" key={it.pid}>
                      <span className="oc-thumb"><Pic src={imgFor(it)} alt={it.name} ph={phFor(it)} /></span>
                      <span className="name">{it.name}</span>
                      {review ? (
                        <span className="done">
                          <Stars rating={review.rating} />
                          {REVIEW_NOTE[review.status] || 'Reviewed'}
                        </span>
                      ) : (
                        <button type="button" className="btn btn-outline btn-sm" onClick={() => setReviewing({ order: o, item: it })}>
                          <Icon name="star" className="icon icon-sm" />
                          Write a review
                        </button>
                      )}
                    </div>
                  );
                })}
              </div>
            )}
          </article>
        );
      })}

      {reviewing && (
        <ReviewModal
          target={reviewing}
          onClose={() => setReviewing(null)}
          onSubmitted={(review) => {
            if (review) setMyReviews((prev) => [review, ...prev]);
            else loadReviews();
            setReviewing(null);
          }}
        />
      )}
    </div>
  );
}
