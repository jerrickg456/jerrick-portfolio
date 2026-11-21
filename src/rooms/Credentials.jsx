import { useMemo, useState } from 'react';
import CircularGallery from '../rb/CircularGallery';
import Particles from '../rb/Particles';
import { credentials, ciscoBadge, extraCredentials } from '../data';

const GROUPS = ['All', ...new Set([...credentials, ...extraCredentials].map((c) => c.group))];

export default function Credentials() {
  const [view, setView] = useState('carousel');
  const [group, setGroup] = useState('All');
  const [open, setOpen] = useState(null);

  const items = useMemo(
    () => credentials.map((c) => ({ image: c.img, text: c.title, description: `${c.issuer} · ${c.date}`, alt: c.title })),
    []
  );
  const list = group === 'All' ? credentials : credentials.filter((c) => c.group === group);
  const extras = group === 'All' ? extraCredentials : extraCredentials.filter((c) => c.group === group);

  return (
    <section className="room room--credentials scrolly">
      <div className="room__bg room__bg--fixed">
        <Particles particleColors={['#34d399', '#a7f3d0', '#ffffff']} particleCount={160} speed={0.06} particleBaseSize={70} alphaParticles />
      </div>

      <div className="cred__bar">
        <span className="pill-tag">TOTAL CERTIFICATIONS: {credentials.length + extraCredentials.length}</span>
        <h2 className="cred__title">Skills earned. Knowledge gained. Growth documented.</h2>
        <div className="seg seg--green" role="tablist">
          <button role="tab" aria-selected={view === 'carousel'} className={view === 'carousel' ? 'on' : ''} onClick={() => setView('carousel')}>
            Carousel
          </button>
          <button role="tab" aria-selected={view === 'wall'} className={view === 'wall' ? 'on' : ''} onClick={() => setView('wall')}>
            Wall
          </button>
        </div>
      </div>

      {view === 'carousel' ? (
        <div className="cred__carousel">
          <CircularGallery
            items={items}
            bend={2}
            itemAspect={1.38}
            itemSize={1.05}
            gap={0.22}
            textColor="#d1fae5"
            borderRadius={0.04}
            scrollEase={0.06}
            font="600 26px Inter, sans-serif"
          />
          <p className="cred__hint">
            DRAG OR SCROLL TO SEE ALL THE CERTIFICATES <i>•</i> CLICK TO VIEW
          </p>
        </div>
      ) : (
        <div className="room__inner cred__wall">
          <div className="filters">
            {GROUPS.map((g) => (
              <button key={g} className={`filter ${group === g ? 'on' : ''}`} onClick={() => setGroup(g)}>
                {g}
              </button>
            ))}
          </div>
          <div className="cred__cards">
            {list.map((c) => (
              <button key={c.id} className="ccard" onClick={() => setOpen(c)}>
                <img src={c.img} alt={c.title} loading="lazy" />
                <span>
                  <b>{c.title}</b>
                  <em>
                    {c.issuer} · {c.date}
                  </em>
                </span>
              </button>
            ))}
            {extras.map((c) => (
              <div key={c.title} className="ccard ccard--text">
                <span className="ccard__issuer">{c.issuer}</span>
                <span>
                  <b>{c.title}</b>
                  <em>{c.issuer} · listed on resume</em>
                </span>
              </div>
            ))}
            {group === 'All' && (
            <div className="ccard ccard--badge">
              <img src={ciscoBadge} alt="Cisco Networking Academy verified badge" loading="lazy" />
              <span>
                <b>Cisco Verified</b>
                <em>CCNA: SRWE digital badge</em>
              </span>
            </div>
            )}
          </div>
        </div>
      )}

      {open && (
        <div className="lightbox" onClick={() => setOpen(null)} role="dialog" aria-label={open.title}>
          <img src={open.img} alt={open.title} onClick={(e) => e.stopPropagation()} />
          <p>
            <b>{open.title}</b> · {open.issuer} · {open.date}
          </p>
          <button className="lightbox__x" aria-label="Close">
            ✕
          </button>
        </div>
      )}
    </section>
  );
}
