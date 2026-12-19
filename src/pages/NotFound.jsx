import { Link } from 'react-router-dom';

export default function NotFound() {
  return (
    <div className="container-x grid place-items-center py-28 text-center">
      <p className="font-display text-8xl font-bold text-maroon-100">404</p>
      <h1 className="-mt-4 text-3xl font-semibold text-maroon-800">This page has slipped away</h1>
      <p className="mt-2 text-sm text-ink/60">The page you’re looking for doesn’t exist or may have moved.</p>
      <Link to="/" className="btn-primary mt-7">Back to Home</Link>
    </div>
  );
}
