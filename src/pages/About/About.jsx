import Breadcrumbs from '../../components/common/Breadcrumbs';
import Icon from '../../components/common/Icon';
import Pic from '../../components/common/Pic';
import SectionHead from '../../components/common/SectionHead';
import ReviewCard from '../../components/product/ReviewCard';
import SmartLink from '../../components/common/SmartLink';
import RichText from '../../components/common/RichText';
import { useContentStore } from '../../store/contentStore';
import { useProductStore } from '../../store/productStore';
import { formatPhone } from '../../utils/format';
import { fill } from '../../utils/fill';
import { useSection } from '../../hooks/useSection';

export default function About() {
  const settings = useContentStore((s) => s.settings);
  const reviews = useContentStore((s) => s.reviews);
  const products = useProductStore((s) => s.products);
  const since = settings?.since || 2017;
  const phone = settings?.phones?.[0];
  const c = useSection('about.page');
  const contactCopy = useSection('contact.page');
  // Opening hours have one source: Settings, else the Contact page's hours text.
  const hours = settings?.hours || contactCopy.hours;
  const vars = {
    since,
    products: products.length || 30,
    address: settings?.addressFull || 'Bisrakh Jalalpur, Greater Noida West, UP 201306',
    hours,
  };

  return (
    <>
      <div className="page-head">
        <div className="container">
          <Breadcrumbs items={[{ label: 'Home', to: '/' }, { label: 'About' }]} />
          <div style={{ maxWidth: '62ch' }}>
            <span className="kicker kicker-script">{c.kicker}</span>
            <h1 className="display-lg" style={{ margin: '14px 0 12px' }}>{c.title}</h1>
            <p className="lede">{fill(c.intro, vars)}</p>
          </div>
        </div>
      </div>

      <section className="section">
        <div className="container">
          <div className="about-split">
            <div className="about-media">
              <Pic src={c.image} alt={c.imageAlt} ph={['#E5CDAE', '#9E7645', '#FBF4EA']} sizes="(max-width: 1023px) 100vw, 52vw"/>
            </div>
            <div className="stack gap-4">
              <span className="kicker kicker-script">{c.storyKicker}</span>
              <h2 className="display-md">{c.storyTitle}</h2>
              <RichText text={c.storyText} />
              <div className="row gap-3 wrap" style={{ marginTop: 8 }}>
                {c.badges.map((b, i) => (
                  <span className="badge neutral" key={i}>
                    <Icon name={b.icon} className="icon icon-sm" />
                    {b.label}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section-tight">
        <div className="container">
          <div className="stat-row">
            {c.stats.map((s, i) => (
              <div className="card pad-6" key={i}>
                <div className="st-n">{fill(s.value, vars)}</div>
                <p className="small muted" style={{ marginTop: 8 }}>{s.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <SectionHead kicker={c.valuesKicker} title={c.valuesTitle} />
          <div className="value-grid">
            {c.values.map((v, i) => (
              <div className="value" key={i}>
                <span className="vico">
                  <Icon name={v.icon} className="icon icon-md" />
                </span>
                <h3 style={{ fontSize: '1.15rem', marginBottom: 8 }}>{v.title}</h3>
                <p className="small muted">{v.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section-tight">
        <div className="container">
          <SectionHead kicker={c.reviewsKicker} title={c.reviewsTitle} />
          <div className="rev-grid">
            {reviews.map((r) => (
              <ReviewCard key={r.name} review={r} />
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="band">
            <div className="band-copy">
              <span className="kicker kicker-script" style={{ color: 'var(--c-accent)' }}>{c.visitKicker}</span>
              <h2>{c.visitTitle}</h2>
              <p>{fill(c.visitText, vars)}</p>
              <div className="band-list">
                {phone && (
                  <div>
                    <Icon name="phone" className="icon icon-sm" />
                    {formatPhone(phone)}
                  </div>
                )}
                {settings?.email && (
                  <div>
                    <Icon name="mail" className="icon icon-sm" />
                    {settings.email}
                  </div>
                )}
              </div>
              <div className="hero-cta">
                <SmartLink className="btn btn-primary" to={c.visitButtonLink}>
                  {c.visitButton}
                  <Icon name="aright" className="icon icon-sm" />
                </SmartLink>
              </div>
            </div>
            <div className="band-media">
              <Pic src={c.visitImage} alt={c.visitImageAlt} ph={['#E7DCCB', '#A08D72', '#FBF6F0']} />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
