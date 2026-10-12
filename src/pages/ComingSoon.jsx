import { Link } from 'react-router-dom';
import { useSection } from '../hooks/useSection';

/** Friendly "page not found" for unknown routes; copy is editable (`notFound.page`). */
export default function ComingSoon({ title }) {
  const c = useSection('notFound.page');
  return (
    <div className="container section">
      <div className="empty">
        <h3 className="display-sm">{title || c.title}</h3>
        <p>{c.text}</p>
        <div className="row gap-3 wrap" style={{ justifyContent: 'center' }}>
          <Link className="btn btn-primary" to="/">
            {c.homeLabel}
          </Link>
          <Link className="btn btn-outline" to="/shop">
            {c.shopLabel}
          </Link>
        </div>
      </div>
    </div>
  );
}
