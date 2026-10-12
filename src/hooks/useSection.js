import { useMemo } from 'react';
import { useContentStore } from '../store/contentStore';
import { SITE_DEFAULTS } from '../data/siteDefaults';

/**
 * Merge saved section data over the local defaults field by field, ignoring
 * values of the wrong shape (e.g. a list saved as a string) so a bad edit or an
 * old API can never crash a page or leave it empty.
 */
function mergeSection(defaults, saved) {
  if (!saved || typeof saved !== 'object') return defaults;
  const out = { ...defaults };
  for (const [name, def] of Object.entries(defaults)) {
    const v = saved[name];
    if (v === undefined || v === null) continue;
    if (Array.isArray(def)) {
      if (Array.isArray(v)) out[name] = v.filter((item) => item && typeof item === 'object');
    } else if (typeof def === 'number') {
      const n = Number(v);
      if (v !== '' && Number.isFinite(n)) out[name] = n;
    } else if (typeof v === 'string') {
      out[name] = v;
    }
  }
  return out;
}

/** Editable copy for one site section (e.g. 'home.trust'), with defaults as fallback. */
export function useSection(key) {
  const saved = useContentStore((s) => s.site?.[key]);
  return useMemo(() => mergeSection(SITE_DEFAULTS[key] || {}, saved), [key, saved]);
}
