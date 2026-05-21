import { skills } from '../data/portfolioData';
import AIVisual from './AIVisual';

const aiGroup    = skills.find(g => g.featured);
const coreSkills = skills.filter(g => !g.featured);

export default function Skills() {
  return (
    <section id="skills" className="section-wrapper">
      <div className="container">

        <div className="section-header">
          <h2 className="section-title">Technical Skills</h2>
          <div className="section-line" />
        </div>

        {/* ── AI Spotlight ── */}
        {aiGroup && (
          <div className="ai-spotlight">
            <div className="ai-spotlight-ring" />

            {/* two-column: content left, robot right */}
            <div className="ai-spotlight-body">

              {/* LEFT — text + skill cards */}
              <div className="ai-spotlight-content">
                <div className="ai-spotlight-header">
                  <div className="ai-spotlight-left">
                    <span className="ai-spotlight-icon-big">🧠</span>
                    <div>
                      <div className="ai-spotlight-title">{aiGroup.category}</div>
                      <div className="ai-spotlight-desc">{aiGroup.desc}</div>
                    </div>
                  </div>
                  <span className="ai-emerging-badge">⚡ Emerging Tech</span>
                </div>

                <div className="ai-cards-grid">
                  {aiGroup.items.map((item) => (
                    <div key={item.name} className="ai-skill-card">
                      <span className="ai-skill-icon">{item.icon}</span>
                      <span className="ai-skill-name">{item.name}</span>
                      <span className="ai-skill-note">{item.note}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* RIGHT — animated robot visual */}
              <AIVisual />

            </div>
          </div>
        )}

        {/* ── Divider ── */}
        <div className="skills-divider">
          <span>Core Technologies</span>
        </div>

        {/* ── Core Skills Grid ── */}
        <div className="skills-grid">
          {coreSkills.map((group) => (
            <div key={group.category} className="skill-card">
              <div className="skill-cat">{group.category}</div>
              <div className="skill-tags">
                {group.items.map((item) => (
                  <span key={item} className="skill-tag">{item}</span>
                ))}
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
