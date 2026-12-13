import { Link } from 'react-router-dom';
import Icon from '../common/Icon';
import PureVegMark from '../common/PureVegMark';
import SmartLink from '../common/SmartLink';
import { useProductStore } from '../../store/productStore';
import { useContentStore } from '../../store/contentStore';
import { formatPhone, telHref } from '../../utils/format';
import { fill } from '../../utils/fill';
import { useSection } from '../../hooks/useSection';

/** Always shows the current year: fills {year}, and updates a year typed after © ("© 2026", "© 2017–2026"). */
const copyrightLine = (text) => {
  const year = new Date().getFullYear();
  return fill(text, { year })
    .replace(/(©\s*(?:19|20)\d{2}\s*[–-]\s*)(?:19|20)\d{2}/, `$1${year}`) // "© 2017–2026" → end year
    .replace(/(©\s*)(?:19|20)\d{2}(?!\s*[–-])/, `$1${year}`); // "© 2026" → this year
};

export default function Footer() {
  const categories = useProductStore((s) => s.categories);
  const settings = useContentStore((s) => s.settings);
  const phone = settings?.phones?.[0];
  const c = useSection('layout.footer');

  return (
    <footer className="site-footer">
      <div className="container">
        <div className="foot-top">
          <div className="foot-brand">
            <Link className="brand" to="/">
              <span className="brand-mark-wrap">
                <span className="brand-mark">
                  <img src="/brand/logo-icon.png" alt="" />
                </span>
                <PureVegMark size={11} tone="#4ADE80" className="brand-veg-badge" />
              </span>
              <span>
                <span className="brand-name">
                  BIG<span>BAKE</span>BATTER
                </span>
                <span className="row gap-1 center" style={{ marginTop: 1 }}>
                  <span className="brand-tag" style={{ marginTop: 0 }}>Homemade Cake</span>
                </span>
              </span>
            </Link>
            <p>{fill(c.blurb, { since: settings?.since || 2017 })}</p>
            <div className="stack gap-2" style={{ marginTop: 14 }}>
              {phone && (
                <a className="row gap-2 center small" style={{ whiteSpace: 'nowrap' }} href={telHref(phone)}>
                  <Icon name="phone" className="icon icon-sm" />
                  {formatPhone(phone)}
                </a>
              )}
              <span className="row gap-2 small" style={{ alignItems: 'flex-start' }}>
                <Icon name="home" className="icon icon-sm" style={{ marginTop: 2 }} />
                <span>{c.address}</span>
              </span>
            </div>
            <div className="socials" style={{ marginTop: 20 }}>
              <a href={settings?.social?.instagram || '#'} target="_blank" rel="noopener noreferrer" aria-label="Instagram">
                <Icon name="insta" className="icon icon-sm" />
              </a>
              <a href={settings?.social?.facebook || '#'} target="_blank" rel="noopener noreferrer" aria-label="Facebook">
                <Icon name="fb" className="icon icon-sm" />
              </a>
              <a href={settings?.social?.twitter || '#'} target="_blank" rel="noopener noreferrer" aria-label="X">
                <Icon name="tw" className="icon icon-sm" />
              </a>
            </div>
          </div>
          <div>
            <h4>{c.shopHeading}</h4>
            {categories.filter((c) => c.active).slice(0, 5).map((c) => (
              <Link key={c.name} to={`/shop?category=${encodeURIComponent(c.name)}`}>
                {c.name}
              </Link>
            ))}
            <Link to="/shop">{c.shopAllLabel}</Link>
          </div>
          <div>
            <h4>{c.companyHeading}</h4>
            {c.companyLinks.map((l, i) => (
              <SmartLink key={i} to={l.to}>
                {l.label}
              </SmartLink>
            ))}
          </div>
          <div>
            <h4>{c.helpHeading}</h4>
            {c.helpLinks.map((l, i) => (
              <SmartLink key={i} to={l.to}>
                {l.label}
              </SmartLink>
            ))}
          </div>
        </div>
        <div className="foot-bottom">
          <span>{copyrightLine(c.copyright)}</span>
          {settings?.fssai && <span>FSSAI Lic. No. {settings.fssai}</span>}
          <div className="pay-marks">
            {c.paymentMarks.map((m, i) => (
              <span key={i}>{m.label}</span>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
