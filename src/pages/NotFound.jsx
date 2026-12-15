import { Link } from 'react-router-dom';
import { PageHeader } from '../components/Media.jsx';

export default function NotFound() {
  return (
    <>
      <PageHeader title="Page not found" subtitle="The page you’re looking for doesn’t exist." />
      <section className="section center">
        <Link to="/" className="btn">Back to home</Link>
      </section>
    </>
  );
}
