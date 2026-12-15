import { Link } from 'react-router-dom';
import Carousel from '../components/Carousel.jsx';
import { Img } from '../components/Media.jsx';
import { ContactList, SocialLinks } from '../components/Contact.jsx';
import { HERO_SLIDES, PROMO, ORG, VIDEOS } from '../data/site.js';

const HIGHLIGHTS = [
  { icon: '🪔', title: 'Festivals & Poojas', text: 'Kalyanams, Ugadi, Dasara, Bathukamma, Diwali and weekly Saturday pooja.', to: '/calendar' },
  { icon: '📚', title: 'Language & Culture', text: 'Telugu and Sanskrit classes, music, dance and cultural programmes.', to: '/about' },
  { icon: '🛕', title: 'Temple Project', text: 'Working towards a permanent Sri Balaji temple in Hamburg.', to: '/temple' },
  { icon: '🤝', title: 'Community Support', text: 'Help for newcomers, integration support and volunteering.', to: '/membership' },
];

export default function Home() {
  return (
    <>
      <section className="hero">
        <Carousel slides={HERO_SLIDES} />
        <div className="hero-overlay">
          <div className="container">
            <p className="eyebrow">Namaskaram · Willkommen</p>
            <h1>{ORG.name}</h1>
            <p className="lead">Celebrating Telugu culture, language and Sanatana Dharma in Hamburg since {ORG.founded}.</p>
            <div className="btn-row">
              <Link to="/membership" className="btn">Become a member</Link>
              <Link to="/events" className="btn btn-ghost">Our events</Link>
            </div>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container cards-4">
          {HIGHLIGHTS.map((h) => (
            <Link key={h.title} to={h.to} className="card highlight">
              <div className="highlight-icon">{h.icon}</div>
              <h3>{h.title}</h3>
              <p>{h.text}</p>
            </Link>
          ))}
        </div>
      </section>

      {PROMO && (
        <section className="section section-alt">
          <div className="container promo">
            <a href={PROMO.url} target="_blank" rel="noreferrer" className="promo-img">
              <Img src={PROMO.image} alt={PROMO.title} />
            </a>
            <div>
              <p className="eyebrow">Upcoming</p>
              <h2>{PROMO.title}</h2>
              <p>{PROMO.text}</p>
              <a href={PROMO.url} target="_blank" rel="noreferrer" className="btn">{PROMO.cta}</a>
            </div>
          </div>
        </section>
      )}

      <section className="section">
        <div className="container">
          <h2 className="section-title">Moments from our celebrations</h2>
          <div className="video-grid">
            {VIDEOS.slice(0, 3).map((v) => (
              <video key={v} src={v} controls muted playsInline preload="metadata" />
            ))}
          </div>
          <p className="center"><Link to="/gallery" className="btn btn-outline">View full gallery</Link></p>
        </div>
      </section>

      <section className="section section-alt">
        <div className="container two-col">
          <div>
            <h2>Get in touch</h2>
            <p>Questions about events, membership or the temple project? We’d love to hear from you.</p>
            <SocialLinks />
          </div>
          <ContactList />
        </div>
      </section>
    </>
  );
}
