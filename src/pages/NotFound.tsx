import { Link } from 'react-router';
import { PageHeader } from '../components/PageHeader';
import { useSeo } from '../hooks/useSeo';

export default function NotFound() {
  useSeo({ title: 'Page not found', description: 'The page you were looking for could not be found.' });
  return (
    <>
      <PageHeader title="Page not found" intro="Sorry, we couldn’t find that page." />
      <section className="section">
        <div className="container" style={{ textAlign: 'center' }}>
          <Link to="/shop" className="btn btn--red">Browse the collection</Link>
        </div>
      </section>
    </>
  );
}
