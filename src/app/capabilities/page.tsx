import type { Metadata } from "next";
import { capabilities } from "@/lib/site";

export const metadata: Metadata = {
  title: "Capabilities",
  description:
    "Smart contract engineering, DeFi, RWA tokenization, digital asset management, and scalable blockchain architecture.",
};

export default function CapabilitiesPage() {
  return (
    <>
      <section className="page-hero">
        <div className="wrap" data-reveal>
          <p className="kicker">Capabilities</p>
          <h1>Engineering across the full protocol surface.</h1>
          <p className="lead">
            Paimon Finance Tech covers the technical work required to design,
            launch, and operate on-chain financial products: contracts, market
            mechanics, asset representation, portfolio systems, and the
            architecture that holds them together.
          </p>
        </div>
      </section>

      <section className="section" style={{ paddingTop: 24 }}>
        <div className="wrap detail-list">
          {capabilities.map((item) => (
            <article className="detail" id={item.id} key={item.id} data-reveal>
              <div>
                <p className="kicker">{item.index}</p>
                <h2>{item.title}</h2>
              </div>
              <div>
                <p>{item.summary}</p>
                <ul>
                  {item.points.map((point) => (
                    <li key={point}>{point}</li>
                  ))}
                </ul>
              </div>
            </article>
          ))}
        </div>
      </section>
    </>
  );
}
