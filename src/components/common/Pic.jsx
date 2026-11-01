import { useState } from 'react';
import { picSrcSet, resolveImg } from '../../utils/img';

/**
 * Image with a warm gradient placeholder underneath (from the product's `ph`
 * colour pair) that fades out once the real photo loads — a simplified stand-in
 * for the source prototype's generated cake-illustration fallback.
 * Relative `/uploads/...` paths from the API are resolved against the API origin.
 * `priority` (hero / top-of-page images) loads eagerly with high fetch priority;
 * everything else defers with loading="lazy".
 */
export default function Pic({ src, alt = '', ph, className = '', priority = false, sizes }) {
  const url = resolveImg(src);
  const srcSet = picSrcSet(src);
  const [loaded, setLoaded] = useState(false);
  const [failed, setFailed] = useState(null); // the url that failed to load
  const errored = failed === url;
  const style = ph ? { '--ph1': ph[0], '--ph2': ph[1] } : undefined;

  return (
    <span className={`pic ${className}`} style={style}>
      <span className="imgph" aria-hidden="true" />
      {url && !errored && (
        <img
          src={url}
          srcSet={srcSet || undefined}
          sizes={srcSet && sizes ? sizes : undefined}
          alt={alt}
          loading={priority ? 'eager' : 'lazy'}
          decoding="async"
          fetchPriority={priority ? 'high' : undefined}
          className={loaded ? 'ready' : ''}
          onLoad={() => setLoaded(true)}
          onError={() => setFailed(url)}
        />
      )}
    </span>
  );
}
