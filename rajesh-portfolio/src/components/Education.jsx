import { education } from '../data/portfolioData';

export default function Education() {
  return (
    <section id="education" className="section-wrapper">
      <div className="container">
        <div className="section-header">
          <h2 className="section-title">Education</h2>
          <div className="section-line" />
        </div>

        <div className="edu-card">
          <div className="edu-icon">🎓</div>
          <div className="edu-body">
            <div className="edu-header">
              <div>
                <div className="edu-degree">{education.degree}</div>
                <div className="edu-university">{education.university}</div>
              </div>
              <span className="edu-period">{education.period}</span>
            </div>
            <div className="edu-cgpa">
              <span className="edu-cgpa-label">CGPA</span>
              <span className="edu-cgpa-value">{education.cgpa.replace(' CGPA', '')}</span>
              <span className="edu-cgpa-max">/ 10.0</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
