import { Link } from "react-router-dom";

// The About page the header links to: a quiet brand story in the store's
// own type, the three service facts from the footer, and the shop CTA.
export default function About() {
  return (
    <div className="mx-auto max-w-shell px-6 py-16">
      <div className="mx-auto max-w-2xl">
        <p className="text-xs uppercase tracking-[0.25em] text-muted">
          About LIBAS
        </p>
        <h1 className="mt-4 text-4xl font-semibold leading-tight">
          Tradition, tailored for today.
        </h1>
        <p className="mt-5 leading-relaxed text-muted">
          LIBAS is an Eastern-wear label for men, women, and kids. Kurtas,
          kameez shalwar, lawn, and more, stitched and shipped across
          Pakistan, priced without the markup.
        </p>
        <p className="mt-4 leading-relaxed text-muted">
          The collection is small on purpose: a short list of pieces we can
          stand behind, restocked instead of rushed, so what you see on the
          shop page is what actually ships.
        </p>
      </div>

      <div className="mx-auto mt-12 grid max-w-3xl gap-3 sm:grid-cols-3">
        <div className="rounded border border-line bg-surface px-6 py-5 text-center">
          <p className="text-sm font-medium">Free shipping</p>
          <p className="mt-1 text-sm text-muted">On orders over Rs 5,000</p>
        </div>
        <div className="rounded border border-line bg-surface px-6 py-5 text-center">
          <p className="text-sm font-medium">Cash on delivery</p>
          <p className="mt-1 text-sm text-muted">Available across Pakistan</p>
        </div>
        <div className="rounded border border-line bg-surface px-6 py-5 text-center">
          <p className="text-sm font-medium">Nationwide delivery</p>
          <p className="mt-1 text-sm text-muted">Stitched and shipped locally</p>
        </div>
      </div>

      <div className="mt-12 text-center">
        <Link
          to="/shop"
          className="inline-block rounded-full border border-ink bg-ink px-8 py-3 text-sm font-medium text-white transition-colors hover:bg-accent"
        >
          Shop the collection
        </Link>
      </div>
    </div>
  );
}
