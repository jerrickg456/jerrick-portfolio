import './About.css';

export default function About() {
  return (
    <section id="about" className="about">
      <div className="container">
        <div className="reveal">
          <span className="section-label">01 — About</span>
          <h2 className="section-title">Who I Am</h2>
          <div className="section-divider"></div>
        </div>

        <div className="about__grid">
          <div className="about__content reveal-left">
            <p className="about__text">
              I'm an <strong>Information Technology undergraduate</strong> at Sri Manakula Vinayagar Engineering College, Puducherry, passionate about building technology that makes a real-world impact.
            </p>
            <p className="about__text">
              My expertise spans across <span className="about__accent">Machine Learning</span>, <span className="about__accent">Generative AI</span>, and <span className="about__accent">Full-Stack Development</span>. I've built AI-powered applications, ML models, and complete systems using Flask, Streamlit, React, and cloud databases.
            </p>
            <p className="about__text">
              Through hackathons and internships, I've developed hands-on experience with LLMs, real-time data pipelines, and production-grade applications. I thrive at the intersection of innovation and execution.
            </p>
          </div>

          <div className="about__stats reveal-right">
            <div className="about__stat">
              <span className="about__stat-number">3+</span>
              <span className="about__stat-label">Major Projects</span>
            </div>
            <div className="about__stat">
              <span className="about__stat-number">3</span>
              <span className="about__stat-label">Hackathon Wins</span>
            </div>
            <div className="about__stat">
              <span className="about__stat-number">8.46</span>
              <span className="about__stat-label">GPA</span>
            </div>
            <div className="about__stat">
              <span className="about__stat-number">10+</span>
              <span className="about__stat-label">Technologies</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
