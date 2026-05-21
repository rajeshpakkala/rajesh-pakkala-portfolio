import { experience, education } from '../data/portfolioData';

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

          {/* Education entry */}
          <div className="timeline-item">
            <div className="timeline-dot" style={{ borderColor: 'var(--purple)', boxShadow: '0 0 10px rgba(167,139,250,0.45)' }} />
            <div className="exp-card">
              <div className="exp-header">
                <span className="exp-company">{education.university}</span>
                <span className="exp-period" style={{ background: 'var(--purple-dim)', color: 'var(--purple)', borderColor: 'rgba(167,139,250,0.2)' }}>
                  {education.period}
                </span>
              </div>
              <div className="exp-role" style={{ color: 'var(--cyan)' }}>{education.degree}</div>
              <div className="exp-location">🎓 {education.cgpa}</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
