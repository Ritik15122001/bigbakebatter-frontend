import Breadcrumbs from '../../components/common/Breadcrumbs';
import RichText from '../../components/common/RichText';
import { useSection } from '../../hooks/useSection';
import { useDocumentTitle } from '../../hooks/useDocumentTitle';

/** An admin-editable policy page; `section` is its content key, e.g. "legal.refund". */
export default function Policy({ section }) {
  const c = useSection(section);
  useDocumentTitle(c.title);
  return (
    <div className="container section">
      <Breadcrumbs items={[{ label: 'Home', to: '/' }, { label: c.title }]} />
      <div className="legal">
        <h1 className="display-md" style={{ marginBottom: 6 }}>{c.title}</h1>
        {c.updated && <p className="tiny muted">{c.updated}</p>}
        <RichText text={c.body} />
      </div>
    </div>
  );
}
