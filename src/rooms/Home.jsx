import { useEffect, useState } from 'react';
import Silk from '../rb/Silk';
import ProfileCard from '../rb/ProfileCard';
import BlurText from '../rb/BlurText';
import StarBorder from '../rb/StarBorder';
import { profile, img } from '../data';

const tags = [
  ['Multi-Hackathon Winner', 'AI/ML Engineer', 'Full-Stack Developer', 'GenAI Builder'],
  ['Quantum ML Explorer', 'Blockchain Tinkerer', 'Cloud Builder', 'Team Player'],
];

function Clock() {
  const [now, setNow] = useState(() => new Date());
  useEffect(() => {
    const t = setInterval(() => setNow(new Date()), 1000);
    return () => clearInterval(t);
  }, []);
  const p = (n) => String(n).padStart(2, '0');
  return (
    <div className="clock" aria-label="Current time">
      {p(now.getHours())}
      <i>:</i>
      {p(now.getMinutes())}
      <i>:</i>
      {p(now.getSeconds())}
    </div>
  );
}

export default function Home({ go }) {
  return (
    <section className="room room--home">
      <div className="room__bg">
        <Silk color="#6b3520" sheenColor="#f3b48c" speed={3} scale={1.1} noiseIntensity={1.2} rotation={0.35} sheen={0.55} depth={0.6} glow={0.35} dpr={1} />
      </div>
      <div className="room__shade" />

      <div className="home__grid room__inner">
        <div className="home__text">
          <div className="home__eyebrow">
            {profile.name.toUpperCase()}
            <span className="sparkles" aria-hidden="true">
              <i>✦</i>
              <i>✦</i>
              <i>✦</i>
              <i>✦</i>
            </span>
          </div>
          <div className="serif home__title" role="heading" aria-level={1}>
            <BlurText text="Building Intelligence" animateBy="words" delay={120} />
            <BlurText text="Before the Deadline." animateBy="words" delay={120} />
          </div>
          <p className="home__p">
            I build AI systems, full-stack products and hackathon prototypes that turn ambitious ideas into things people
            can actually use.
          </p>
          <p className="home__p">
            From machine learning models and LLM copilots to blockchain-powered platforms and cloud dashboards, my work
            lives where curiosity meets the clock — usually with my team, usually after midnight.
          </p>
          <div className="home__tags">
            {tags.map((row, i) => (
              <p key={i}>
                {row.map((t) => (
                  <span key={t}>• {t} </span>
                ))}
              </p>
            ))}
          </div>
          <StarBorder className="home__cta" color="#f0a67a" radius={10} thickness={1} onClick={() => go('profiles')}>
            ENTER THE ARCHIVE
          </StarBorder>
        </div>

        <div className="home__card">
          <ProfileCard
            avatarUrl={img('me-waterfall-card')}
            name={profile.name}
            title="AI/ML · Full-Stack Developer"
            handle={profile.handle}
            status="Online"
            contactText="Contact Me"
            onContactClick={() => go('contact')}
            holo={0.6}
            glare={0.4}
            enableMobileTilt
          />
          <Clock />
        </div>
      </div>
    </section>
  );
}
