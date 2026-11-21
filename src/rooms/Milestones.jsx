import { useEffect, useMemo, useState } from 'react';
import Lightning from '../rb/Lightning';
import DomeGallery from '../rb/DomeGallery';
import { milestones, gallery, wins, img } from '../data';

const TIER = { gold: '#f5c451', silver: '#d6dde6', bronze: '#e0915a', violet: '#c4a5ff' };

export default function Milestones() {
  const [dome, setDome] = useState(false);
  const [open, setOpen] = useState(null);
  const domeImages = useMemo(() => gallery.map((g) => ({ src: g.img, alt: g.title })), []);

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'Escape') {
        setOpen(null);
        setDome(false);
      }
      if (open !== null && e.key === 'ArrowRight') setOpen((i) => (i + 1) % milestones.length);
      if (open !== null && e.key === 'ArrowLeft') setOpen((i) => (i - 1 + milestones.length) % milestones.length);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open]);

  return (
    <section className="room room--milestones scrolly">
      <div className="room__bg room__bg--fixed">
        <Lightning color="#f5c451" bolts={1} spread={0.4} branches={0.4} intensity={0.7} glow={0.8} xOffset={0} opacity={0.75} />
      </div>
      <div className="room__shade room__shade--gold" />

      <div className="room__inner ms">
        <header className="ms__head">
          <div>
            <span className="kicker">Milestones</span>
            <h2 className="serif room__title">Won with friends.</h2>
          </div>
          <button className="pill-btn" onClick={() => setDome(true)}>
            See the full gallery ✦
          </button>
        </header>

        <div className="halls">
          {wins.map((w, i) => (
            <div key={w.title} className="hall" style={{ '--tier': TIER[w.tier], '--d': `${i * 0.6}s` }}>
              <span className="hall__rank">
                <span>
                  {w.rank}
                  <small>PLACE</small>
                </span>
              </span>
              <span>
                <b>{w.title}</b>
                <em>{w.where}</em>
              </span>
            </div>
          ))}
        </div>
        <p className="ms__more">…and many more hackathons with the crew. Every one taught us something.</p>

        <div className="ms__grid">
          {milestones.map((m, i) => (
            <button key={m.id + i} className={`ms__item ${m.span ? `ms__item--${m.span}` : ''}`} onClick={() => setOpen(i)}>
              <img src={img(m.id)} alt={`${m.label} — ${m.note}`} loading="lazy" />
              <span className="ms__label">
                <b>{m.label}</b>
                <em>{m.note}</em>
              </span>
            </button>
          ))}
        </div>
      </div>

      {open !== null && (
        <div className="lightbox" onClick={() => setOpen(null)} role="dialog" aria-label="Photo viewer">
          <img src={img(milestones[open].id)} alt={milestones[open].label} onClick={(e) => e.stopPropagation()} />
          <p>
            <b>{milestones[open].label}</b> · {milestones[open].note}
          </p>
          <button className="lightbox__x" aria-label="Close">
            ✕
          </button>
        </div>
      )}

      {dome && (
        <div className="dome-overlay">
          <button className="pill-btn dome-overlay__close" onClick={() => setDome(false)}>
            ✕ Close gallery
          </button>
          <DomeGallery
            images={domeImages}
            grayscale={false}
            fit={0.6}
            minRadius={520}
            overlayBlurColor="#0b0905"
            imageBorderRadius="16px"
            openedImageBorderRadius="20px"
            openedImageWidth="min(600px, 90vw)"
            openedImageHeight="min(440px, 70vh)"
          />
          <span className="dome-overlay__hint">drag to spin · click a photo to open</span>
        </div>
      )}
    </section>
  );
}
