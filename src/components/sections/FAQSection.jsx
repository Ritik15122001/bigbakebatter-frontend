import Reveal from '../common/Reveal';
import FAQAccordion from './FAQAccordion';
import SmartLink from '../common/SmartLink';
import { useContentStore } from '../../store/contentStore';
import { formatPhone, telHref } from '../../utils/format';
import { useSection } from '../../hooks/useSection';

export default function FAQSection() {
  const faqs = useContentStore((s) => s.faqs);
  const phone = useContentStore((s) => s.settings?.phones?.[0]);
  const c = useSection('home.faq');

  if (!faqs.length) return null;

  return (
    <section className="section">
      <div className="container">
        <div className="faq-wrap">
          <Reveal>
            {c.kicker && <span className="kicker kicker-script">{c.kicker}</span>}
            <h2 className="display-md" style={{ margin: '12px 0 14px' }}>
              {c.title}
            </h2>
            <p className="lede">
              {c.intro}{' '}
              {phone && (
                <>
                  {c.callPrefix}{' '}
                  <a className="mn-underline" href={telHref(phone)}>
                    {formatPhone(phone)}
                  </a>{' '}
                </>
              )}
              {c.outro}
            </p>
            <SmartLink className="btn btn-outline" style={{ marginTop: 20 }} to={c.buttonLink}>
              {c.buttonLabel}
            </SmartLink>
          </Reveal>
          <Reveal>
            <FAQAccordion items={faqs} initialOpen={0} />
          </Reveal>
        </div>
      </div>
    </section>
  );
}
