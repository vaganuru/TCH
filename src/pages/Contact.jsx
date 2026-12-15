import { PageHeader } from '../components/Media.jsx';
import { ContactList, SocialLinks } from '../components/Contact.jsx';
import { ORG } from '../data/site.js';

export default function Contact() {
  return (
    <>
      <PageHeader title="Contact" subtitle="We’re happy to help — reach out any time." />
      <section className="section">
        <div className="container two-col">
          <div className="card">
            <h2>{ORG.name}</h2>
            <ContactList />
            <h3>Follow us</h3>
            <SocialLinks />
          </div>
          <div className="map-wrap">
            <iframe
              title="Map"
              src="https://www.google.com/maps?q=Redderkoppel+14A,+22399+Hamburg&output=embed"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </div>
      </section>
    </>
  );
}
