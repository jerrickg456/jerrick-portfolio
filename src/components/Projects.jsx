import './Projects.css';

const projects = [
  {
    title: 'VoltChain',
    subtitle: 'Blockchain-Powered EV Charging',
    description: 'A blockchain-powered EV charging platform featuring OCPP protocol integration, smart contracts for transparent billing, cryptocurrency payments, and real-time monitoring dashboards.',
    tags: ['Blockchain', 'OCPP', 'Smart Contracts', 'Crypto', 'Real-time'],
    color: '#00d4ff',
  },
  {
    title: 'Wifi Sense AI',
    subtitle: 'Intelligent Network Analytics',
    description: 'Cloud-based campus Wi-Fi anomaly detection system utilizing ML models for peak usage predictions, automated alerting, and an AI chatbot for conversational network analysis.',
    tags: ['Machine Learning', 'Cloud', 'Anomaly Detection', 'AI Chatbot', 'AWS'],
    color: '#7c3aed',
  },
  {
    title: 'Vernacure',
    subtitle: 'Multilingual AI InsurTech',
    description: 'A multilingual AI InsurTech platform supporting voice and chat interactions in vernacular languages, real-time policy comparison engine, and an AI copilot for insurance agents.',
    tags: ['NLP', 'Voice AI', 'InsurTech', 'Multilingual', 'LLMs'],
    color: '#10b981',
  },
];

export default function Projects() {
  return (
    <section id="projects" className="projects">
      <div className="container">
        <div className="reveal">
          <span className="section-label">03 — Projects</span>
          <h2 className="section-title">Featured Work</h2>
          <div className="section-divider"></div>
        </div>

        <div className="projects__grid">
          {projects.map((project, idx) => (
            <div
              className="projects__card reveal"
              key={project.title}
              style={{ '--card-accent': project.color, transitionDelay: `${idx * 0.15}s` }}
              id={`project-${project.title.toLowerCase().replace(/\s/g, '-')}`}
            >
              <div className="projects__card-glow"></div>
              <div className="projects__card-content">
                <div className="projects__card-header">
                  <span className="projects__card-number">0{idx + 1}</span>
                  <span className="projects__card-subtitle">{project.subtitle}</span>
                </div>
                <h3 className="projects__card-title">{project.title}</h3>
                <p className="projects__card-desc">{project.description}</p>
                <div className="projects__card-tags">
                  {project.tags.map(tag => (
                    <span className="projects__card-tag" key={tag}>{tag}</span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
