import Link from "next/link";
import { HeroFilm } from "@/components/HeroFilm";
import { capabilities, principles, site } from "@/lib/site";

export default function HomePage() {
  return (
    <>
      <section className="hero">
        <HeroFilm />
        <div className="hero-copy">
          <p className="eyebrow">Paimon Finance Tech</p>
          <h1>The team that builds Paimon Finance.</h1>
          <p className="lead">
            We develop, enhance, and expand Paimon Finance blockchain products
            and infrastructure — smart contracts, RWA tokenization, and the
            systems that keep the protocol secure and scalable.
          </p>
          <div className="hero-actions">
            <Link href="/capabilities" className="btn btn-accent" data-magnetic>
              Explore capabilities
            </Link>
            <Link href="/protocol" className="btn btn-outline-light" data-magnetic>
              View protocol work
            </Link>
          </div>
        </div>
        <div className="scroll-cue">
          Scroll to explore
          <i />
        </div>
      </section>

      <section className="section">
        <div className="wrap mission" data-reveal>
          <div>
            <p className="kicker">Mission</p>
            <h2>Advance the product ecosystem.</h2>
          </div>
          <blockquote>
            Continuous protocol development, security improvements,
            infrastructure optimization, and new financial technology for Paimon
            Finance.
          </blockquote>
        </div>
      </section>

      <section className="section" style={{ paddingTop: 0 }}>
        <div className="wrap">
          <div className="section-head" data-reveal>
            <div>
              <p className="kicker">Capabilities</p>
              <h2>Five disciplines. One protocol stack.</h2>
            </div>
            <p>
              The team specializes in smart contract engineering, DeFi, real-world
              asset tokenization, digital asset management, and scalable
              blockchain architecture.
            </p>
          </div>
          <div className="cap-list">
            {capabilities.map((item, index) => (
              <article
                className="cap-row"
                key={item.id}
                data-reveal
                style={{ ["--d" as string]: `${index * 0.06}s` }}
              >
                <div className="index">{item.index}</div>
                <h3>{item.title}</h3>
                <p>{item.summary}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section band">
        <div className="wrap">
          <div className="section-head" data-reveal>
            <div>
              <p className="kicker">Protocol</p>
              <h2>Infrastructure behind the products.</h2>
            </div>
            <p>
              Paimon Finance products share issuance, compliance, reputation, and
              treasury rails. Engineering work is aimed at making those rails
              reusable as the catalog grows.
            </p>
          </div>
          <div className="work-list">
            <article className="work-row" data-reveal>
              <div className="index">01</div>
              <h3>ERC-4626 vault</h3>
              <p>
                Share accounting, NAV, and redemption channels for tokenized
                private-credit exposure.
              </p>
            </article>
            <article className="work-row" data-reveal style={{ ["--d" as string]: "0.06s" }}>
              <div className="index">02</div>
              <h3>Issuance and settlement</h3>
              <p>
                Drop mechanics, claim flows, and published terms for tokenized
                private-market deals.
              </p>
            </article>
            <article className="work-row" data-reveal style={{ ["--d" as string]: "0.12s" }}>
              <div className="index">03</div>
              <h3>Two-token design</h3>
              <p>
                Permissioned settlement tokens paired with a DeFi-transferable
                mirror, linked by a bridge invariant.
              </p>
            </article>
          </div>
          <div style={{ marginTop: 32 }} data-reveal>
            <Link href="/protocol" className="btn btn-outline-light" data-magnetic>
              Read the protocol map
            </Link>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <div className="section-head" data-reveal>
            <div>
              <p className="kicker">Principles</p>
              <h2>How the systems are designed.</h2>
            </div>
            <p>
              Product rules are treated as engineering constraints: liquidity,
              compliance, observability, and security are specified in the
              protocol rather than left to operations alone.
            </p>
          </div>
          <div className="principle-list">
            {principles.map((item, index) => (
              <article
                className="principle-row"
                key={item.title}
                data-reveal
                style={{ ["--d" as string]: `${index * 0.05}s` }}
              >
                <div className="index">{String(index + 1).padStart(2, "0")}</div>
                <h3>{item.title}</h3>
                <p>{item.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section" style={{ paddingTop: 0 }}>
        <div className="wrap cta-band" data-reveal>
          <div>
            <h2>Work with the engineering team.</h2>
            <p>
              Protocol questions, infrastructure partnerships, and security
              reports. Product access stays on paimon.finance.
            </p>
          </div>
          <div className="hero-actions">
            <Link href="/contact" className="btn btn-primary" data-magnetic>
              Contact engineering
            </Link>
            <a href={site.productUrl} className="btn btn-ghost" data-magnetic>
              Open Paimon Finance
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
