import { API_BASE_URL } from '../services/api';

/** Origin that serves admin uploads: the API base URL without its trailing `/api`. */
export const API_ORIGIN = API_BASE_URL.replace(/\/+$/, '').replace(/\/api$/, '');

/**
 * Admin uploads are stored as relative `/uploads/...` paths; they live on the
 * API server, not on the storefront's origin. Absolute URLs pass through.
 */
export function resolveImg(src) {
  if (!src || typeof src !== 'string') return src;
  if (src.startsWith('/uploads/')) return API_ORIGIN + src;
  return src;
}

const UNSPLASH = /images\.unsplash\.com/;
const CANDIDATE_WIDTHS = [360, 640, 900, 1200, 1600];

/**
 * Responsive `srcset` for Unsplash URLs: same photo, same crop params and
 * quality, just narrower renditions (never wider than the original) so phone
 * screens don't download a desktop-sized file. Returns '' for anything that
 * isn't a width-negotiable URL (admin uploads etc. keep their single src).
 */
export function picSrcSet(src) {
  const url = String(src || '');
  if (!UNSPLASH.test(url)) return '';
  let base; let w; let rest;
  try {
    const u = new URL(url);
    if (!u.searchParams.has('w')) return '';
    base = u.origin + u.pathname;
    w = Number(u.searchParams.get('w'));
    u.searchParams.delete('w');
    rest = u.searchParams.toString();
  } catch {
    return '';
  }
  if (!Number.isFinite(w) || w <= 0) return '';
  return CANDIDATE_WIDTHS.filter((width) => width < w)
    .map((width) => `${base}?w=${width}${rest ? `&${rest}` : ''} ${width}w`)
    .concat(`${base}?w=${w}&${rest} ${w}w`)
    .join(', ');
}
