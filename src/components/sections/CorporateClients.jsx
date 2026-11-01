import Reveal from '../common/Reveal';
import { useSection } from '../../hooks/useSection';
import { resolveImg } from '../../utils/img';

const MARQUEE_FROM = 7; // more clients than fit on one row → scroll them

/**
 * "Trusted by" strip of companies the bakery has baked for. Edited in
 * admin → Page content → Corporate clients; hidden until a client is added.
 * bare: render just the card, for pages that already sit inside a .container.
 */
export default function CorporateClients({ bare = false }) {
  const c = useSection('corporate.clients');
  const clients = c.clients.filter((cl) => cl.name || cl.logo);
  if (!clients.length) return null;

  const marquee = clients.length >= MARQUEE_FROM;
  const items = marquee ? [...clients, ...clients] : clients;

  const card = (
    <Reveal className="clients">
      <div className="clients-head">
        {c.kicker && <span className="kicker kicker-script">{c.kicker}</span>}
        <h2 className="display-sm" id="clients-title">{c.title}</h2>
        {c.text && <p className="small muted">{c.text}</p>}
      </div>
      <div className={`clients-track ${marquee ? 'marquee' : ''}`}>
        <ul className="clients-list" style={marquee ? { '--n': clients.length } : undefined}>
          {items.map((cl, i) => {
            const dup = marquee && i >= clients.length;
            const body = cl.logo
              ? <img src={resolveImg(cl.logo)} alt={cl.name || 'Client logo'} loading="lazy" />
              : <span className="client-name">{cl.name}</span>;
            return (
              <li key={i} className="client" aria-hidden={dup || undefined}>
                {cl.url ? (
                  <a href={cl.url} target="_blank" rel="noopener noreferrer" tabIndex={dup ? -1 : undefined} title={cl.name}>{body}</a>
                ) : (
                  <span title={cl.name}>{body}</span>
                )}
              </li>
            );
          })}
        </ul>
      </div>
    </Reveal>
  );

  if (bare) return <section aria-labelledby="clients-title">{card}</section>;
  return (
    <section className="section-tight" aria-labelledby="clients-title">
      <div className="container">{card}</div>
    </section>
  );
}
