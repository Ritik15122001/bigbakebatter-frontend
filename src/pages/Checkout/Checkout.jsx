import { useEffect, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Breadcrumbs from '../../components/common/Breadcrumbs';
import Icon from '../../components/common/Icon';
import DeliveryCalendarModal from '../../components/product/DeliveryCalendarModal';
import { money, fmtDateShort, formatPhone, telHref } from '../../utils/format';
import { useCartStore, toOrderItems } from '../../store/cartStore';
import { useOrderStore } from '../../store/orderStore';
import { useUserStore } from '../../store/userStore';
import { useUiStore } from '../../store/uiStore';
import { useContentStore } from '../../store/contentStore';
import { createRazorpayOrder, openRazorpayCheckout } from '../../services/paymentService';
import { useCartQuote } from '../../hooks/useCartQuote';
import { useDocumentTitle } from '../../hooks/useDocumentTitle';
import { useServiceArea } from '../../hooks/useServiceArea';
import { deliverySlots, isSlotAvailable } from '../../utils/delivery';
import { SERVICE_RADIUS_KM } from '../../utils/serviceArea';

const PAY_OPTS = [
  { key: 'upi', label: 'UPI', value: 'UPI', sub: 'Google Pay, PhonePe, Paytm & more', icon: 'phone' },
  { key: 'card', label: 'Credit / Debit card', value: 'Card', sub: 'Visa, Mastercard, Rupay', icon: 'gift' },
  { key: 'netbanking', label: 'Net banking', value: 'Net Banking', sub: 'All major Indian banks', icon: 'home' },
];

export default function Checkout() {
  const navigate = useNavigate();
  const items = useCartStore((s) => s.items);
  const promo = useCartStore((s) => s.promo);
  const clearCart = useCartStore((s) => s.clearCart);
  const setQuote = useCartStore((s) => s.setQuote);
  const placeOrder = useOrderStore((s) => s.placeOrder);
  const checkoutDefaults = useOrderStore((s) => s.checkout);
  const profile = useUserStore((s) => s.profile);
  const settings = useContentStore((s) => s.settings);
  const pushToast = useUiStore((s) => s.pushToast);

  const [name, setName] = useState(profile?.name || '');
  const [email, setEmail] = useState(profile?.email || '');
  const [phone, setPhone] = useState(profile?.phone || '');
  const [addr, setAddr] = useState(profile?.addr || '');
  // Date & slot picked on the product page carry over, if still bookable.
  const [date, setDate] = useState(() => {
    const d = checkoutDefaults?.date;
    return d instanceof Date && deliverySlots(settings).some((sl) => isSlotAvailable(d, sl, settings)) ? d : null;
  });
  const [slot, setSlot] = useState(() => {
    const { date: d, slot: sl } = checkoutDefaults || {};
    return d instanceof Date && sl && deliverySlots(settings).includes(sl) && isSlotAvailable(d, sl, settings) ? sl : null;
  });
  const [calOpen, setCalOpen] = useState(false);
  const [msg, setMsg] = useState('');
  const [notes, setNotes] = useState('');
  const [pay, setPay] = useState('upi');
  const [placing, setPlacing] = useState(false);
  // Set when Razorpay took the money but saving the order failed: { payload, paymentId, message }.
  const [failure, setFailure] = useState(null);
  const orderPlacedRef = useRef(false);
  const { subtotal, discount, delivery: deliveryFee, total, email: quoteEmail, error: quoteError } = useCartQuote({ email });
  const businessPhone = settings?.phones?.[0];
  const serviceArea = useServiceArea();

  useDocumentTitle('Checkout');

  useEffect(() => {
    if (items.length === 0 && !orderPlacedRef.current) navigate('/cart', { replace: true });
  }, [items.length, navigate]);

  if (items.length === 0) {
    return null;
  }

  if (serviceArea.status !== 'in') {
    return (
      <div className="container section">
        <Breadcrumbs items={[{ label: 'Home', to: '/' }, { label: 'Cart', to: '/cart' }, { label: 'Checkout' }]} />
        <h1 className="display-md" style={{ marginBottom: 24 }}>Checkout</h1>
        <div className="card pad-5" role="alert" style={{ maxWidth: 480, margin: '0 auto', textAlign: 'center' }}>
          <Icon name={serviceArea.status === 'checking' ? 'pin' : 'alert'} className="icon icon-lg" style={{ margin: '0 auto 12px', color: 'var(--c-gold)' }} />
          {serviceArea.status === 'checking' && (
            <>
              <h3>Checking delivery availability…</h3>
              <p className="muted" style={{ marginTop: 8 }}>Please allow location access so we can confirm we deliver to you.</p>
            </>
          )}
          {serviceArea.status === 'out' && (
            <>
              <h3>Sorry, we don't deliver here yet</h3>
              <p className="muted" style={{ marginTop: 8 }}>
                We currently deliver within {SERVICE_RADIUS_KM} km of our kitchen
                {serviceArea.distance != null ? ` — you're about ${Math.round(serviceArea.distance)} km away.` : '.'}
                {businessPhone ? (
                  <> Call us on <a className="link-underline" href={telHref(businessPhone)}>{formatPhone(businessPhone)}</a> to check if we can make an exception.</>
                ) : null}
              </p>
            </>
          )}
          {serviceArea.status === 'denied' && (
            <>
              <h3>Location access needed</h3>
              <p className="muted" style={{ marginTop: 8 }}>We need your location to confirm we deliver to your area before you order.</p>
              <button type="button" className="btn btn-primary" style={{ marginTop: 16 }} onClick={serviceArea.retry}>Try again</button>
            </>
          )}
          {serviceArea.status === 'unsupported' && (
            <>
              <h3>Can't verify your location</h3>
              <p className="muted" style={{ marginTop: 8 }}>
                Your browser doesn't support location access.
                {businessPhone ? (
                  <> Please call us on <a className="link-underline" href={telHref(businessPhone)}>{formatPhone(businessPhone)}</a> to place your order.</>
                ) : null}
              </p>
            </>
          )}
        </div>
      </div>
    );
  }

  const valid = name.trim() && email.includes('@') && phone.trim().length >= 8 && addr.trim() && date && slot;

  /** Saves the order for a completed payment. Safe to call again with the same payload. */
  const submitOrder = async (payload) => {
    setPlacing(true);
    try {
      const order = await placeOrder(payload);
      orderPlacedRef.current = true;
      setFailure(null);
      clearCart();
      navigate('/confirmation', { state: { orderCode: order.code } });
    } catch (err) {
      setFailure({ payload, paymentId: payload.razorpayPaymentId, message: err.message });
      pushToast({
        title: 'Payment received — order not confirmed yet',
        subtitle: `Payment ID ${payload.razorpayPaymentId}. Tap “Try again” or call us — please don't pay twice.`,
        kind: 'err',
      });
      setPlacing(false);
    }
  };

  const handlePlaceOrder = async (e) => {
    e.preventDefault();
    if (failure) return;
    if (!valid) {
      pushToast({ title: 'Fill in all required fields', subtitle: 'Address, delivery date and slot are required.', kind: 'err' });
      return;
    }
    if (!isSlotAvailable(date, slot, settings)) {
      pushToast({ title: 'That slot is no longer available', subtitle: 'Please choose another delivery date or slot.', kind: 'err' });
      return;
    }
    setPlacing(true);
    const orderItems = toOrderItems(items);
    const promoCode = promo?.code || '';
    const buyerEmail = email.trim();

    let rzpOrder;
    try {
      rzpOrder = await createRazorpayOrder({ items: orderItems, promoCode, email: buyerEmail });
      // Show exactly what the server is about to charge.
      if (rzpOrder.quote) setQuote(rzpOrder.quote, quoteEmail);
    } catch (err) {
      pushToast({ title: 'Could not start payment', subtitle: err.message, kind: 'err' });
      setPlacing(false);
      return;
    }

    let payment;
    try {
      payment = await openRazorpayCheckout({
        orderId: rzpOrder.orderId,
        amount: rzpOrder.amount,
        currency: rzpOrder.currency,
        keyId: rzpOrder.keyId,
        name,
        email: buyerEmail,
        phone,
      });
    } catch (err) {
      if (err.message === 'Payment cancelled') {
        pushToast({ title: 'Payment cancelled', subtitle: 'Your cart is still saved — try again whenever you\'re ready.', kind: 'info' });
      } else {
        pushToast({ title: 'Payment failed', subtitle: err.message, kind: 'err' });
      }
      setPlacing(false);
      return;
    }

    await submitOrder({
      customer: name.trim(),
      email: buyerEmail,
      phone: phone.trim(),
      addr: addr.trim(),
      items: orderItems,
      promoCode,
      deliver: `${fmtDateShort(date)} ${date.getFullYear()}`,
      slot,
      msg,
      notes,
      pay: PAY_OPTS.find((p) => p.key === pay)?.value,
      ...payment,
    });
  };

  return (
    <div className="container section">
      <Breadcrumbs items={[{ label: 'Home', to: '/' }, { label: 'Cart', to: '/cart' }, { label: 'Checkout' }]} />
      <h1 className="display-md" style={{ marginBottom: 24 }}>Checkout</h1>

      <form className="co-layout" onSubmit={handlePlaceOrder}>
        <div>
          <div className="co-step">
            <h3><span className="sn">1</span>Contact details</h3>
            <div className="form-grid two">
              <div className="field">
                <label>Full name</label>
                <input className="input" required value={name} onChange={(e) => setName(e.target.value)} />
              </div>
              <div className="field">
                <label>Phone</label>
                <input className="input" required value={phone} onChange={(e) => setPhone(e.target.value)} />
              </div>
              <div className="field span2">
                <label>Email</label>
                <input className="input" type="email" required value={email} onChange={(e) => setEmail(e.target.value)} />
              </div>
            </div>
          </div>

          <div className="co-step">
            <h3><span className="sn">2</span>Delivery address</h3>
            <div className="field">
              <label>Full address</label>
              <textarea className="textarea" rows={3} required value={addr} onChange={(e) => setAddr(e.target.value)} />
            </div>
          </div>

          <div className="co-step">
            <h3><span className="sn">3</span>Date &amp; slot</h3>
            <button type="button" className="field" style={{ border: '1.5px solid var(--c-border-strong)', borderRadius: 'var(--r-md)', padding: '11px 14px', flexDirection: 'row', alignItems: 'center', gap: 10, width: '100%', textAlign: 'left' }} onClick={() => setCalOpen(true)}>
              <Icon name="cal" className="icon icon-sm" />
              <span className="grow small">
                {date ? `${fmtDateShort(date)}${slot ? ' · ' + slot : ''}` : 'Choose a delivery date & slot'}
              </span>
              <Icon name="cright" className="icon icon-sm" />
            </button>
          </div>

          <div className="co-step">
            <h3><span className="sn">4</span>Cake message &amp; notes</h3>
            <div className="form-grid">
              <div className="field">
                <label>Message on cake (optional)</label>
                <input className="input" maxLength={30} value={msg} onChange={(e) => setMsg(e.target.value)} placeholder="e.g. Happy Birthday Aanya!" />
              </div>
              <div className="field">
                <label>Delivery notes (optional)</label>
                <textarea className="textarea" rows={2} value={notes} onChange={(e) => setNotes(e.target.value)} placeholder="Landmark, gate code, anything the rider should know" />
              </div>
            </div>
          </div>

          <div className="co-step">
            <h3><span className="sn">5</span>Payment</h3>
            <div className="stack gap-3">
              {PAY_OPTS.map((p) => (
                <label key={p.key} className={`pay-opt ${pay === p.key ? 'on' : ''}`}>
                  <span className="pico">
                    <Icon name={p.icon} className="icon icon-sm" />
                  </span>
                  <span className="grow">
                    <b>{p.label}</b>
                    <span>{p.sub}</span>
                  </span>
                  <span className="check radio">
                    <input type="radio" name="pay" checked={pay === p.key} onChange={() => setPay(p.key)} />
                  </span>
                </label>
              ))}
            </div>
            <p className="tiny muted" style={{ marginTop: 12 }}>We do not offer cash on delivery — all orders are prepaid online.</p>
          </div>
        </div>

        <aside className="summary">
          <h3 style={{ marginBottom: 14 }}>Order summary</h3>
          {items.map((i) => (
            <div className="sum-row" key={i.key}>
              <span>{i.name} × {i.qty}</span>
              <span>{money(i.unit * i.qty)}</span>
            </div>
          ))}
          <div className="sum-row">
            <span>Subtotal</span>
            <span>{money(subtotal)}</span>
          </div>
          {discount > 0 && (
            <div className="sum-row">
              <span>Discount {promo ? `(${promo.code})` : ''}</span>
              <span>-{money(discount)}</span>
            </div>
          )}
          <div className="sum-row">
            <span>Delivery</span>
            <span>{deliveryFee === 0 ? 'Free' : money(deliveryFee)}</span>
          </div>
          <div className="sum-row total">
            <span>Total</span>
            <span>{money(total)}</span>
          </div>
          {quoteError && !failure && (
            <p className="tiny" role="alert" style={{ marginBottom: 12, color: 'var(--c-error)' }}>
              {quoteError}
            </p>
          )}
          {failure ? (
            <div className="stack gap-3">
              <div className="card pad-4" role="alert" style={{ background: 'var(--c-error-soft)', borderColor: 'transparent' }}>
                <b className="small">Your payment went through, but we couldn't confirm the order.</b>
                <p className="tiny" style={{ marginTop: 6 }}>
                  {failure.message} Please don't pay again — tap Try again
                  {businessPhone ? (
                    <>
                      {' '}or call us on <a className="link-underline" href={telHref(businessPhone)}>{formatPhone(businessPhone)}</a>
                    </>
                  ) : null}{' '}
                  and quote payment ID <span className="dv-mono">{failure.paymentId}</span>.
                </p>
              </div>
              <button className="btn btn-primary btn-block" type="button" disabled={placing} onClick={() => submitOrder(failure.payload)}>
                {placing ? 'Confirming your order…' : 'Try again'}
              </button>
            </div>
          ) : (
            <button className="btn btn-primary btn-block" type="submit" disabled={placing}>
              <Icon name="lock" className="icon icon-sm" />
              {placing ? 'Opening secure payment…' : `Pay ${money(total)}`}
            </button>
          )}
          <p className="tiny muted text-center" style={{ marginTop: 10 }}>
            Payments secured by Razorpay
          </p>
        </aside>
      </form>

      <DeliveryCalendarModal
        open={calOpen}
        onClose={() => setCalOpen(false)}
        date={date}
        slot={slot}
        onPick={(d, s) => {
          setDate(d);
          setSlot(s);
          setCalOpen(false);
        }}
      />
    </div>
  );
}
