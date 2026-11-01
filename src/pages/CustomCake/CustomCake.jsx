import { useState } from 'react';
import Breadcrumbs from '../../components/common/Breadcrumbs';
import Icon from '../../components/common/Icon';
import Pic from '../../components/common/Pic';
import InstagramFeed from '../../components/sections/InstagramFeed';
import { useHeroSlider } from '../../hooks/useHeroSlider';
import { useUiStore } from '../../store/uiStore';
import { submitEnquiry } from '../../services/enquiryService';
import { useSection } from '../../hooks/useSection';
import { SITE_DEFAULTS } from '../../data/siteDefaults';
import { fill } from '../../utils/fill';

// The wizard always has these 7 steps (the logic below indexes them); only their wording is editable.
const DEFAULT_STEPS = SITE_DEFAULTS['custom.page'].steps;
const HERO_PH = ['#E8D5C0', '#C9A27E', '#F4E8DA'];

export default function CustomCake() {
  const pushToast = useUiStore((s) => s.pushToast);
  const c = useSection('custom.page');
  const steps = DEFAULT_STEPS.map((d, i) => ({ label: c.steps[i]?.label || d.label, question: c.steps[i]?.question ?? d.question }));
  const STEPS = steps.map((s) => s.label);
  const OCCASIONS = c.occasions.map((o) => o.label);
  const BUDGETS = c.budgets.map((o) => o.label);
  const GUEST_RANGES = c.guestRanges.map((o) => o.label);
  const heroImages = c.heroImages.filter((img) => img.image);
  const { index: heroIdx, goTo: goToHero, setPaused: setHeroPaused, swipe: heroSwipe } = useHeroSlider(heroImages.length, 3500);
  const [step, setStep] = useState(0);
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({
    occasion: '',
    date: '',
    guests: '',
    budget: '',
    brief: '',
    files: [],
    name: '',
    email: '',
    phone: '',
  });

  const set = (patch) => setForm((f) => ({ ...f, ...patch }));

  const canNext = () => {
    switch (step) {
      case 0: return !!form.occasion;
      case 1: return !!form.date;
      case 2: return !!form.guests;
      case 3: return !!form.budget;
      case 4: return form.brief.trim().length > 0;
      default: return true;
    }
  };

  const next = () => setStep((s) => Math.min(STEPS.length - 1, s + 1));
  const back = () => setStep((s) => Math.max(0, s - 1));

  const addFiles = (e) => {
    const names = Array.from(e.target.files || []).map((f) => f.name);
    set({ files: [...form.files, ...names] });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.name.trim() || !form.email.includes('@') || form.phone.trim().length < 8) {
      pushToast({ title: 'Fill in your contact details', kind: 'err' });
      return;
    }
    try {
      await submitEnquiry({
        name: form.name,
        email: form.email,
        phone: form.phone,
        occasion: form.occasion,
        date: form.date,
        guests: form.guests,
        budget: form.budget,
        note: form.brief,
        files: form.files.length,
      });
      setSubmitted(true);
      pushToast({ title: 'Enquiry sent!', subtitle: "We'll reply with a design and quote within 24 hours.", kind: 'ok' });
    } catch (err) {
      pushToast({ title: 'Could not send enquiry', subtitle: err.message, kind: 'err' });
    }
  };

  if (submitted) {
    return (
      <div className="container section text-center">
        <div className="tick">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round">
            <path d="M20 6 9 17l-5-5" />
          </svg>
        </div>
        <h1 className="display-md">{fill(c.thanksTitle, { name: form.name.split(' ')[0] })}</h1>
        <p className="lede" style={{ maxWidth: 480, margin: '0 auto' }}>
          {c.thanksText}
        </p>
        <div style={{ textAlign: 'left' }}><InstagramFeed /></div>
      </div>
    );
  }

  const progressPct = ((step + 1) / STEPS.length) * 100;

  return (
    <div className="container section">
      <Breadcrumbs items={[{ label: 'Home', to: '/' }, { label: 'Custom cake' }]} />
      <div className="cc-head">
        <div>
          {c.eyebrow && <span className="kicker">{c.eyebrow}</span>}
          <h1 className="display-md" style={{ margin: c.eyebrow ? '8px 0 6px' : '0 0 6px' }}>{c.title}</h1>
          <p className="lede" style={{ margin: 0 }}>{c.intro}</p>
        </div>
        {c.process.length > 0 && (
          <ol className="cc-process" aria-label="How it works">
            {c.process.map((p, i) => (
              <li key={i}>
                <span className="n">{String(i + 1).padStart(2, '0')}</span>
                {p.text}
              </li>
            ))}
          </ol>
        )}
      </div>
      <div className="cc-split">
      <div>

      <div className="wiz-steps">
        {STEPS.map((s, i) => (
          <button
            key={i}
            type="button"
            className={`wiz-pill ${i === step ? 'on' : ''} ${i < step ? 'done' : ''}`}
            onClick={() => i < step && setStep(i)}
          >
            <span className="n">{i < step ? <Icon name="check" className="icon icon-sm" /> : i + 1}</span>
            {s}
          </button>
        ))}
      </div>
      <div className="wiz-progress">
        <i style={{ width: `${progressPct}%` }} />
      </div>

      <form onSubmit={handleSubmit}>
        <div className="wiz-panel">
          {step === 0 && (
            <div className="field">
              <label>{steps[0].question}</label>
              <div className="opt-row">
                {OCCASIONS.map((o) => (
                  <button key={o} type="button" className={`opt ${form.occasion === o ? 'on' : ''}`} onClick={() => set({ occasion: o })}>
                    {o}
                  </button>
                ))}
              </div>
            </div>
          )}

          {step === 1 && (
            <div className="field">
              <label>{steps[1].question}</label>
              <input className="input" type="date" value={form.date} onChange={(e) => set({ date: e.target.value })} />
            </div>
          )}

          {step === 2 && (
            <div className="field">
              <label>{steps[2].question}</label>
              <div className="opt-row">
                {GUEST_RANGES.map((g) => (
                  <button key={g} type="button" className={`opt ${form.guests === g ? 'on' : ''}`} onClick={() => set({ guests: g })}>
                    {g}
                  </button>
                ))}
              </div>
            </div>
          )}

          {step === 3 && (
            <div className="field">
              <label>{steps[3].question}</label>
              <div className="opt-row">
                {BUDGETS.map((b) => (
                  <button key={b} type="button" className={`opt ${form.budget === b ? 'on' : ''}`} onClick={() => set({ budget: b })}>
                    {b}
                  </button>
                ))}
              </div>
            </div>
          )}

          {step === 4 && (
            <div className="field">
              <label>{steps[4].question}</label>
              <textarea
                className="textarea"
                rows={5}
                placeholder={c.briefPlaceholder}
                value={form.brief}
                onChange={(e) => set({ brief: e.target.value })}
              />
            </div>
          )}

          {step === 5 && (
            <div className="field">
              <label>{steps[5].question}</label>
              <label className="dropzone" style={{ display: 'block' }}>
                <Icon name="camera" className="icon icon-lg" />
                <p style={{ marginTop: 10 }}>{c.uploadText}</p>
                <input type="file" accept="image/*" multiple className="sr-only" onChange={addFiles} />
              </label>
              {form.files.length > 0 && (
                <div className="upload-grid">
                  {form.files.map((f, i) => (
                    <div className="upload-item" key={i} style={{ display: 'grid', placeItems: 'center', background: 'var(--c-bg-warm)' }}>
                      <span className="tiny muted" style={{ padding: 6, textAlign: 'center' }}>{f}</span>
                      <button
                        type="button"
                        className="rm"
                        onClick={() => set({ files: form.files.filter((_, fi) => fi !== i) })}
                      >
                        <Icon name="x" className="icon icon-sm" />
                      </button>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}

          {step === 6 && (
            <>
              <dl className="review-list" style={{ marginBottom: 20 }}>
                <dt>Occasion</dt>
                <dd>{form.occasion}</dd>
                <dt>Delivery date</dt>
                <dd>{form.date}</dd>
                <dt>Guests</dt>
                <dd>{form.guests}</dd>
                <dt>Budget</dt>
                <dd>{form.budget}</dd>
                <dt>Requirements</dt>
                <dd>{form.brief}</dd>
                <dt>Reference photos</dt>
                <dd>{form.files.length ? form.files.join(', ') : 'None'}</dd>
              </dl>
              <div className="form-grid two">
                <div className="field">
                  <label>Your name</label>
                  <input className="input" required value={form.name} onChange={(e) => set({ name: e.target.value })} />
                </div>
                <div className="field">
                  <label>Phone</label>
                  <input className="input" required value={form.phone} onChange={(e) => set({ phone: e.target.value })} />
                </div>
                <div className="field span2">
                  <label>Email</label>
                  <input className="input" type="email" required value={form.email} onChange={(e) => set({ email: e.target.value })} />
                </div>
              </div>
            </>
          )}
        </div>

        <div className="row gap-3" style={{ marginTop: 28 }}>
          {step > 0 && (
            <button type="button" className="btn btn-outline" onClick={back}>
              Back
            </button>
          )}
          {step < STEPS.length - 1 ? (
            <button type="button" className="btn btn-primary" disabled={!canNext()} onClick={next}>
              Continue
              <Icon name="aright" className="icon icon-sm" />
            </button>
          ) : (
            <button type="submit" className="btn btn-primary">
              Send enquiry
            </button>
          )}
        </div>
      </form>
      </div>

      {heroImages.length > 0 && (
        <div className="auth-side" onMouseEnter={() => setHeroPaused(true)} onMouseLeave={() => setHeroPaused(false)} {...heroSwipe}>
          {heroImages.map((img, i) => (
            <div key={i} className={`auth-side-slide ${i === heroIdx ? 'on' : ''}`}>
              <Pic src={img.image} alt={img.alt} ph={HERO_PH} />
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
              {c.kicker && <span className="kicker kicker-script" style={{ color: 'var(--c-accent)' }}>{c.kicker}</span>}
              {c.slideTitle && <h2 className="display-md" style={{ color: '#fff', margin: '10px 0 8px' }}>{c.slideTitle}</h2>}
              {c.slideText && <p style={{ color: 'rgba(255, 255, 255, 0.8)', maxWidth: '40ch' }}>{c.slideText}</p>}
              {c.perks.length > 0 && (
                <div className="perks">
                  {c.perks.map((p, i) => (
                    <span key={i}>
                      <Icon name={p.icon} className="icon icon-sm" />
                      {p.text}
                    </span>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      )}
      </div>

      <InstagramFeed />
    </div>
  );
}
