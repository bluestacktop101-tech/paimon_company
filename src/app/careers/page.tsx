import type { Metadata } from "next";
import Link from "next/link";
import { CareersBoard } from "@/components/CareersBoard";
import { jobs } from "@/content/careers";

export const metadata: Metadata = {
  title: "Careers",
  description:
    "Open roles at Paimon Finance Tech across protocol engineering, product, design, data, and operations.",
};

export default function CareersPage() {
  return (
    <>
      <section className="page-hero">
        <div className="wrap" data-reveal>
          <p className="kicker">Careers</p>
          <h1>Open roles at Paimon Finance Tech.</h1>
          <p className="lead">
            Remote roles for protocol engineering, plus leadership, product,
            design, data, and operations. {jobs.length} open roles.
          </p>
          <div className="hero-actions">
            <a href="#open-roles" className="btn btn-primary" data-magnetic>
              Browse open roles
            </a>
            <Link href="/apply" className="btn btn-ghost">
              Open application
            </Link>
          </div>
        </div>
      </section>

      <section className="section" id="open-roles" style={{ paddingTop: 12 }}>
        <div className="wrap">
          <div className="section-head" data-reveal>
            <div>
              <h2>Open roles</h2>
              <p>Filter by department, open a role for the full JD, then apply.</p>
            </div>
          </div>
          <CareersBoard jobs={jobs} />
        </div>
      </section>

      <section className="section" style={{ paddingTop: 0 }}>
        <div className="wrap cta-band" data-reveal>
          <div>
            <p className="kicker">Open application</p>
            <h2>Don’t see a matching role?</h2>
            <p>
              We review relevant profiles on an ongoing basis. Send a short
              introduction and links to work you’re proud of.
            </p>
          </div>
          <div className="hero-actions">
            <Link href="/apply" className="btn btn-primary" data-magnetic>
              Send your CV
            </Link>
            <Link href="/about" className="btn btn-ghost">
              Meet the team
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
