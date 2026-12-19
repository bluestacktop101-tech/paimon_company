import type { Metadata } from "next";
import Link from "next/link";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Security",
  description:
    "How Paimon Finance Tech approaches audits, access control, testing, and continuous protocol security.",
};

const practices = [
  {
    title: "Independent review",
    body: "Paimon Finance smart contracts have been audited by SlowMist and CertiK. Findings are tracked through remediation before and after deployment.",
  },
  {
    title: "Controlled privilege",
    body: "Operational contracts are managed under multisig and timelock. Privileged actions are separated from user-facing token flows.",
  },
  {
    title: "Tested changes",
    body: "Contract work is developed with Foundry. New modules are expected to carry unit coverage, scenario tests, and review against existing invariants.",
  },
  {
    title: "Observable state",
    body: "Quotas, NAV, redemption queues, and settlement events are designed to be inspectable on-chain or through indexed protocol data.",
  },
];

export default function SecurityPage() {
  return (
    <>
      <section className="page-hero">
        <div className="wrap" data-reveal>
          <p className="kicker">Security</p>
          <h1>Security is part of shipping the protocol.</h1>
          <p className="lead">
            Smart contract risk remains even after review. The engineering team
            treats audits, access control, testing, and monitoring as ongoing
            work around every product surface.
          </p>
        </div>
      </section>

      <section className="section" style={{ paddingTop: 12 }}>
        <div className="wrap principle-list">
          {practices.map((item, index) => (
            <article className="principle-row" key={item.title} data-reveal>
              <div className="index">{String(index + 1).padStart(2, "0")}</div>
              <h3>{item.title}</h3>
              <p>{item.body}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="section" style={{ paddingTop: 0 }}>
        <div className="wrap detail-list">
          <article className="detail" data-reveal>
            <h2>What we review</h2>
            <div>
              <p>
                Security work covers the contracts users touch and the
                operational systems around them: vault accounting, token
                permissions, launch settlement, upgrade paths, and key
                management.
              </p>
              <ul>
                <li>Authorization and role design</li>
                <li>Accounting, rounding, and share-price integrity</li>
                <li>Bridge and supply invariants across paired tokens</li>
                <li>Emergency controls, quotas, and pause behavior</li>
              </ul>
            </div>
          </article>
          <article className="detail" data-reveal>
            <h2>Disclosure</h2>
            <div>
              <p>
                If you believe you have found a vulnerability in Paimon Finance
                contracts or infrastructure, report it privately to the team.
                Please include the affected component, reproduction notes, and
                impact. Do not exploit the issue or access funds.
              </p>
              <p>
                Write to{" "}
                <a href={`mailto:${site.securityEmail}`} style={{ color: "var(--accent)" }}>
                  {site.securityEmail}
                </a>{" "}
                with the subject line “Security report”.
              </p>
              <Link href="/contact" className="btn btn-primary" data-magnetic>
                Contact the team
              </Link>
            </div>
          </article>
        </div>
      </section>
    </>
  );
}
