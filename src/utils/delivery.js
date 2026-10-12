/** Delivery slot / same-day rules, driven by the business settings (with safe fallbacks). */

export const DEFAULT_SLOTS = ['10 AM – 12 PM', '12 PM – 2 PM', '2 PM – 4 PM', '4 PM – 6 PM', '6 PM – 8 PM'];
export const DEFAULT_CUTOFF_HOUR = 14;
export const DEFAULT_DELIVERY_FEE = 49;
export const DEFAULT_FREE_DELIVERY_ABOVE = 1500;

function num(value, fallback) {
  const n = Number(value);
  return value !== null && value !== '' && Number.isFinite(n) && n >= 0 ? n : fallback;
}

export function deliveryRules(settings) {
  return {
    fee: num(settings?.deliveryFee, DEFAULT_DELIVERY_FEE),
    freeAbove: num(settings?.freeDeliveryAbove, DEFAULT_FREE_DELIVERY_ABOVE),
  };
}

export function deliverySlots(settings) {
  const slots = Array.isArray(settings?.slots) ? settings.slots.filter((s) => typeof s === 'string' && s.trim()) : [];
  return slots.length ? slots : DEFAULT_SLOTS;
}

export function sameDayCutoffHour(settings) {
  const h = Number(settings?.sameDayCutoffHour);
  return Number.isInteger(h) && h >= 0 && h <= 23 ? h : DEFAULT_CUTOFF_HOUR;
}

/** "2 PM – 4 PM" → 14, "10:30 AM – 12 PM" → 10.5; null when it can't be parsed. */
export function slotStartHour(slot) {
  const m = /^\s*(\d{1,2})(?::(\d{2}))?\s*(AM|PM)/i.exec(slot || '');
  if (!m) return null;
  let h = Number(m[1]) % 12;
  if (m[3].toUpperCase() === 'PM') h += 12;
  return h + (m[2] ? Number(m[2]) / 60 : 0);
}

function startOfDay(d) {
  const x = new Date(d);
  x.setHours(0, 0, 0, 0);
  return x;
}

/** A slot can be booked if the day is in the future, or it is today, before the cut-off, and the slot hasn't started. */
export function isSlotAvailable(date, slot, settings, now = new Date()) {
  if (!date || !slot) return false;
  const day = startOfDay(date).getTime();
  const today = startOfDay(now).getTime();
  if (day < today) return false;
  if (day > today) return true;
  if (now.getHours() >= sameDayCutoffHour(settings)) return false;
  const start = slotStartHour(slot);
  if (start == null) return true;
  return start > now.getHours() + now.getMinutes() / 60;
}

export function isDateAvailable(date, settings, now = new Date()) {
  if (!date) return false;
  const day = startOfDay(date).getTime();
  const today = startOfDay(now).getTime();
  if (day < today) return false;
  if (day > today) return true;
  return deliverySlots(settings).some((s) => isSlotAvailable(date, s, settings, now));
}
