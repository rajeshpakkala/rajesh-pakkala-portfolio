import { personal } from '../data/portfolioData';

export default function Hero() {
  return (
    <section id="home" className="hero-section">
      <div className="hero-inner">
        <div className="hero-badge">
          <span className="hero-badge-dot" />
          Available for Opportunities
        </div>

        <h1 className="hero-name">{personal.name}</h1>
        <p className="hero-title">{personal.title}</p>
        <p className="hero-summary">{personal.summary}</p>

        <div className="hero-actions">
          <a href="#projects" className="btn-primary">
            View Projects →
          </a>
          <a href="#contact" className="btn-outline">
            Contact Me
          </a>
        </div>

        <div className="hero-stats">
          <div>
            <div className="stat-number">2+</div>
            <div className="stat-label">Years Experience</div>
          </div>
          <div>
            <div className="stat-number">3</div>
            <div className="stat-label">Companies</div>
          </div>
          <div>
            <div className="stat-number">2</div>
            <div className="stat-label">Major Projects</div>
          </div>
          <div>
            <div className="stat-number">9.7</div>
            <div className="stat-label">MCA CGPA</div>
          </div>
        </div>
      </div>
    </section>
  );
}
