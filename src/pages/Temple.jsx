import { PageHeader, Img } from '../components/Media.jsx';
import { TEMPLE_IMAGE, ORG } from '../data/site.js';

const BLOCKS = [
  ['🛕', 'Temple Project', 'Our vision is a spiritual centre in Hamburg inspired by the architecture and values of Tirumala Tirupati Devasthanams (TTD).'],
  ['🗺️', 'Road map to the temple', 'Step by step, from concept to construction, together with TTD and local authorities — a sacred space for generations to come.'],
  ['🙏', 'TTD Murthys', 'Installation of the revered deities following TTD traditions and agamas.'],
  ['💐', 'TTD Srinivasa Kalyanams', 'Every year we organise the celestial wedding of Lord Venkateswara and Goddess Padmavathi in Hamburg.'],
];

export default function Temple() {
  return (
    <>
      <PageHeader title="Temple Project" subtitle="Towards a permanent Sri Balaji temple in Hamburg." />
      <section className="section">
        <div className="container two-col align-center">
          <Img src={TEMPLE_IMAGE} alt="TTD temple vision" className="rounded" />
          <div className="stack">
            {BLOCKS.map(([icon, title, text]) => (
              <div key={title} className="feature">
                <div className="highlight-icon">{icon}</div>
                <div>
                  <h3>{title}</h3>
                  <p>{text}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
      <section className="section section-alt">
        <div className="container">
          <div className="card pooja">
            <h2>🪔 Saturday Pooja – Sri Vari Darshanam</h2>
            <p><strong>Every Saturday, 16:00 – 19:00</strong> at Hindu Mandir Hamburg</p>
            <ul className="pill-list">
              <li>Vishnu Sahasranama Parayanam</li>
              <li>Govinda Namalu</li>
              <li>Hanuman Chalisa</li>
            </ul>
            <p>Want to support the temple project? Contact us at <a href={`mailto:${ORG.email}`}>{ORG.email}</a>.</p>
          </div>
        </div>
      </section>
    </>
  );
}
