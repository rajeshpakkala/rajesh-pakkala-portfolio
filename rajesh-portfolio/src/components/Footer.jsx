import { personal } from '../data/portfolioData';

export default function Footer() {
  return (
    <footer id="contact" className="footer">
      <div className="footer-logo">{personal.name}</div>
      <p className="footer-tagline">{personal.title}</p>

      <div className="footer-contacts">
        <a href={`mailto:${personal.email}`} className="footer-contact-item">
          <span className="footer-contact-icon">✉</span>
          {personal.email}
        </a>
        <a href={`tel:${personal.phone}`} className="footer-contact-item">
          <span className="footer-contact-icon">📞</span>
          {personal.phone}
        </a>
        <span className="footer-contact-item">
          <span className="footer-contact-icon">📍</span>
          {personal.location}
        </span>
      </div>

      <div className="footer-divider" />
      <p className="footer-copy">© {new Date().getFullYear()} {personal.name} · Built with React</p>
    </footer>
  );
}
