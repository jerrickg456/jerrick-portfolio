import './Skills.css';

const skillCategories = [
  {
    title: 'Languages',
    icon: '</>',
    skills: ['Java', 'Python', 'C', 'JavaScript', 'HTML', 'CSS'],
  },
  {
    title: 'Frameworks',
    icon: '{ }',
    skills: ['React', 'Flutter', 'Flask', 'Streamlit', 'Node.js'],
  },
  {
    title: 'AI / ML',
    icon: 'AI',
    skills: ['Scikit-learn', 'Pandas', 'NumPy', 'LLMs', 'Generative AI'],
  },
  {
    title: 'Databases & Cloud',
    icon: 'DB',
    skills: ['MongoDB', 'MySQL', 'Supabase', 'AWS', 'GitHub'],
  },
];

export default function Skills() {
  return (
    <section id="skills" className="skills">
      <div className="container">
        <div className="reveal">
          <span className="section-label">02 — Skills</span>
          <h2 className="section-title">Tech Arsenal</h2>
          <div className="section-divider"></div>
        </div>

        <div className="skills__grid">
          {skillCategories.map((cat, idx) => (
            <div
              className="skills__card reveal"
              key={cat.title}
              style={{ transitionDelay: `${idx * 0.1}s` }}
            >
              <div className="skills__card-header">
                <span className="skills__card-icon">{cat.icon}</span>
                <h3 className="skills__card-title">{cat.title}</h3>
              </div>
              <div className="skills__tags">
                {cat.skills.map(skill => (
                  <span className="skills__tag" key={skill}>{skill}</span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
