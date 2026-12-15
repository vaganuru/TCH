import { PageHeader, Img } from '../components/Media.jsx';
import { LEADERSHIP } from '../data/site.js';

export default function Leadership() {
  return (
    <>
      <PageHeader title="Leadership" subtitle="The volunteer board guiding Telugu Community Hamburg e.V." />
      <section className="section">
        <div className="container people-grid">
          {LEADERSHIP.map((p) => (
            <div key={p.name} className="card person">
              <Img src={p.image} alt={p.name} className="person-img" />
              <h3>{p.name}</h3>
              <p>{p.role}</p>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
