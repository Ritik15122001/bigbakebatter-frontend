import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import Icon from '../common/Icon';
import PureVegMark from '../common/PureVegMark';
import { useContentStore } from '../../store/contentStore';
import { formatPhone, telHref } from '../../utils/format';

export default function AnnouncementBar() {
  const [active, setActive] = useState(0);
  const phone = useContentStore((s) => s.settings?.phones?.[0]);
  const messages = useContentStore((s) => s.announcements);

  useEffect(() => {
    const id = setInterval(() => setActive((i) => (i + 1) % Math.max(messages.length, 1)), 4200);
    return () => clearInterval(id);
  }, [messages.length]);

  return (
    <div className="announce">
      <div className="container">
        <div className="announce-side">
          <Icon name="phone" className="icon icon-sm" />
          {phone && <a href={telHref(phone)}>{formatPhone(phone)}</a>}
        </div>
        <div className="announce-mid">
          {messages.map((m, i) => {
            const body = (
              <>
                {m.icon === 'veg' ? <PureVegMark size={14} tone="#4ADE80" /> : <Icon name={m.icon} className="icon icon-sm" />}
                {m.text}
              </>
            );
            return m.link ? (
              <Link key={m.id} to={m.link} className={`a-item ${i === active ? 'on' : ''}`}>{body}</Link>
            ) : (
              <span key={m.id} className={`a-item ${i === active ? 'on' : ''}`}>{body}</span>
            );
          })}
        </div>
        <div className="announce-side">
          <Link to="/track">Track order</Link>
        </div>
      </div>
    </div>
  );
}
