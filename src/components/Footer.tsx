import Link from "next/link";
import { Logo } from "@/components/Logo";
import { site } from "@/lib/site";

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="wrap footer-grid">
        <div>
          <Link href="/" className="brand" style={{ marginBottom: 16 }}>
            <Logo className="brand-mark" />
            <span className="brand-text">
              <strong>Paimon Finance Tech</strong>
              <span>Engineering for Paimon Finance</span>
            </span>
          </Link>
          <p>
            The technology and engineering team that develops, secures, and
            expands Paimon Finance blockchain products and infrastructure.
          </p>
        </div>
        <div>
          <h2>Company</h2>
          <Link href="/about">About</Link>
          <Link href="/capabilities">Capabilities</Link>
          <Link href="/protocol">Protocol</Link>
          <Link href="/security">Security</Link>
          <Link href="/careers">Careers</Link>
          <Link href="/contact">Contact</Link>
        </div>
        <div>
          <h2>Paimon Finance</h2>
          <a href={site.productUrl}>Product site</a>
          <a href={site.docsUrl}>Protocol docs</a>
        </div>
        <div>
          <h2>Connect</h2>
          <a href={`mailto:${site.email}`}>{site.email}</a>
          <a href={`mailto:${site.securityEmail}`}>{site.securityEmail}</a>
          <a href={site.githubUrl}>GitHub</a>
          <a href={site.xUrl}>X / Twitter</a>
          <a href={site.telegramUrl}>Telegram</a>
        </div>
      </div>
      <div className="wrap legal">
        © {new Date().getFullYear()} Paimon Finance Tech. This site describes
        engineering work and protocol infrastructure. It is not an offer of
        securities or investment advice. Product terms and risk disclosures live
        on{" "}
        <a href={site.productUrl} style={{ display: "inline", color: "#fff" }}>
          paimon.finance
        </a>
        .
      </div>
    </footer>
  );
}
