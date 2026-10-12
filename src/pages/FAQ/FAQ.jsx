import Breadcrumbs from '../../components/common/Breadcrumbs';
import SmartLink from '../../components/common/SmartLink';
import { useSection } from '../../hooks/useSection';
import FAQAccordion from '../../components/sections/FAQAccordion';
import { useContentStore } from '../../store/contentStore';

export default function FAQ() {
  const faqs = useContentStore((s) => s.faqs);
  const c = useSection('faq.page');
  return (
    <div className="container section">
      <Breadcrumbs items={[{ label: 'Home', to: '/' }, { label: 'FAQ' }]} />
      <h1 className="display-md" style={{ marginBottom: 6 }}>{c.title}</h1>
      <p className="lede" style={{ marginBottom: 32 }}>{c.intro}</p>

      <div style={{ maxWidth: 760 }}>
        <FAQAccordion items={faqs} initialOpen={-1} />
      </div>

      <div className="card pad-6 text-center" style={{ maxWidth: 560, margin: '48px auto 0' }}>
        <h3 style={{ marginBottom: 8 }}>{c.ctaTitle}</h3>
        <p className="muted" style={{ marginBottom: 18 }}>{c.ctaText}</p>
        <SmartLink className="btn btn-primary" to={c.ctaLink}>
          {c.ctaButton}
        </SmartLink>
      </div>
    </div>
  );
}
