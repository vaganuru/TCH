import { Link } from 'react-router-dom';
import { PageHeader } from '../components/Media.jsx';
import { ContactList, SocialLinks } from '../components/Contact.jsx';
import { ORG } from '../data/site.js';

const SERVICES = [
  ['🎉', 'Cultural festivals', 'Ugadi, Sankranti, Dasara, Bathukamma, Diwali and temple festivals celebrated together.'],
  ['📖', 'Language & education', 'Telugu and Sanskrit classes so the next generation stays connected to its roots.'],
  ['🧭', 'Integration help', 'Guidance and a friendly network for families and students new to Hamburg.'],
  ['🧘', 'Yoga & wellbeing', 'Yoga sessions, including our International Yoga Day event.'],
  ['🆘', 'Emergency aid', 'Community support for members facing difficult situations.'],
  ['👩‍💼', 'Women’s leadership', 'An initiative encouraging women to lead within the community.'],
];

export default function About() {
  return (
    <>
      <PageHeader title="About Us" subtitle={`A registered non-profit association (${ORG.register}) serving Telugu and Indian families in Hamburg and across Germany.`} />

      <section className="section">
        <div className="container prose">
          <h2>Who we are</h2>
          <p>
            {ORG.name} began in {ORG.founded} as a small group of volunteers and has grown into a
            registered association. We preserve and share Telugu culture, language and the traditions
            of Sanatana Dharma, while helping our members feel at home in Germany.
          </p>
          <p>
            Milestones include organising the first Sri Srinivasa Kalyanams and the first Sri Sita Rama
            Kalyanam in Germany.
          </p>
        </div>
      </section>

      <section className="section section-alt">
        <div className="container">
          <h2 className="section-title">How we serve the community</h2>
          <div className="cards-3">
            {SERVICES.map(([icon, title, text]) => (
              <div key={title} className="card">
                <div className="highlight-icon">{icon}</div>
                <h3>{title}</h3>
                <p>{text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container two-col">
          <div className="prose">
            <h2>Our temple vision</h2>
            <p>
              Together with TTD and local authorities we are working towards a permanent Sri Balaji
              temple in Hamburg. Until then, weekly poojas take place at Sri Hindu Mandir.
            </p>
            <Link to="/temple" className="btn btn-outline">About the temple project</Link>
          </div>
          <div className="prose">
            <h2>Leadership & collaboration</h2>
            <p>
              We work with the Consulate General of India, the Government of Andhra Pradesh, APNRT and
              TTD. Our association is led by Sri Rajendra Prasad Vatambeti and an elected board.
            </p>
            <Link to="/leadership" className="btn btn-outline">Meet the board</Link>
          </div>
        </div>
      </section>

      <section className="section section-alt">
        <div className="container two-col">
          <div>
            <h2>Join us</h2>
            <p>Everyone who wants to celebrate and support Telugu culture in Hamburg is welcome.</p>
            <Link to="/membership" className="btn">Become a member</Link>
            <SocialLinks />
          </div>
          <ContactList />
        </div>
      </section>
    </>
  );
}
