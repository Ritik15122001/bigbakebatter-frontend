import Icon from '../common/Icon';
import Pic from '../common/Pic';
import { useSection } from '../../hooks/useSection';
import { useContentStore } from '../../store/contentStore';

const PH = ['#E8D5C0', '#C9A27E'];
const MAX_POSTS = 7;

/**
 * Instagram-style grid of the latest posts. The posts are edited in admin →
 * Page content → Instagram feed; every tile links to the profile set in Store settings.
 */
export default function InstagramFeed({ style }) {
  const c = useSection('instagram.feed');
  const profile = useContentStore((s) => s.settings?.social?.instagram) || 'https://instagram.com/';
  const posts = c.posts.filter((p) => p.image).slice(0, MAX_POSTS);
  if (!posts.length) return null;

  return (
    <section className="insta-feed" style={style} aria-labelledby="insta-feed-title">
      <div className="section-head">
        <div className="st">
          {c.kicker && <span className="kicker kicker-script">{c.kicker}</span>}
          <h2 className="display-md" id="insta-feed-title">{c.title}</h2>
          {c.handle && (
            <a className="insta-handle" href={profile} target="_blank" rel="noopener noreferrer">
              <Icon name="insta" className="icon icon-sm" />
              {c.handle}
            </a>
          )}
        </div>
        <a className="btn btn-outline btn-sm" href={profile} target="_blank" rel="noopener noreferrer">
          <Icon name="insta" className="icon icon-sm" />
          {c.buttonLabel}
        </a>
      </div>

      <div className="insta-grid">
        {posts.map((p, i) => (
          <a key={i} className="insta-post" href={profile} target="_blank" rel="noopener noreferrer" aria-label={p.caption || `Instagram post ${i + 1}`}>
            <Pic src={p.image} alt={p.caption || ''} ph={PH} sizes="(max-width: 719px) 32vw, 280px"/>
            <span className="insta-ov" aria-hidden="true">
              <Icon name="insta" className="icon" />
              {p.caption && <span className="cap">{p.caption}</span>}
            </span>
          </a>
        ))}
      </div>
    </section>
  );
}
