import { useState } from 'react';
import { PageHeader } from '../components/Media.jsx';
import { ORG } from '../data/site.js';

const BENEFITS = [
  'Attend our cultural and religious events',
  'Join Telugu language and Sanskrit classes',
  'Receive member invitations and updates',
  'Support Indo-German community integration',
  'Volunteer and help shape the community',
];

const encode = (data) =>
  Object.keys(data).map((k) => encodeURIComponent(k) + '=' + encodeURIComponent(data[k])).join('&');

export default function Membership() {
  const [status, setStatus] = useState('idle'); // idle | sending | done | error

  async function handleSubmit(e) {
    e.preventDefault();
    setStatus('sending');
    const data = Object.fromEntries(new FormData(e.target).entries());
    try {
      // Netlify Forms endpoint (works once deployed on Netlify)
      const res = await fetch('/', {
        method: 'POST',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        body: encode({ 'form-name': 'membership', ...data }),
      });
      if (!res.ok) throw new Error(res.statusText);
      setStatus('done');
      e.target.reset();
    } catch {
      setStatus('error');
    }
  }

  return (
    <>
      <PageHeader title="Become a Member" subtitle="Stay connected to your Telugu roots and help our community in Hamburg grow." />
      <section className="section">
        <div className="container two-col">
          <div className="prose">
            <h2>Membership benefits</h2>
            <ul className="check-list">
              {BENEFITS.map((b) => <li key={b}>{b}</li>)}
            </ul>
            <p>
              Questions? Write to <a href={`mailto:${ORG.email}`}>{ORG.email}</a> or call{' '}
              <a href={ORG.phoneHref}>{ORG.phone}</a>.
            </p>
          </div>

          <div className="card form-card">
            {status === 'done' ? (
              <div className="form-success">
                <div className="highlight-icon">🙏</div>
                <h3>Thank you!</h3>
                <p>We’ve received your application and will be in touch soon.</p>
              </div>
            ) : (
              <form name="membership" method="POST" data-netlify="true" netlify-honeypot="bot-field" onSubmit={handleSubmit}>
                <input type="hidden" name="form-name" value="membership" />
                <p hidden><label>Don’t fill this out: <input name="bot-field" /></label></p>
                <label>Full name<input name="name" required autoComplete="name" /></label>
                <label>Email<input name="email" type="email" required autoComplete="email" /></label>
                <label>Phone number<input name="phone" type="tel" autoComplete="tel" /></label>
                <label>Address<input name="address" autoComplete="street-address" /></label>
                <label>Message (optional)<textarea name="message" rows="3" /></label>
                <button className="btn" type="submit" disabled={status === 'sending'}>
                  {status === 'sending' ? 'Sending…' : 'Submit application'}
                </button>
                {status === 'error' && (
                  <p className="form-error">Something went wrong. Please email us at {ORG.email}.</p>
                )}
              </form>
            )}
          </div>
        </div>
      </section>
    </>
  );
}
