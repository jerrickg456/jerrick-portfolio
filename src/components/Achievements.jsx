import './Achievements.css';

const achievements = [
  {
    rank: '1ST',
    title: 'Won Hack Fusion 1.0',
    subtitle: 'Jepiar Institute of Technology',
    tier: 'gold',
  },
  {
    rank: '4TH',
    title: '4th Place — AI Ignite Hackathon',
    subtitle: 'Sri Manakula Vinayagar Engineering College',
    tier: 'silver',
  },
  {
    rank: '6TH',
    title: '6th Rank — Swafinix AI Agents Hackathon',
    subtitle: 'National Level Competition',
    tier: 'bronze',
  },
];

export default function Achievements() {
  return (
    <section id="achievements" className="achievements">
      <div className="container">
        <div className="reveal">
          <span className="section-label">05 — Achievements</span>
          <h2 className="section-title">Recognition</h2>
          <div className="section-divider"></div>
        </div>

        <div className="achievements__grid">
          {achievements.map((ach, idx) => (
            <div
              className={`achievements__card achievements__card--${ach.tier} reveal`}
              key={idx}
              style={{ transitionDelay: `${idx * 0.15}s` }}
              id={`achievement-${idx}`}
            >
              <span className={`achievements__rank achievements__rank--${ach.tier}`}>{ach.rank}</span>
              <h3 className="achievements__title">{ach.title}</h3>
              <p className="achievements__subtitle">{ach.subtitle}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
