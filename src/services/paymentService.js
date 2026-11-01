import { api } from './api';
import { ENDPOINTS } from './endpoints';

/**
 * Prices the cart on the server (items, promo, delivery) without charging.
 * items: [{ pid, name, weight, qty, isAddon, eggless, msg }] — never prices.
 * Resolves to { lines, subtotal, discount, delivery, promoCode, total }.
 */
export async function quoteCart({ items, promoCode = '', email = '', pincode = '' }) {
  return api.post(ENDPOINTS.quote, { items, promoCode: promoCode || '', email: email || '', pincode: pincode || '' });
}

/**
 * Creates a Razorpay order server-side for the cart; the server computes the
 * amount. Resolves to { orderId, amount (paise), currency, keyId, quote }.
 */
export async function createRazorpayOrder({ items, promoCode = '', email = '', pincode = '' }) {
  return api.post(ENDPOINTS.razorpayOrder, { items, promoCode: promoCode || '', email: email || '', pincode: pincode || '' });
}

/**
 * Loads the Razorpay checkout script on demand (checkout page only) instead of
 * on every page like a <script defer> in index.html would. The promise is
 * cached so repeated payments reuse one load.
 */
let razorpayPromise = null;

function loadRazorpay() {
  if (typeof window === 'undefined') return Promise.reject(new Error('No window'));
  if (window.Razorpay) return Promise.resolve();
  if (razorpayPromise) return razorpayPromise;
  razorpayPromise = new Promise((resolve, reject) => {
    const s = document.createElement('script');
    s.src = 'https://checkout.razorpay.com/v1/checkout.js';
    s.async = true;
    s.onload = () => resolve();
    s.onerror = () => {
      razorpayPromise = null; // allow a retry on the next attempt
      reject(new Error('Payment gateway failed to load. Check your connection and try again.'));
    };
    document.head.appendChild(s);
  });
  return razorpayPromise;
}

/**
 * Opens the Razorpay checkout modal and resolves with the payment response
 * once the customer completes payment, or rejects if they cancel/it fails.
 */
export async function openRazorpayCheckout({ orderId, amount, currency, keyId, name, email, phone }) {
  await loadRazorpay();
  return new Promise((resolve, reject) => {
    if (!window.Razorpay) {
      reject(new Error('Payment gateway failed to load. Please refresh and try again.'));
      return;
    }
    const rzp = new window.Razorpay({
      key: keyId,
      order_id: orderId,
      amount,
      currency,
      name: 'BigBakeBatter',
      description: 'Cake order payment',
      prefill: { name, email, contact: phone },
      theme: { color: '#ff3d19' },
      handler: (response) => {
        resolve({
          razorpayOrderId: response.razorpay_order_id,
          razorpayPaymentId: response.razorpay_payment_id,
          razorpaySignature: response.razorpay_signature,
        });
      },
      modal: {
        ondismiss: () => reject(new Error('Payment cancelled')),
      },
    });
    rzp.on('payment.failed', (response) => {
      reject(new Error(response.error?.description || 'Payment failed'));
    });
    rzp.open();
  });
}
