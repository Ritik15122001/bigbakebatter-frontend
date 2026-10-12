/** Replace `{name}` placeholders in admin-edited copy, e.g. fill('since {since}', { since: 2017 }). */
export function fill(text, vars = {}) {
  return String(text ?? '').replace(/\{(\w+)\}/g, (m, k) => (vars[k] !== undefined && vars[k] !== null ? String(vars[k]) : m));
}

/** True for links that leave the SPA (full URLs, mailto:, tel:). */
export function isExternalHref(to) {
  return /^(https?:)?\/\//i.test(to || '') || /^(mailto|tel):/i.test(to || '');
}
