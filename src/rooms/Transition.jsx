import { useEffect } from 'react';
import DecryptedText from '../rb/DecryptedText';
import { img } from '../data';

const GLYPHS = '01アイウエオカキクケコ<>/{}[]#$%&*+=?';

// generated once at module load (render stays pure)
const rain = Array.from({ length: 42 }, (_, i) => ({
  left: (i / 42) * 100,
  delay: -Math.random() * 4,
  dur: 2.5 + Math.random() * 3,
  text: Array.from({ length: 40 }, () => GLYPHS[Math.floor(Math.random() * GLYPHS.length)]).join(''),
}));

export default function Transition({ onDone }) {
  useEffect(() => {
    const t = setTimeout(onDone, 3200);
    return () => clearTimeout(t);
  }, [onDone]);

  return (
    <div className="transition" onClick={onDone} role="presentation">
      <div className="transition__rain" aria-hidden="true">
        {rain.map((r, i) => (
          <span key={i} style={{ left: `${r.left}%`, animationDelay: `${r.delay}s`, animationDuration: `${r.dur}s` }}>
            {r.text}
          </span>
        ))}
      </div>
      <div className="transition__core">
        <img className="transition__logo" src={img('me-portrait-card')} alt="" />
        <p>
          <DecryptedText
            text="Every all-nighter, every pitch, every win with friends — logged here."
            animateOn="view"
            sequential
            speed={22}
          />
        </p>
        <span className="transition__skip">click to skip</span>
      </div>
    </div>
  );
}
