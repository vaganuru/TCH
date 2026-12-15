import { Link } from 'react-router-dom';
import { NAV, ORG, CREDIT } from '../data/site.js';
import { ContactList, SocialLinks } from './Contact.jsx';

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-grid">
        <div>
          <h3>{ORG.name}</h3>
          <p>
            A registered non-profit association ({ORG.register}) bringing together the Telugu and
            Indian community in Hamburg since {ORG.founded}.
          </p>
          <SocialLinks />
        </div>
        <div>
          <h4>Explore</h4>
          <ul className="footer-links">
            {NAV.map((n) => (
              <li key={n.to}><Link to={n.to}>{n.label}</Link></li>
            ))}
          </ul>
        </div>
        <div>
          <h4>Get in touch</h4>
          <ContactList />
        </div>
      </div>
      <div className="footer-bottom">
        <span>© {new Date().getFullYear()} {ORG.name}</span>
        {CREDIT && (
          <a className="credit" href={CREDIT.url} target="_blank" rel="noreferrer">
            {CREDIT.photo && <img src={CREDIT.photo} alt="" width="28" height="28" loading="lazy" />}
            <span>Website developed by <strong>{CREDIT.name}</strong></span>
          </a>
        )}
      </div>
    </footer>
  );
}
