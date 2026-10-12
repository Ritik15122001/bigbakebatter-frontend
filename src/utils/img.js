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
