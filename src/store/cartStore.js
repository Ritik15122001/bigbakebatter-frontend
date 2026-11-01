import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { weightsForProduct, isBox } from '../data/products';
import { quoteCart } from '../services/paymentService';
import { useContentStore } from './contentStore';
import { useUiStore } from './uiStore';
import { deliveryRules } from '../utils/delivery';
import { safeJSONStorage } from '../utils/storage';

const MAX_QTY = 50; // server-side cap per line

function lineKey(pid, weightIndex, eggless, msg) {
  return `${pid}|${weightIndex}|${eggless ? 1 : 0}|${msg || ''}`;
}

/** Cart lines in the shape the API expects — never prices; the server re-prices. */
export function toOrderItems(items) {
  return (items || []).map((i) => ({
    pid: String(i.pid),
    name: i.name || '',
    weight: i.isAddon ? '' : i.weight || '',
    qty: i.qty,
    isAddon: !!i.isAddon,
    eggless: !!i.eggless,
    msg: (i.msg || '').slice(0, 120),
  }));
}

/** Identifies what a quote was computed for (items, promo, email and pincode). */
export function quoteSignature(items, promoCode, email, pincode) {
  return JSON.stringify([toOrderItems(items), promoCode || '', (email || '').trim().toLowerCase(), pincode || '']);
}

/** Client-side estimate shown until the server quote arrives (and if it can't be fetched). */
export function estimateTotals(items, promo, settings) {
  const subtotal = (items || []).reduce((sum, i) => sum + i.unit * i.qty, 0);
  const discount = promo?.pct ? Math.round(subtotal * (promo.pct / 100)) : 0;
  const { fee, freeAbove } = deliveryRules(settings);
  const delivery = subtotal === 0 || subtotal >= freeAbove ? 0 : fee;
  return { subtotal, discount, delivery, total: Math.max(0, subtotal - discount) + delivery };
}

function isValidLine(i) {
  return (
    i && typeof i === 'object' && typeof i.key === 'string' && i.pid &&
    Number.isFinite(i.qty) && i.qty > 0 && Number.isFinite(i.unit) && typeof i.name === 'string'
  );
}

function sanitizeLines(arr) {
  if (!Array.isArray(arr)) return [];
  const seen = new Set();
  return arr.filter(isValidLine).filter((i) => !seen.has(i.key) && seen.add(i.key))
    .map((i) => ({ ...i, qty: Math.min(MAX_QTY, Math.floor(i.qty)) }));
}

let inflightSig = '';
let inflight = null;

