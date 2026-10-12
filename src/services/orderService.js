import { api } from './api';
import { ENDPOINTS } from './endpoints';
import { withId, withIds } from './normalize';
import { DEFAULT_SLOTS } from '../utils/delivery';

/** Fallback slot list; the live list comes from settings.slots (see utils/delivery.js). */
export const SLOTS = DEFAULT_SLOTS;

/**
 * payload: { customer, email, phone, addr, slot, deliver, msg, notes, pay, items, promoCode,
 * razorpayOrderId, razorpayPaymentId, razorpaySignature } — no amounts; the server re-prices.
 * Safe to retry with the same payload: the server is idempotent per payment id.
 */
export async function createOrder(payload) {
  return withId(await api.post(ENDPOINTS.orders, payload));
}

export async function getMyOrders() {
  return withIds(await api.get(ENDPOINTS.myOrders));
}

export async function getMyOrder(code) {
  try {
    return withId(await api.get(ENDPOINTS.myOrderByCode(code)));
  } catch {
    return null;
  }
}

export async function getMyTransactions() {
  return withIds(await api.get(ENDPOINTS.myTransactions));
}

export async function trackOrder(code) {
  try {
    return withId(await api.get(ENDPOINTS.orderByCode(code)));
  } catch {
    return null;
  }
}
