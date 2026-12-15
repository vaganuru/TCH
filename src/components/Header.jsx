import { useState, useEffect } from 'react';
import { NavLink, Link, useLocation } from 'react-router-dom';
import { NAV, ORG } from '../data/site.js';

// Same header as the original site: banner image (logo, title and temple are
// part of the image) with a centred purple menu bar underneath.
export default function Header() {
  const [open, setOpen] = useState(false);
  const { pathname } = useLocation();
  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  return (
    <header className="header">
      <Link to="/" className="header-banner" aria-label={`${ORG.name} – Home`} />
      <nav className="navbar">
        <button
          className="menu-toggle"
          aria-label="Toggle navigation"
          aria-expanded={open}
          onClick={() => setOpen((o) => !o)}
        >
          <span /><span /><span />
        </button>
        <div className={`nav ${open ? 'open' : ''}`}>
          {NAV.map((n) => (
            <NavLink key={n.to} to={n.to} end={n.to === '/'}>
              {n.icon} {n.label}
            </NavLink>
          ))}
        </div>
      </nav>
    </header>
  );
}
