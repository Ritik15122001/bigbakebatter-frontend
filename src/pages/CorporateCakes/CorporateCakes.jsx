import { useMemo, useState } from 'react';
import Breadcrumbs from '../../components/common/Breadcrumbs';
import Icon from '../../components/common/Icon';
import Pic from '../../components/common/Pic';
import ProductCarousel from '../../components/product/ProductCarousel';
import InstagramFeed from '../../components/sections/InstagramFeed';
import CorporateClients from '../../components/sections/CorporateClients';
import { useProductStore } from '../../store/productStore';
import { useUiStore } from '../../store/uiStore';
import { useHeroSlider } from '../../hooks/useHeroSlider';
import { submitEnquiry } from '../../services/enquiryService';
import { useSection } from '../../hooks/useSection';
import { fill } from '../../utils/fill';

const HERO_PH = ['#5A3B27', '#2F1B10', '#7A5334'];

export default function CorporateCakes() {
  const products = useProductStore((s) => s.products);
  const pushToast = useUiStore((s) => s.pushToast);
  const corporateProducts = useMemo(() => products.filter((p) => p.corporate), [products]);
  const c = useSection('corporate.page');
  const heroImages = c.heroImages.filter((img) => img.image);
  const { index: heroIdx, goTo: goToHero, setPaused: setHeroPaused, swipe: heroSwipe } = useHeroSlider(heroImages.length, 3500);

  const [form, setForm] = useState({ company: '', name: '', email: '', phone: '', quantity: '', date: '', budget: '', message: '' });
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const set = (patch) => setForm((f) => ({ ...f, ...patch }));

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.company.trim() || !form.name.trim() || !form.email.includes('@') || form.phone.trim().length < 8) {
      pushToast({ title: 'Fill in your company and contact details', kind: 'err' });
      return;
    }
    setSubmitting(true);
    try {
      await submitEnquiry({
        name: form.name,
        email: form.email,
        phone: form.phone,
        occasion: 'Corporate',
        date: form.date,
        guests: form.quantity,
        budget: form.budget,
        note: `Company: ${form.company}. ${form.message}`.trim(),
        files: 0,
      });
      setSubmitted(true);
      pushToast({ title: 'Enquiry sent!', subtitle: "Our corporate gifting team will reach out within one business day.", kind: 'ok' });
    } catch (err) {
      pushToast({ title: 'Could not send enquiry', subtitle: err.message, kind: 'err' });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="container section">
      <Breadcrumbs items={[{ label: 'Home', to: '/' }, { label: 'Corporate cakes' }]} />

      <div className="auth-wrap" style={{ marginBottom: 'var(--s-9)' }}>
        <div className="auth-side auth-side-mobile" onMouseEnter={() => setHeroPaused(true)} onMouseLeave={() => setHeroPaused(false)} {...heroSwipe}>
          {heroImages.map((img, i) => (
            <div key={i} className={`auth-side-slide ${i === heroIdx ? 'on' : ''}`}>
              <Pic src={img.image} alt={img.alt} ph={HERO_PH} sizes="100vw"/>
            </div>
          ))}
          {heroImages.length > 1 && (
            <div className="auth-side-dots" role="tablist" aria-label="Slides">
              {heroImages.map((img, i) => (
                <button
                  key={i}
                  className={i === heroIdx ? 'on' : ''}
                  role="tab"
                  aria-label={`Slide ${i + 1}`}
                  aria-selected={i === heroIdx}
                  onClick={() => goToHero(i)}
                />
              ))}
            </div>
          )}
          <div className="ov">
            <div>
              <span className="kicker kicker-script" style={{ color: 'var(--c-accent)' }}>{c.kicker}</span>
              <h1 className="display-md" style={{ color: '#fff', margin: '10px 0 8px' }}>{c.title}</h1>
              <p style={{ color: 'rgba(255, 255, 255, 0.8)', maxWidth: '40ch' }}>{c.text}</p>
              <div className="perks">
                {c.perks.map((p, i) => (
                  <span key={i}>
                    <Icon name={p.icon} className="icon icon-sm" />
                    {p.text}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>

        <div className="auth-card">
          {submitted ? (
            <div className="text-center" style={{ padding: '24px 0' }}>
              <div className="tick">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M20 6 9 17l-5-5" />
                </svg>
              </div>
              <h2 className="display-sm">{fill(c.thanksTitle, { name: form.name.split(' ')[0] })}</h2>
              <p className="lede">{c.thanksText}</p>
            </div>
          ) : (
            <>
              <div className="auth-head">
                <h1>{c.formTitle}</h1>
                <p className="muted">{c.formText}</p>
              </div>
              <form onSubmit={handleSubmit} className="stack gap-4">
                <div className="form-grid two">
                  <div className="field">
                    <label>Company name</label>
                    <input className="input" value={form.company} onChange={(e) => set({ company: e.target.value })} placeholder="e.g. Wishgeek Techserve Pvt. Ltd." />
                  </div>
                  <div className="field">
                    <label>Contact person</label>
                    <input className="input" value={form.name} onChange={(e) => set({ name: e.target.value })} placeholder="Your full name" />
                  </div>
                  <div className="field">
                    <label>Work email</label>
                    <input className="input" type="email" value={form.email} onChange={(e) => set({ email: e.target.value })} placeholder="you@company.com" />
                  </div>
                  <div className="field">
                    <label>Phone</label>
                    <input className="input" value={form.phone} onChange={(e) => set({ phone: e.target.value })} placeholder="10-digit mobile number" />
                  </div>
                  <div className="field">
                    <label>Approx. quantity</label>
                    <input className="input" value={form.quantity} onChange={(e) => set({ quantity: e.target.value })} placeholder="e.g. 40 boxes" />
                  </div>
                  <div className="field">
                    <label>Needed by</label>
                    <input className="input" type="date" value={form.date} onChange={(e) => set({ date: e.target.value })} />
                  </div>
                  <div className="field span2">
                    <label>Budget range</label>
                    <div className="opt-row">
                      {c.budgets.map(({ label: b }, i) => (
                        <button type="button" key={i} className={`opt ${form.budget === b ? 'on' : ''}`} onClick={() => set({ budget: b })}>
                          {b}
                        </button>
                      ))}
                    </div>
                  </div>
                  <div className="field span2">
                    <label>Tell us more <span className="muted" style={{ fontWeight: 400 }}>(optional)</span></label>
                    <textarea
                      className="textarea"
                      rows={3}
                      placeholder="Branding needs, delivery address, dietary requirements…"
                      value={form.message}
                      onChange={(e) => set({ message: e.target.value })}
                    />
                  </div>
                </div>
                <button className="btn btn-primary btn-block btn-lg" type="submit" disabled={submitting}>
                  {submitting ? 'Sending…' : c.submitLabel}
                  <Icon name="aright" className="icon icon-sm" />
                </button>
                <p className="tiny muted text-center">{c.formNote}</p>
              </form>
            </>
          )}
        </div>
      </div>

      <div style={{ marginTop: 'calc(var(--s-9) * -0.5)', marginBottom: 'var(--s-9)' }}>
        <CorporateClients bare />
      </div>

      <InstagramFeed style={{ marginTop: 0, marginBottom: 'var(--s-9)' }} />

      <div className="section-tight" style={{ paddingTop: 0 }}>
        <div className="steps corp-features">
          {c.features.map((f, i) => (
            <div className="step" key={i}>
              <span className="corp-feat-ico">
                <Icon name={f.icon} className="icon icon-md" />
              </span>
              <h3>{f.title}</h3>
              <p>{f.text}</p>
            </div>
          ))}
        </div>
      </div>

      {corporateProducts.length > 0 && (
        <div className="section-tight" style={{ paddingTop: 0 }}>
          <ProductCarousel products={corporateProducts} kicker={c.productsKicker} title={c.productsTitle} sub={c.productsText} />
        </div>
      )}
    </div>
  );
}
