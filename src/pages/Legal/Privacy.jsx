import Breadcrumbs from '../../components/common/Breadcrumbs';
import RichText from '../../components/common/RichText';
import { useSection } from '../../hooks/useSection';

export default function Privacy() {
  const c = useSection('legal.privacy');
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
