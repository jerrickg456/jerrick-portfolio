import { useMemo, useState } from 'react';
import LightRays from '../rb/LightRays';
import LogoLoop from '../rb/LogoLoop';
import DecryptedText from '../rb/DecryptedText';
import { TechIcon, TechTile, TechChip } from '../components/TechIcon';
import { skills, tech, softSkills } from '../data';

export default function Arsenal({ go }) {
  const [cat, setCat] = useState('All');
  const total = skills.reduce((n, s) => n + s.items.length, 0);
  const shown = cat === 'All' ? skills : skills.filter((s) => s.title === cat);

  const logos = useMemo(
    () =>
      tech.map((t) => ({
        node: (
          <span className="tech-pill tech-pill--pink">
            <TechIcon name={t} size={20} />
            {t}
          </span>
        ),
        title: t,
      })),
    []
  );

  return (
    <section className="room room--arsenal scrolly">
      <div className="room__bg room__bg--fixed">
        <LightRays raysOrigin="top-center" raysColor="#f9a8d4" raysSpeed={0.6} lightSpread={0.9} rayLength={2.2} glow={0.5} haze={0.2} intensity={0.8} saturation={0.9} maxDevicePixelRatio={1.25} />
      </div>
      <div className="room__shade room__shade--arsenal" />

      <div className="room__inner ars">
        <header className="ars__head">
          <span className="kicker">Tech arsenal · {total} tools</span>
          <h2 className="serif room__title">
            <DecryptedText text="Tools of the trade." animateOn="view" sequential speed={40} />
          </h2>
          <p className="ars__lead">
            The languages, frameworks and platforms behind my projects and hackathon builds — from ML notebooks to
            smart contracts and native Android audio.
          </p>
          <div className="filters ars__filters">
            {['All', ...skills.map((s) => s.title)].map((c) => (
              <button key={c} className={`filter ${cat === c ? 'on' : ''}`} onClick={() => setCat(c)}>
                {c}
              </button>
            ))}
          </div>
        </header>

        <div className="ars__groups">
          {shown.map((s) => (
            <section key={s.title} className="ars__group" style={{ '--t': s.tint }}>
              <div className="ars__ghead">
                <b>{s.title}</b>
                <span>{s.items.length}</span>
              </div>
              <div className="ars__tiles">
                {s.items.map((x, i) => (
                  <TechTile key={x} name={x} delay={i * 0.04} />
                ))}
              </div>
            </section>
          ))}
        </div>

        <div className="ars__soft">
          <b>Soft skills</b>
          <div>
            {softSkills.map((x) => (
              <TechChip key={x} name={x} />
            ))}
          </div>
        </div>

        <div className="exp__loop ars__loop">
          <LogoLoop logos={logos} speed={55} gap={16} logoHeight={44} pauseOnHover ariaLabel="Technologies" />
        </div>

        <div className="ars__cta">
          <button className="pill-btn" onClick={() => go('experiments')}>
            See what I built with them →
          </button>
        </div>
      </div>
    </section>
  );
}
