import { useState } from 'react';
import SpotlightCard from '../rb/SpotlightCard';
import DecryptedText from '../rb/DecryptedText';
import { FaGithub } from 'react-icons/fa';
import { TechChip } from '../components/TechIcon';
import { projects, profile } from '../data';

const art = {
  sonic: (
    <svg viewBox="0 0 200 120" aria-hidden="true">
      <rect x="14" y="34" width="34" height="58" rx="6" />
      <rect x="152" y="34" width="34" height="58" rx="6" />
      {[18, 32, 46].map((r) => (
        <path key={r} d={`M${56 + r * 0.2} ${63 - r} q${r} ${r} 0 ${r * 2}`} fill="none" className="wave" />
      ))}
      <path d="M62 63 q8 -16 16 0 t16 0 t16 0 t16 0 t16 0" fill="none" />
    </svg>
  ),
  quantum: (
    <svg viewBox="0 0 200 120" aria-hidden="true">
      {[30, 60, 90].map((y) => (
        <line key={y} x1="10" y1={y} x2="190" y2={y} fill="none" />
      ))}
      {[
        [45, 30],
        [95, 60],
        [145, 90],
        [70, 90],
        [120, 30],
      ].map(([x, y], i) => (
        <rect key={i} x={x - 10} y={y - 10} width="20" height="20" rx="4" />
      ))}
      <line x1="95" y1="30" x2="95" y2="90" fill="none" />
      <circle cx="95" cy="30" r="5" />
      <circle cx="170" cy="60" r="9" fill="none" />
    </svg>
  ),
  agents: (
    <svg viewBox="0 0 200 120" aria-hidden="true">
      <circle cx="55" cy="50" r="18" fill="none" />
      <circle cx="145" cy="50" r="18" fill="none" />
      <circle cx="49" cy="47" r="3" />
      <circle cx="61" cy="47" r="3" />
      <circle cx="139" cy="47" r="3" />
      <circle cx="151" cy="47" r="3" />
      <path d="M100 98 l-14 -14 a9 9 0 0 1 14 -11 a9 9 0 0 1 14 11 z" />
      <path d="M73 56 Q100 70 127 56" fill="none" strokeDasharray="4 5" />
    </svg>
  ),
  radar: (
    <svg viewBox="0 0 200 120" aria-hidden="true">
      {[50, 36, 22].map((r) => (
        <circle key={r} cx="100" cy="60" r={r} fill="none" />
      ))}
      <line x1="100" y1="60" x2="142" y2="34" fill="none" />
      <path d="M100 60 L142 34 A50 50 0 0 1 150 60 Z" opacity="0.35" />
      <rect x="116" y="66" width="12" height="8" rx="2" />
      <rect x="72" y="42" width="10" height="7" rx="2" />
    </svg>
  ),
};

const CATS = ['All', ...new Set(projects.map((p) => p.cat))];

function RepoLink({ href }) {
  if (!href) return <span className="repo repo--none">private build</span>;
  return (
    <a className="repo" href={href} target="_blank" rel="noreferrer" onClick={(e) => e.stopPropagation()}>
      <FaGithub size={15} /> View code ↗
    </a>
  );
}

export default function Experiments({ go }) {
  const [cat, setCat] = useState('All');
  const featured = projects.filter((p) => p.featured);
  const rest = projects.filter((p) => !p.featured);
  const list = cat === 'All' ? rest : projects.filter((p) => p.cat === cat);

  return (
    <section className="room room--experiments scrolly">
      <div className="exp__grid-bg" aria-hidden="true" />
      <div className="room__inner exp">
        <header className="exp__head">
          <span className="kicker">Experiments · {projects.length} builds</span>
          <h2 className="serif room__title">
            <DecryptedText text="Things I've built" animateOn="view" sequential speed={40} />
          </h2>
        </header>

        <div className="exp__tiles">
          {featured.map((p, i) => (
            <SpotlightCard key={p.title} className="tile" spotlightColor={`${p.color}55`} spotlightSize={380} style={{ '--c': p.color }}>
              <div className="tile__art">{art[p.art]}</div>
              <div className="tile__body">
                <div className="tile__meta">
                  <span className="tile__no">0{i + 1} · {p.cat}</span>
                  <RepoLink href={p.repo} />
                </div>
                <h3 className="tile__title">{p.title.toUpperCase()}</h3>
                <span className="tile__sub">{p.subtitle}</span>
                <p className="tile__desc">{p.description}</p>
                <div className="tile__tags">
                  {p.tags.map((t) => (
                    <TechChip key={t} name={t} />
                  ))}
                </div>
              </div>
            </SpotlightCard>
          ))}
        </div>

        <div className="exp__allhead">
          <h3 className="exp__sub">More from the lab</h3>
          <div className="filters">
            {CATS.map((c) => (
              <button key={c} className={`filter ${cat === c ? 'on' : ''}`} onClick={() => setCat(c)}>
                {c}
                <span className="filter__n">{c === 'All' ? rest.length : projects.filter((p) => p.cat === c).length}</span>
              </button>
            ))}
          </div>
        </div>

        <div className="mini__grid">
          {list.map((p) => (
            <SpotlightCard key={p.title} className="mini" spotlightColor={`${p.color}40`} style={{ '--c': p.color }}>
              <div className="mini__top">
                <span className="mini__dot" />
                <span className="mini__cat">{p.cat}</span>
              </div>
              <h4 className="mini__title">{p.title}</h4>
              <span className="mini__sub">{p.subtitle}</span>
              <p className="mini__desc">{p.description}</p>
              <div className="mini__foot">
                <div className="mini__tags">
                  {p.tags.slice(0, 3).map((t) => (
                    <TechChip key={t} name={t} />
                  ))}
                </div>
                <RepoLink href={p.repo} />
              </div>
            </SpotlightCard>
          ))}
          <a className="mini mini--more" href={profile.github} target="_blank" rel="noreferrer">
            <span className="tile__plus">+</span>
            <b>Everything else on GitHub</b>
            <span>github.com/{profile.handle} ↗</span>
          </a>
        </div>

        <div className="exp__next">
          <span>Curious what powers all of this?</span>
          <button className="pill-btn" onClick={() => go('arsenal')}>
            Open the tech arsenal →
          </button>
        </div>
      </div>
    </section>
  );
}
