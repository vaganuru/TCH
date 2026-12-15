import { Link } from 'react-router-dom';
import { NAV, ORG } from '../data/site.js';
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
        © {new Date().getFullYear()} {ORG.name}
      </div>
    </footer>
  );
}
