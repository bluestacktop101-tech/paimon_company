import type { Metadata } from "next";
import { contracts, site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Protocol",
  description:
    "The shared issuance, vault, compliance, and reputation infrastructure behind Paimon Finance products.",
};

export default function ProtocolPage() {
  return (
    <>
      <section className="page-hero">
        <div className="wrap" data-reveal>
          <p className="kicker">Protocol</p>
          <h1>Shared rails for private-market products.</h1>
          <p className="lead">
            Paimon Finance runs on BNB Chain. The engineering team maintains the
            contracts and supporting systems that issue assets, account for
            vault shares, settle launches, and keep compliance rules explicit.
          </p>
        </div>
      </section>

      <section className="section" style={{ paddingTop: 12 }}>
        <div className="wrap">
          <div className="section-head" data-reveal>
            <div>
              <p className="kicker">Live systems</p>
              <h2>What the stack is built to do.</h2>
            </div>
            <p>
              Public product documentation describes mechanism design in more
              detail. This page is the engineering map: the modules, their jobs,
              and how they fit together.
            </p>
          </div>

          <div className="detail-list">
            <article className="detail" data-reveal>
              <h2>Prime Vault</h2>
              <div>
                <p>
                  An ERC-4626 vault that issues share tokens against a managed
                  portfolio. Engineering work covers deposit and redeem
                  accounting, NAV updates, fee routing, and redemption channels
                  with documented timing and quotas.
                </p>
                <ul>
                  <li>Share issuance and vault accounting</li>
                  <li>Standard and emergency redemption paths</li>
                  <li>Keeper-managed operational controls</li>
                </ul>
              </div>
            </article>
            <article className="detail" data-reveal>
              <h2>Launchpad</h2>
              <div>
                <p>
                  Issuance infrastructure for tokenized private-market deals.
                  The launch system handles commitments, eligibility gates,
                  refund windows, and settlement into claimable positions.
                </p>
                <ul>
                  <li>Layered pricing and participation rules</li>
                  <li>Batch and Merkle claim settlement</li>
                  <li>Reusable drop flow for additional assets</li>
                </ul>
              </div>
            </article>
            <article className="detail" data-reveal>
              <h2>Compliance layer</h2>
              <div>
                <p>
                  Private-market assets often need both legal settlement rights
                  and DeFi transferability. The protocol separates those jobs
                  into a permissioned token and a freely transferable mirror,
                  linked by a bridge invariant.
                </p>
                <ul>
                  <li>EIP-3643 permissioned security wrapper</li>
                  <li>Shadow ERC-20 for secondary transfer</li>
                  <li>KYC aggregation that can add providers without rewriting core tokens</li>
                </ul>
              </div>
            </article>
            <article className="detail" data-reveal>
              <h2>Reputation and treasury</h2>
              <div>
                <p>
                  Participation is tracked with non-transferable points and
                  soulbound badges. Treasury contracts collect platform fees and
                  route redemption payouts under operational control.
                </p>
                <ul>
                  <li>Points aggregated from staking modules</li>
                  <li>Badges minted for drop participation</li>
                  <li>Fee collection and payout routing</li>
                </ul>
              </div>
            </article>
          </div>
        </div>
      </section>

      <section className="section" style={{ paddingTop: 0 }}>
        <div className="wrap">
          <div className="section-head" data-reveal>
            <div>
              <p className="kicker">Mainnet</p>
              <h2>User-facing contracts on BNB Chain.</h2>
            </div>
            <p>
              Addresses below are the public user-facing contracts listed in
              Paimon Finance documentation. Operational contracts remain under
              multisig and timelock control.
            </p>
          </div>
          <div className="table-wrap" data-reveal>
            <table>
              <thead>
                <tr>
                  <th>Contract</th>
                  <th>Role</th>
                  <th>Address</th>
                </tr>
              </thead>
              <tbody>
                {contracts.map((item) => (
                  <tr key={item.address}>
                    <td>{item.name}</td>
                    <td>{item.standard}</td>
                    <td>
                      <code>{item.address}</code>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="note">
            Source:{" "}
            <a href={site.docsUrl} style={{ color: "var(--accent)" }}>
              Paimon Finance protocol documentation
            </a>
            . Always verify live parameters on-chain before integrating.
          </p>
        </div>
      </section>
    </>
  );
}
