import Link from "next/link";

export default function NotFound() {
  return (
    <section className="mx-auto max-w-6xl px-4 py-24 text-center sm:px-6">
      <p className="font-display text-7xl text-gold">404</p>
      <h1 className="wide mt-8 text-4xl font-black uppercase sm:text-5xl">No table here.</h1>
      <p className="mx-auto mt-4 max-w-md text-ink-soft">We couldn’t find that page. Head back to the lobby and pick a game.</p>
      <Link
        href="/"
        className="brut press mt-9 inline-flex items-center rounded-full bg-gold px-7 py-3.5 font-extrabold text-ink"
      >
        Back to the lobby
      </Link>
    </section>
  );
}