export const useCartStore = create(
  persist(
    (set, get) => {
      /** Stores a server quote and syncs per-line unit prices with it. */
      const applyQuote = (quote, sig) => {
        const lines = Array.isArray(quote?.lines) ? quote.lines : [];
        set((state) => {
          let changed = false;
          const items = state.items.map((it, idx) => {
            const unit = Number(lines[idx]?.unit);
            if (Number.isFinite(unit) && unit !== it.unit) {
              changed = true;
              return { ...it, unit };
            }
            return it;
          });
          return { quote, quoteSig: sig, quoteError: null, ...(changed ? { items } : {}) };
        });
      };

      return {
        items: [],
        savedLater: [],
        promo: null, // { code, pct } — only ever set from a server-validated quote

        quote: null,
        quoteSig: '',
        quoteError: null, // { message, sig }

        addItem: (product, weightIndex = 0, qty = 1, opts = {}) => {
          const box = isBox(product);
          const weights = weightsForProduct(product);
          const wIdx = box ? 0 : Math.min(Math.max(0, weightIndex), weights.length - 1);
          const key = lineKey(product.id, wIdx, opts.eggless, opts.msg);
          set((state) => {
            const existing = state.items.find((i) => i.key === key);
            if (existing) {
              return {
                items: state.items.map((i) => (i.key === key ? { ...i, qty: Math.min(MAX_QTY, i.qty + qty) } : i)),
              };
            }
            return {
              items: [
                ...state.items,
                {
                  key,
                  pid: product.id,
                  name: product.name,
                  image: product.img?.[0] || '',
                  ph: product.ph,
                  weight: weights[wIdx].w,
                  unit: weights[wIdx].amount,
                  qty: Math.min(MAX_QTY, qty),
                  eggless: !!opts.eggless,
                  msg: opts.msg || '',
                  ...(box ? { box: true } : {}),
                },
              ],
            };
          });
          return get().items.find((i) => i.key === key);
        },

        updateQty: (key, delta) => {
          set((state) => {
            const items = state.items
              .map((i) => (i.key === key ? { ...i, qty: Math.min(MAX_QTY, i.qty + delta) } : i))
              .filter((i) => i.qty > 0);
            return { items };
          });
        },

        removeItem: (key) => set((state) => ({ items: state.items.filter((i) => i.key !== key) })),

        saveForLater: (key) => {
          set((state) => {
            const item = state.items.find((i) => i.key === key);
            if (!item) return state;
            return { items: state.items.filter((i) => i.key !== key), savedLater: [...state.savedLater, item] };
          });
        },
        moveToCart: (key) => {
          set((state) => {
            const item = state.savedLater.find((i) => i.key === key);
            if (!item) return state;
            const rest = state.savedLater.filter((i) => i.key !== key);
            if (state.items.some((i) => i.key === key)) {
              return {
                savedLater: rest,
                items: state.items.map((i) => (i.key === key ? { ...i, qty: Math.min(MAX_QTY, i.qty + item.qty) } : i)),
              };
            }
            return { savedLater: rest, items: [...state.items, item] };
          });
        },

        addAddon: (addon) => {
          const key = 'addon-' + addon.id;
          set((state) => {
            if (state.items.some((i) => i.key === key)) return state;
            return {
              items: [
                ...state.items,
                { key, pid: addon.id, name: addon.name, image: addon.img, ph: addon.ph, weight: '', unit: addon.price, qty: 1, isAddon: true },
              ],
            };
          });
        },

        /**
         * Validates a promo code against the server with the current cart.
         * Resolves to { ok: true, code, discount } or { ok: false, message }.
         */
        applyPromo: async (code, email = '', pincode = '') => {
          const normalized = (code || '').trim().toUpperCase();
          if (!normalized) return { ok: false, message: 'Enter a promo code.' };
          const { items } = get();
          if (!items.length) return { ok: false, message: 'Add something to your cart first.' };
          try {
            const quote = await quoteCart({ items: toOrderItems(items), promoCode: normalized, email, pincode });
            if (!quote?.promoCode) return { ok: false, message: 'This promo code is not valid' };
            const pct = quote.subtotal > 0 ? (quote.discount / quote.subtotal) * 100 : 0;
            set({ promo: { code: quote.promoCode, pct } });
            applyQuote(quote, quoteSignature(get().items, quote.promoCode, email, pincode));
            return { ok: true, code: quote.promoCode, discount: quote.discount };
          } catch (err) {
            return { ok: false, message: err.message || 'Could not apply this code. Please try again.' };
          }
        },
        clearPromo: () => set({ promo: null }),

        /** Store a quote fetched elsewhere (e.g. the one returned with the Razorpay order). */
        setQuote: (quote, email = '', pincode = '') => {
          if (!quote) return;
          applyQuote(quote, quoteSignature(get().items, get().promo?.code, email, pincode));
        },

        /**
         * Fetches a server quote for the current cart. De-duplicated: concurrent
         * callers with the same cart share one request. If the promo code is no
         * longer valid (e.g. the email belongs to a returning customer) it is
         * dropped with a toast and the cart is re-quoted without it.
         */
        refreshQuote: async (email = '', pincode = '') => {
          const { items, promo } = get();
          if (!items.length) {
            set({ quote: null, quoteSig: '', quoteError: null });
            return null;
          }
          const sig = quoteSignature(items, promo?.code, email, pincode);
          if (sig === get().quoteSig && get().quote) return get().quote;
          if (sig === inflightSig && inflight) return inflight;

          const isCurrent = (s) => quoteSignature(get().items, get().promo?.code, email, pincode) === s;
          inflightSig = sig;
          inflight = (async () => {
            try {
              const quote = await quoteCart({ items: toOrderItems(items), promoCode: promo?.code, email, pincode });
              if (isCurrent(sig)) applyQuote(quote, sig);
              return quote;
            } catch (err) {
              if (promo?.code && err.status === 400) {
                try {
                  const quote = await quoteCart({ items: toOrderItems(items), promoCode: '', email, pincode });
                  // The cart is fine without the code, so the code itself was rejected.
                  if (get().promo?.code === promo.code) {
                    set({ promo: null });
                    useUiStore.getState().pushToast({ title: `${promo.code} removed`, subtitle: err.message, kind: 'info' });
                  }
                  const sig2 = quoteSignature(items, '', email, pincode);
                  if (isCurrent(sig2)) applyQuote(quote, sig2);
                  return quote;
                } catch (err2) {
                  if (isCurrent(sig) && err2.status) set({ quoteError: { message: err2.message, sig } });
                  return null;
                }
              }
              // Network errors: keep showing the local estimate quietly.
              if (isCurrent(sig) && err.status) set({ quoteError: { message: err.message, sig } });
              return null;
            } finally {
              if (inflightSig === sig) {
                inflightSig = '';
                inflight = null;
              }
            }
          })();
          return inflight;
        },

        clearCart: () => set({ items: [], promo: null, quote: null, quoteSig: '', quoteError: null }),

        count: () => get().items.reduce((sum, i) => sum + i.qty, 0),
        subtotal: () => get().items.reduce((sum, i) => sum + i.unit * i.qty, 0),
        discount: () => estimateTotals(get().items, get().promo, useContentStore.getState().settings).discount,
        deliveryFee: () => estimateTotals(get().items, get().promo, useContentStore.getState().settings).delivery,
        total: () => estimateTotals(get().items, get().promo, useContentStore.getState().settings).total,
      };
    },
    {
      name: 'bbb_cart_v1',
      version: 1,
      storage: safeJSONStorage,
      partialize: (state) => ({ items: state.items, savedLater: state.savedLater, promo: state.promo }),
      merge: (persisted, current) => {
        const p = persisted && typeof persisted === 'object' ? persisted : {};
        const promo = p.promo && typeof p.promo.code === 'string' && p.promo.code
          ? { code: p.promo.code, pct: Number(p.promo.pct) || 0 }
          : null;
        return { ...current, items: sanitizeLines(p.items), savedLater: sanitizeLines(p.savedLater), promo };
      },
    }
  )
);
