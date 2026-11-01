import { useEffect } from 'react';
import { useCartStore, quoteSignature, estimateTotals } from '../store/cartStore';
import { useContentStore } from '../store/contentStore';
import { deliveryRules } from '../utils/delivery';

const QUOTE_DEBOUNCE_MS = 350;

/**
 * Cart totals for display. Uses the server quote when it matches the current
 * cart (items + promo + email), otherwise the local estimate — so the numbers
 * are always on screen and only ever corrected, never blanked, by the server.
 * Pass `enabled: false` to stop fetching (e.g. while the cart drawer is closed).
 */
export function useCartQuote({ email = '', pincode = '', enabled = true } = {}) {
  const items = useCartStore((s) => s.items);
  const promo = useCartStore((s) => s.promo);
  const quote = useCartStore((s) => s.quote);
  const quoteSig = useCartStore((s) => s.quoteSig);
  const quoteError = useCartStore((s) => s.quoteError);
  const refreshQuote = useCartStore((s) => s.refreshQuote);
  const settings = useContentStore((s) => s.settings);

  const cleanEmail = /^\S+@\S+\.\S+$/.test((email || '').trim()) ? email.trim() : '';
  const cleanPincode = /^\d{6}$/.test((pincode || '').trim()) ? pincode.trim() : '';
  const sig = quoteSignature(items, promo?.code, cleanEmail, cleanPincode);
  const hasItems = items.length > 0;

  useEffect(() => {
    if (!enabled || !hasItems) return undefined;
    const t = setTimeout(() => refreshQuote(cleanEmail, cleanPincode), QUOTE_DEBOUNCE_MS);
    return () => clearTimeout(t);
  }, [enabled, hasItems, sig, cleanEmail, cleanPincode, refreshQuote]);

  const fresh = !!quote && quoteSig === sig;
  const totals = fresh
    ? { subtotal: quote.subtotal, discount: quote.discount, delivery: quote.delivery, total: quote.total }
    : estimateTotals(items, promo, settings);
  const { freeAbove } = deliveryRules(settings);

  return {
    ...totals,
    freeAbove,
    amountToFreeDelivery: Math.max(0, freeAbove - totals.subtotal),
    fresh,
    error: quoteError && quoteError.sig === sig ? quoteError.message : null,
    email: cleanEmail,
  };
}
