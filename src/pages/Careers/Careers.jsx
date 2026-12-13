import Breadcrumbs from '../../components/common/Breadcrumbs';
import { useContentStore } from '../../store/contentStore';
import { useSection } from '../../hooks/useSection';
import { useDocumentTitle } from '../../hooks/useDocumentTitle';

export default function Careers() {
  useDocumentTitle('Careers');
  const c = useSection('careers.page');
  const storeEmail = useContentStore((s) => s.settings?.email);
  const email = c.applyEmail || storeEmail;
  const mailto = (role) => `mailto:${email}?subject=${encodeURIComponent(role ? `Application: ${role}` : 'Job application')}`;

  return (
    <div className="container section">
      <Breadcrumbs items={[{ label: 'Home', to: '/' }, { label: 'Careers' }]} />
      <div className="legal">
        <span className="kicker kicker-script">{c.kicker}</span>
        <h1 className="display-md">{c.title}</h1>
        <p>{c.intro}</p>

        <h3>{c.openingsTitle}</h3>
        {c.openings.length === 0 ? (
          <p>{c.emptyText}</p>
        ) : (
          <div className="stack gap-4">
            {c.openings.map((o, i) => (
              <article className="job-card" key={i}>
                <h4>{o.title}</h4>
                {o.meta && <span className="tiny muted">{o.meta}</span>}
                {o.text && <p>{o.text}</p>}
                {email && <a className="btn btn-primary btn-sm" href={mailto(o.title)}>{c.applyLabel}</a>}
              </article>
            ))}
          </div>
        )}
        {c.openings.length === 0 && email && <a className="btn btn-primary" href={mailto()}>{c.applyLabel}</a>}
      </div>
    </div>
  );
}
