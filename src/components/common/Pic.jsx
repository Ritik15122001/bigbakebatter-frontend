import { useState } from 'react';
import { resolveImg } from '../../utils/img';

/**
 * Image with a warm gradient placeholder underneath (from the product's `ph`
 * colour pair) that fades out once the real photo loads — a simplified stand-in
 * for the source prototype's generated cake-illustration fallback.
 * Relative `/uploads/...` paths from the API are resolved against the API origin.
 */
export default function Pic({ src, alt = '', ph, className = '' }) {
  const url = resolveImg(src);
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
          alt={alt}
          loading="lazy"
          decoding="async"
          className={loaded ? 'ready' : ''}
          onLoad={() => setLoaded(true)}
          onError={() => setFailed(url)}
        />
      )}
    </span>
  );
}
