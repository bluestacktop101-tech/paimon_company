import type { Metadata } from "next";
import { ContactForm } from "@/components/ContactForm";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Contact Paimon Finance Tech for protocol engineering, infrastructure, and security reports.",
};

export default function ContactPage() {
  return (
    <>
      <section className="page-hero">
        <div className="wrap" data-reveal>
          <p className="kicker">Contact</p>
          <h1>Talk to the engineering team.</h1>
          <p className="lead">
            Use this page for protocol, infrastructure, documentation, and
            security conversations. Product access, subscriptions, and investor
            support stay on paimon.finance.
          </p>
        </div>
      </section>

      <section className="section" style={{ paddingTop: 12 }}>
        <div className="wrap contact-grid">
          <div className="panel" data-reveal>
            <div className="channel">
              <strong>Website</strong>
              <a href={site.url}>{site.domain}</a>
            </div>
            <div className="channel">
              <strong>Email</strong>
              <a href={`mailto:${site.email}`}>{site.email}</a>
            </div>
            <div className="channel">
              <strong>Security</strong>
              <a href={`mailto:${site.securityEmail}`}>{site.securityEmail}</a>
            </div>
            <div className="channel">
              <strong>GitHub</strong>
              <a href={site.githubUrl}>{site.githubLabel}</a>
            </div>
            <div className="channel">
              <strong>Product</strong>
              <a href={site.productUrl}>paimon.finance</a>
            </div>
            <div className="channel">
              <strong>Docs</strong>
              <a href={site.docsUrl}>Protocol documentation</a>
            </div>
            <div className="channel">
              <strong>X</strong>
              <a href={site.xUrl}>@Paimon_Finance</a>
            </div>
            <p className="note">
              For product questions, eligibility, or account support, start at
              the Paimon Finance contact page.
            </p>
          </div>
          <ContactForm />
        </div>
      </section>
    </>
  );
}
