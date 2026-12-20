import { useState } from 'react';
import Icon from '../common/Icon';
import { useUiStore } from '../../store/uiStore';

const SHOWN = 5;
const when = (v) => new Date(v).toLocaleString('en-GB', { day: '2-digit', month: 'short', hour: '2-digit', minute: '2-digit', hour12: true });

/** "5 min ago" style label for the last sync time. */
function ago(v) {
  const mins = Math.max(0, Math.round((Date.now() - new Date(v).getTime()) / 60000));
  if (mins < 1) return 'just now';
  if (mins < 60) return `${mins} min ago`;
  const hrs = Math.round(mins / 60);
  return hrs < 24 ? `${hrs} hr ago` : `${Math.round(hrs / 24)} d ago`;
}

const tone = (s) => (s === 'Delivered' ? 'success' : /rto|lost|damag|undeliver|issue/i.test(s) ? 'err' : 'warn');

/** Live courier details for an order shipped with Shiprocket. Renders nothing for self-delivery orders. */
export default function CourierTracking({ fulfillment, copy }) {
  const [all, setAll] = useState(false);
  const pushToast = useUiStore((s) => s.pushToast);
  if (fulfillment?.method !== 'Shiprocket' || !fulfillment.awbCode) return null;

  const scans = fulfillment.scans || [];
  const visible = all ? scans : scans.slice(0, SHOWN);

  const copyAwb = async () => {
    try {
      await navigator.clipboard.writeText(fulfillment.awbCode);
      pushToast({ title: 'Tracking number copied', kind: 'ok' });
    } catch {
      pushToast({ title: 'Could not copy', kind: 'err' });
    }
  };

  return (
    <section className="courier-card" aria-label={copy.courierTitle}>
      <div className="row between center wrap gap-3">
        <h3 className="courier-title">
          <Icon name="truck" className="icon icon-sm" /> {copy.courierTitle}
        </h3>
        <span className={`badge ${tone(fulfillment.currentStatus)}`}>{fulfillment.currentStatus}</span>
      </div>

      <dl className="courier-meta">
        {fulfillment.courierName && (
          <div>
            <dt>{copy.courierLabel}</dt>
            <dd>{fulfillment.courierName}</dd>
          </div>
        )}
        <div>
          <dt>{copy.awbLabel}</dt>
          <dd>
            <button type="button" className="courier-awb" onClick={copyAwb} title="Copy">
              {fulfillment.awbCode}
            </button>
          </dd>
        </div>
        {fulfillment.etd && (
          <div>
            <dt>{copy.etdLabel}</dt>
            <dd>{fulfillment.etd}</dd>
          </div>
        )}
      </dl>

      {fulfillment.trackingUrl && (
        <a className="btn btn-outline btn-sm" href={fulfillment.trackingUrl} target="_blank" rel="noopener noreferrer">
          {copy.courierButton}
          <Icon name="aupright" className="icon icon-sm" />
        </a>
      )}

      {scans.length === 0 ? (
        <p className="small muted" style={{ marginTop: 14 }}>{copy.scansEmpty}</p>
      ) : (
        <ol className="scan-list">
          {visible.map((s, i) => (
            <li key={`${s.at}-${i}`} className={i === 0 ? 'latest' : ''}>
              <span className="scan-dot" aria-hidden="true" />
              <span className="scan-body">
                <b>{s.activity}</b>
                <span className="tiny muted">{[when(s.at), s.location].filter(Boolean).join(' · ')}</span>
              </span>
            </li>
          ))}
        </ol>
      )}
      {scans.length > SHOWN && (
        <button type="button" className="link-btn small" onClick={() => setAll((v) => !v)}>
          {all ? copy.scansShowLess : `${copy.scansShowAll} (${scans.length})`}
        </button>
      )}
      {fulfillment.lastSyncedAt && <p className="tiny muted" style={{ marginTop: 10 }}>{copy.updatedLabel} {ago(fulfillment.lastSyncedAt)}</p>}
    </section>
  );
}
