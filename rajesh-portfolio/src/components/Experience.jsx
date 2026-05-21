import { experience } from '../data/portfolioData';

export default function Experience() {
  return (
    <section id="experience" className="section-wrapper alt">
      <div className="container">
        <div className="section-header">
          <h2 className="section-title">Experience</h2>
          <div className="section-line" />
        </div>

        <div className="timeline">
          {experience.map((exp) => (
            <div key={exp.company + exp.period} className="timeline-item">
              <div className="timeline-dot" />
              <div className="exp-card">
                <div className="exp-header">
                  <span className="exp-company">{exp.company}</span>
                  <span className="exp-period">{exp.period}</span>
                </div>
                <div className="exp-role">{exp.role}</div>
                <div className="exp-location">📍 {exp.location}</div>
                <p className="exp-desc">{exp.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
