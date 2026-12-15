import { useState } from 'react';
import { PageHeader, Img, Lightbox } from '../components/Media.jsx';
import { CALENDAR } from '../data/site.js';

export default function Calendar() {
  const years = Object.keys(CALENDAR).sort((a, b) => b - a);
  const [year, setYear] = useState(years[0]);
  const [active, setActive] = useState(null);

  return (
    <>
      <PageHeader title="Event Calendar" subtitle="Our festivals and gatherings, year by year." />
      <section className="section">
        <div className="container">
          <div className="tabs" role="tablist">
            {years.map((y) => (
              <button key={y} role="tab" aria-selected={y === year} className={y === year ? 'on' : ''} onClick={() => setYear(y)}>
                {y}
              </button>
            ))}
          </div>
          <div className="timeline">
            {CALENDAR[year].map((ev) => (
              <div key={ev.title + ev.date} className="timeline-item card">
                <div className="timeline-date">{ev.date}</div>
                <div className="timeline-body">
                  <h3>{ev.title}</h3>
                </div>
                {ev.image && (
                  <button className="timeline-thumb" onClick={() => setActive({ src: ev.image, caption: ev.title })} aria-label={`View ${ev.title}`}>
                    <Img src={ev.image} alt={ev.title} />
                  </button>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>
      <Lightbox item={active} onClose={() => setActive(null)} />
    </>
  );
}
