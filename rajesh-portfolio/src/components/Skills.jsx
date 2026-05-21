import { skills } from '../data/portfolioData';

export default function Skills() {
  return (
    <section id="skills" className="section-wrapper">
      <div className="container">
        <div className="section-header">
          <h2 className="section-title">Technical Skills</h2>
          <div className="section-line" />
        </div>
        <div className="skills-grid">
          {skills.map((group) =>
            group.featured ? (
              <div key={group.category} className="skill-card skill-card--featured">
                <div className="skill-card--featured-header">
                  <div className="skill-cat skill-cat--ai">{group.category}</div>
                  <span className="ai-badge">⚡ Emerging Tech</span>
                </div>
                <p className="skill-cat-desc">{group.desc}</p>
                <div className="skill-tags">
                  {group.items.map((item) => (
                    <span key={item} className="skill-tag skill-tag--ai">{item}</span>
                  ))}
                </div>
              </div>
            ) : (
              <div key={group.category} className="skill-card">
                <div className="skill-cat">{group.category}</div>
                <div className="skill-tags">
                  {group.items.map((item) => (
                    <span key={item} className="skill-tag">{item}</span>
                  ))}
                </div>
              </div>
            )
          )}
        </div>
      </div>
    </section>
  );
}
