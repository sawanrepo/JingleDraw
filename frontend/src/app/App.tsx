import { Link, Route, Routes } from 'react-router-dom';
import LandingPage from '../pages/LandingPage';

function NotFoundPage() {
  return (
    <section className="mx-auto max-w-2xl px-6 py-20 text-center">
      <p className="text-sm font-semibold uppercase tracking-widest text-cranberry-600">
        404
      </p>
      <h1 className="mt-3 font-display text-3xl font-semibold text-forest-950">
        Page not found
      </h1>
      <p className="mt-3 text-base text-forest-800">
        Check your event link or return to the home page.
      </p>
      <Link
        to="/"
        className="mt-6 inline-flex items-center rounded-full bg-forest-900 px-6 py-3 text-sm font-semibold text-cream-50 transition hover:bg-forest-800 focus:outline-none focus:ring-2 focus:ring-forest-700 focus:ring-offset-2"
      >
        Back to home
      </Link>
    </section>
  );
}

export default function App() {
  return (
    <div className="flex min-h-screen flex-col bg-cream-100 text-forest-950">
      <header className="border-b border-cream-300 bg-cream-50/90 backdrop-blur">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
          <Link
            to="/"
            className="flex items-center gap-2.5 text-forest-950 focus:outline-none focus:ring-2 focus:ring-forest-700 focus:ring-offset-2 rounded-md"
          >
            <span
              aria-hidden="true"
              className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-forest-900 text-sm font-bold text-cream-50"
            >
              S
            </span>
            <span className="font-display text-xl font-semibold tracking-tight">
              Secret Santa, Sorted
            </span>
          </Link>
          <span className="rounded-full border border-forest-900/15 bg-forest-100 px-3 py-1 text-xs font-medium text-forest-900">
            Privacy-first gift exchange
          </span>
        </div>
      </header>

      <main className="flex-1">
        <Routes>
          <Route path="/" element={<LandingPage />} />
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </main>

      <footer className="border-t border-cream-300 bg-cream-50 py-6">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-2 px-6 text-xs text-forest-800 sm:flex-row">
          <p>Secret Santa, Sorted — Private assignments, verified constraints, calm repairs.</p>
          <p>Supports up to 95 active participants per event.</p>
        </div>
      </footer>
    </div>
  );
}
