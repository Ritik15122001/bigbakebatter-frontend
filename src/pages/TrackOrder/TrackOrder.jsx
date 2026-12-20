import { useEffect, useRef, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import Breadcrumbs from '../../components/common/Breadcrumbs';
import EmptyState from '../../components/common/EmptyState';
import Icon from '../../components/common/Icon';
import CourierTracking from '../../components/track/CourierTracking';
import { money } from '../../utils/format';
import { useOrderStore } from '../../store/orderStore';
import { useUserStore } from '../../store/userStore';
import { useDocumentTitle } from '../../hooks/useDocumentTitle';
import { useSection } from '../../hooks/useSection';

// Order statuses in timeline order; each step's wording comes from the `track.page` section (same order).
const STEPS = ['New', 'Baking', 'Out for delivery', 'Delivered'];

export default function TrackOrder() {
  const [searchParams] = useSearchParams();
  const trackByCode = useOrderStore((s) => s.trackByCode);
  const fetchMyOrder = useOrderStore((s) => s.fetchMyOrder);
  const isLoggedIn = useUserStore((s) => s.isLoggedIn);
  const authChecked = useUserStore((s) => s.authChecked);
  const [query, setQuery] = useState(searchParams.get('order') || '');
  const [order, setOrder] = useState(null);
  const [searched, setSearched] = useState(false);
  const [loading, setLoading] = useState(false);
  const autoRan = useRef(false);
  const copy = useSection('track.page');

  useDocumentTitle('Track your order');

  const runSearch = async (raw) => {
    let code = (raw || '').trim().toUpperCase();
    if (!code) return;
    if (!code.startsWith('#')) code = `#${code}`;
    setLoading(true);
    setSearched(true);
    try {
      // The public endpoint only returns status/slot/items; the owner gets full detail.
      let found = isLoggedIn ? await fetchMyOrder(code) : null;
      if (!found) found = await trackByCode(code);
      setOrder(found);
    } catch {
      setOrder(null);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    // Wait for the session check so a signed-in owner gets the full order view.
    if (autoRan.current || !authChecked) return;
    autoRan.current = true;
    if (searchParams.get('order')) runSearch(searchParams.get('order'));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [authChecked]);

  const stepIndex = order ? (order.status === 'Cancelled' ? -1 : STEPS.indexOf(order.status)) : -1;

  const handleSearch = (e) => {
    e.preventDefault();
    runSearch(query);
  };

  return (
    <div className="container section">
      <Breadcrumbs items={[{ label: 'Home', to: '/' }, { label: 'Track order' }]} />
      <h1 className="display-md" style={{ marginBottom: 8 }}>{copy.title}</h1>
      <p className="lede" style={{ marginBottom: 24 }}>{copy.intro}</p>

      <form className="row gap-3" style={{ maxWidth: 460, marginBottom: 32 }} onSubmit={handleSearch}>
        <input
          className="input"
          placeholder={copy.placeholder}
          value={query}
          onChange={(e) => setQuery(e.target.value)}
        />
        <button className="btn btn-primary" type="submit" disabled={loading}>
          <Icon name="search" className="icon icon-sm" />
          {loading ? 'Searching…' : copy.buttonLabel}
        </button>
      </form>

      {searched && !loading && !order && (
        <EmptyState icon="search" title={copy.notFoundTitle} text={copy.notFoundText} />
      )}

      {order && (
        <div className="tab-split">
          <div>
            <div className="row between center" style={{ marginBottom: 20 }}>
              <div>
                <b style={{ fontSize: '1.2rem' }}>{order.code}</b>
                {order.createdAt && (
                  <p className="small muted">Placed {new Date(order.createdAt).toLocaleDateString('en-GB', { day: '2-digit', month: 'short' })}</p>
                )}
              </div>
              <span className={`badge ${order.status === 'Delivered' ? 'success' : order.status === 'Cancelled' ? 'err' : 'warn'}`}>
                {order.status}
              </span>
            </div>

            {order.status !== 'Cancelled' ? (
              <div className="map-fake" style={{ marginBottom: 28 }}>
                <span className="road" style={{ left: 0, top: '48%', width: '100%', height: 10 }} />
                <span className="road" style={{ left: '38%', top: 0, width: 10, height: '100%' }} />
                <span className="van" style={{ left: stepIndex >= 2 ? '60%' : '20%', top: '40%' }}>
                  <Icon name="truck" className="icon icon-lg" />
                </span>
                <span className="pin" style={{ right: '10%', bottom: '18%' }}>
                  <span>
                    <Icon name="home" className="icon icon-sm" />
                  </span>
                </span>
              </div>
            ) : null}

            <div className="timeline">
              {STEPS.map((s, i) => {
                const done = order.status === 'Cancelled' ? false : i < stepIndex;
                const current = order.status !== 'Cancelled' && i === stepIndex;
                return (
                  <div className={`tl-item ${done ? 'done' : current ? 'current' : 'upcoming'}`} key={s}>
                    <span className="tl-dot">
                      <Icon name={done ? 'check' : current ? 'clock' : 'cal'} className="icon icon-sm" />
                    </span>
                    <h4>{copy.steps[i]?.label || s}</h4>
                    <p>{copy.steps[i]?.text}</p>
                  </div>
                );
              })}
              {order.status === 'Cancelled' && (
                <div className="tl-item done">
                  <span className="tl-dot" style={{ background: 'var(--c-error)', borderColor: 'var(--c-error)' }}>
                    <Icon name="x" className="icon icon-sm" />
                  </span>
                  <h4>{copy.cancelledLabel}</h4>
                </div>
              )}
            </div>

            <CourierTracking fulfillment={order.fulfillment} copy={copy} />
          </div>

          <aside className="card pad-6">
            <h3 style={{ marginBottom: 14 }}>{copy.detailsTitle}</h3>
            <div className="sum-row">
              <span>Deliver by</span>
              <span>{order.deliver || '—'}</span>
            </div>
            <div className="sum-row">
              <span>Slot</span>
              <span>{order.slot || '—'}</span>
            </div>
            {order.addr && (
              <div className="sum-row">
                <span>Address</span>
                <span style={{ textAlign: 'right', maxWidth: '60%' }}>{order.addr}</span>
              </div>
            )}
            {(order.items || []).map((it, i) => (
              <div className="sum-row" key={i}>
                <span>
                  {it.name} × {it.qty}
                </span>
                <span className="muted">{it.weight || ''}</span>
              </div>
            ))}
            {typeof order.amount === 'number' && (
              <div className="sum-row total">
                <span>Amount</span>
                <span>{money(order.amount)}</span>
              </div>
            )}
          </aside>
        </div>
      )}
    </div>
  );
}
