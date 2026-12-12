import { Link } from "react-router-dom";

// A missing route: the same quiet centered treatment the error and empty
// states use, with the site's rounded-full primary button.
export default function NotFound() {
  return (
    <div className="mx-auto max-w-shell px-6 py-24 text-center">
      <h1 className="text-3xl font-semibold">Page not found</h1>
      <p className="mt-3 text-muted">Nothing here.</p>
      <Link
        to="/"
        className="mt-8 inline-block rounded-full border border-ink bg-ink px-8 py-3 text-sm font-medium text-white transition-colors hover:bg-accent"
      >
        Back to home
      </Link>
    </div>
  );
}
