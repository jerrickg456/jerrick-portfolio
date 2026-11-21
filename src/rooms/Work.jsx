import { useState } from 'react';
import Lanyard from '../rb/Lanyard';
import { HugeiconsIcon } from '@hugeicons/react';
import { ArrowDown01Icon } from '@hugeicons/core-free-icons';
import { experience, education, img } from '../data';

function FlipCard({ title, children }) {
  const [open, setOpen] = useState(false);
  return (
    <div className={`flip ${open ? 'is-open' : ''}`}>
      <button className="flip__inner" onClick={() => setOpen((o) => !o)} aria-expanded={open}>
        <div className="flip__face flip__front">
          <span>{title}</span>
        </div>
        <div className="flip__face flip__back">
          <h3>{title}</h3>
          {children}
        </div>
      </button>
      <button className="flip__toggle" onClick={() => setOpen((o) => !o)} aria-label={open ? `Close ${title}` : `Open ${title}`}>
        <HugeiconsIcon icon={ArrowDown01Icon} size={18} />
      </button>
    </div>
  );
}

export default function Work() {
  return (
    <section className="room room--work">
      <div className="work__glow" aria-hidden="true" />
      <div className="work__grid room__inner">
        <div className="work__cards">
          <FlipCard title="EXPERIENCE">
            <ul className="tl">
              {experience.map((e) => (
                <li key={e.role}>
                  <div className="tl__top">
                    <b>{e.role}</b>
                    <em>{e.period}</em>
                  </div>
                  <span className="tl__org">{e.org}</span>
                  <p>{e.text}</p>
                </li>
              ))}
            </ul>
          </FlipCard>
          <FlipCard title="EDUCATION">
            <ul className="tl">
              {education.map((e) => (
                <li key={e.degree}>
                  <div className="tl__top">
                    <b>{e.degree}</b>
                    <em>{e.period}</em>
                  </div>
                  <span className="tl__org">{e.school}</span>
                  <p className={e.perfect ? 'gold' : ''}>{e.grade}</p>
                </li>
              ))}
            </ul>
          </FlipCard>
        </div>

        <div className="work__badge">
          <Lanyard
            frontImage={img('id-front')}
            backImage={img('id-back')}
            strapColor="#7c3aed"
            metal="silver"
            size={0.5}
            strapLength={0.5}
            breeze={0.4}
          />
          <span className="work__hint">drag the badge · click to flip</span>
        </div>
      </div>
    </section>
  );
}
