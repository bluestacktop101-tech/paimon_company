import Link from "next/link";

export default function NotFound() {
  return (
    <section className="page-hero">
      <div className="wrap" data-reveal>
        <p className="kicker">404</p>
        <h1>This page is not on the map.</h1>
        <p className="lead">The address may have moved, or the link is incomplete.</p>
        <div className="hero-actions">
          <Link href="/" className="btn btn-primary">
            Back to home
          </Link>
        </div>
      </div>
    </section>
  );
}
