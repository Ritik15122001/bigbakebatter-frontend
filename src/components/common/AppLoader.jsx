import { useProductStore } from '../../store/productStore';

export default function AppLoader({ ready }) {
  const catalogError = useProductStore((s) => s.catalogError);
  const retry = useProductStore((s) => s.fetchCatalog);
  // If the menu couldn't load (API unreachable), stay up with a retry instead of revealing an empty site.
  const out = ready && !catalogError;

  return (
    <div className={`app-loader ${out ? 'out' : ''}`} aria-hidden={out} role={catalogError ? 'alert' : undefined}>
      <span className="brand-mark">
        <img src="/brand/logo-icon.png" alt="" />
      </span>
      {catalogError ? (
        <>
          <p>We couldn't load the menu right now. Please check your connection.</p>
          <button className="btn btn-primary btn-sm" type="button" onClick={() => retry()}>
            Try again
          </button>
        </>
      ) : (
        <>
          <span className="app-loader-ring" />
          <p>Baking up something fresh…</p>
        </>
      )}
    </div>
  );
}
