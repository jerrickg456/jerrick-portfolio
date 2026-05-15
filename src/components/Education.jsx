import './Education.css';

const education = [
  {
    degree: 'B.Tech — Information Technology',
    institution: 'Sri Manakula Vinayagar Engineering College',
    location: 'Puducherry',
    period: '2023 — 2027',
    grade: 'GPA: 8.46',
    current: true,
  },
  {
    degree: 'HSC — Higher Secondary',
    institution: 'St Patrick Matric Higher Secondary School',
    location: '',
    period: 'Completed',
    grade: '86.66%',
    current: false,
  },
  {
    degree: 'SSLC — Secondary School',
    institution: 'St Patrick Matric Higher Secondary School',
    location: '',
    period: 'Completed',
    grade: '100%',
    current: false,
    highlight: true,
  },
];

const certifications = [
  'AI–ML Virtual Internship (Google / AICTE)',
  'AWS Academy Cloud Foundations',
  'Web Development Fundamentals (Infosys Springboard)',
];

export default function Education() {
  return (
    <section id="education" className="education">
      <div className="container">
        <div className="reveal">
          <span className="section-label">04 — Education</span>
          <h2 className="section-title">Academic Journey</h2>
          <div className="section-divider"></div>
        </div>

        <div className="education__layout">
          <div className="education__timeline">
            {education.map((edu, idx) => (
              <div
                className={`education__item reveal-left ${edu.current ? 'education__item--current' : ''}`}
                key={idx}
                style={{ transitionDelay: `${idx * 0.15}s` }}
              >
                <div className="education__dot">
                  {edu.current && <span className="education__dot-pulse"></span>}
                </div>
                <div className="education__card">
                  <div className="education__card-top">
                    <h3 className="education__degree">{edu.degree}</h3>
                    <span className="education__period">{edu.period}</span>
                  </div>
                  <p className="education__institution">{edu.institution}</p>
                  <span className={`education__grade ${edu.highlight ? 'education__grade--perfect' : ''}`}>
                    {edu.grade}
                    {edu.highlight && ' — Perfect Score'}
                  </span>
                </div>
              </div>
            ))}
          </div>

          <div className="education__certs reveal-right">
            <h3 className="education__certs-title">Certifications</h3>
            <div className="education__certs-list">
              {certifications.map((cert, idx) => (
                <div className="education__cert" key={idx}>
                  <span className="education__cert-icon">—</span>
                  <span>{cert}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
