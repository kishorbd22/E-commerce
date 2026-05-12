import { Link } from 'react-router-dom';

export default function NotFoundPage() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-16 text-center">
      <h1 className="heading-font text-4xl">404</h1>
      <p className="mt-2 text-text-muted">Page not found.</p>
      <Link to="/" className="mt-4 inline-block rounded bg-accent px-5 py-2 text-white">Go Home</Link>
    </div>
  );
}
