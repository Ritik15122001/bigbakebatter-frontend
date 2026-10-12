import Icon from './Icon';
import SmartLink from './SmartLink';

export default function SectionHead({ kicker, title, sub, link }) {
  return (
    <div className="section-head">
      <div className="st">
        {kicker && <span className="kicker kicker-script">{kicker}</span>}
        <h2 className="display-md">{title}</h2>
        {sub && <p className="lede">{sub}</p>}
      </div>
      {link && (
        <SmartLink className="btn btn-outline btn-sm" to={link.to}>
          {link.label}
          <Icon name="aright" className="icon icon-sm" />
        </SmartLink>
      )}
    </div>
  );
}
