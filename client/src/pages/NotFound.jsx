import { Link } from 'react-router-dom';
import Button from '../components/ui/Button.jsx';

export default function NotFound() {
  return (
    <section className="not-found">
      <div className="container">
        <div className="not-found__code">404</div>
        <h1>This page could not be found</h1>
        <p className="lead muted">
          The page you are looking for may have moved. Let us help you find the right place.
        </p>
        <div style={{ display: 'flex', gap: 12, justifyContent: 'center', flexWrap: 'wrap', marginTop: 26 }}>
          <Button to="/" arrow>
            Back to home
          </Button>
          <Link to="/contact" className="btn btn--outline">
            Contact us
          </Link>
        </div>
      </div>
    </section>
  );
}
