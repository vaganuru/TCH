import { Link } from 'react-router-dom';
import { PageHeader, Img } from '../components/Media.jsx';
import { EVENTS, PROMO } from '../data/site.js';

const fmt = (d) =>
  new Date(d).toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' });

export default function Events() {
  return (
    <>
      <PageHeader title="Events" subtitle="Highlights from our recent celebrations." />
      {PROMO && (
        <section className="section section-alt">
          <div className="container promo">
            <a href={PROMO.url} target="_blank" rel="noreferrer" className="promo-img"><Img src={PROMO.image} alt={PROMO.title} /></a>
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
        <div className="container event-list">
          {EVENTS.map((ev) => (
            <article key={ev.title + ev.date} className="card event">
              <Img src={ev.image} alt={ev.title} className="event-img" />
              <div className="event-body">
                <p className="event-meta">📅 {fmt(ev.date)} · 📍 {ev.place}</p>
                <h3>{ev.title}</h3>
                <p>{ev.text}</p>
              </div>
            </article>
          ))}
        </div>
        <p className="center"><Link to="/calendar" className="btn btn-outline">See the full calendar</Link></p>
      </section>
    </>
  );
}
