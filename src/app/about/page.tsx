import type { Metadata } from "next";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "About",
  description:
    "Paimon Finance Tech is the technology and engineering team behind Paimon Finance blockchain products and infrastructure.",
};

export default function AboutPage() {
  return (
    <>
      <section className="page-hero">
        <div className="wrap" data-reveal>
          <p className="kicker">About</p>
          <h1>A technology team for a financial protocol.</h1>
          <p className="lead">
            Paimon Finance Tech is a technology and engineering team focused on
            the development, enhancement, and expansion of Paimon Finance
            blockchain products and infrastructure.
          </p>
        </div>
      </section>

      <section className="section" style={{ paddingTop: 12 }}>
        <div className="wrap detail-list">
          <article className="detail" data-reveal>
            <h2>Who we are</h2>
            <div>
              <p>
                The team specializes in smart contract engineering,
                decentralized finance, real-world asset tokenization, digital
                asset management, and scalable blockchain architecture.
              </p>
              <p>
                Paimon Finance is the product and protocol users interact with
                on{" "}
                <a href={site.productUrl} style={{ color: "var(--accent)" }}>
                  paimon.finance
                </a>
                . Paimon Finance Tech is the engineering organization that
                builds and maintains the systems underneath those products.
              </p>
            </div>
          </article>
          <article className="detail" data-reveal>
            <h2>Mission</h2>
            <div>
              <p>
                Advance Paimon Finance’s product ecosystem through continuous
                protocol development, security improvements, infrastructure
                optimization, and new financial technology solutions.
              </p>
            </div>
          </article>
          <article className="detail" data-reveal>
            <h2>How we work</h2>
            <div>
              <ul className="plain-list">
                <li>Specify product rules as protocol constraints before writing contracts.</li>
                <li>Keep compliance, liquidity, and transferability as separate design problems.</li>
                <li>Ship shared infrastructure so new assets do not require a new stack.</li>
                <li>Treat audits, monitoring, and documentation as part of delivery.</li>
              </ul>
            </div>
          </article>
          <article className="detail" data-reveal>
            <h2>Public work</h2>
            <div>
              <p>
                Protocol design notes live in the Paimon Finance documentation.
                Contract repositories are published under the Paimon R&amp;D
                GitHub organization.
              </p>
              <ul className="plain-list">
                <li>
                  <a href={site.docsUrl} style={{ color: "var(--accent)" }}>
                    Protocol documentation
                  </a>
                </li>
                <li>
                  <a href={site.githubUrl} style={{ color: "var(--accent)" }}>
                    {site.githubLabel}
                  </a>
                </li>
                <li>
                  <a href={site.productUrl} style={{ color: "var(--accent)" }}>
                    Paimon Finance product site
                  </a>
                </li>
              </ul>
            </div>
          </article>
        </div>
      </section>
    </>
  );
}
