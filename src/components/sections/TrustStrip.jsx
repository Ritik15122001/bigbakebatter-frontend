import Icon from '../common/Icon';
import PureVegMark from '../common/PureVegMark';
import { useSection } from '../../hooks/useSection';

export default function TrustStrip() {
  const { items } = useSection('home.trust');

  return (
    <div className="trust">
      <div className="trust-grid">
        {items.map((t, i) => {
          const veg = t.icon === 'veg';
          return (
            <div className="trust-cell" key={i}>
              <span className="tico" style={veg ? { background: '#ECFDF3' } : undefined}>
                {veg ? <PureVegMark size={20} /> : <Icon name={t.icon} />}
              </span>
              <span>
                <b style={veg ? { color: '#15803D' } : undefined}>{t.title}</b>
                <span>{t.sub}</span>
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
}
