export const site = {
  name: "Paimon Finance Tech",
  shortName: "Paimon Labs",
  domain: "paimonlabs.tech",
  url: "https://www.paimonlabs.tech",
  productUrl: "https://www.paimon.finance",
  docsUrl: "https://paimon-finance.gitbook.io/paimon.finance",
  githubUrl: "https://github.com/paimonlabs-tech",
  githubLabel: "github.com/paimonlabs-tech",
  xUrl: "https://x.com/Paimon_Finance",
  telegramUrl: "https://t.me/paimon_rwa",
  email: "contact@paimonlabs.tech",
  securityEmail: "security@paimonlabs.tech",
  description:
    "Paimon Finance Tech is the technology and engineering team behind Paimon Finance. We design, secure, and scale the protocol, products, and infrastructure that bring private markets on-chain.",
};

export const nav = [
  { href: "/capabilities", label: "Capabilities" },
  { href: "/protocol", label: "Protocol" },
  { href: "/security", label: "Security" },
  { href: "/about", label: "About" },
  { href: "/careers", label: "Careers" },
] as const;

export const capabilities = [
  {
    id: "smart-contracts",
    index: "01",
    title: "Smart contract engineering",
    summary:
      "Production Solidity systems for issuance, vaults, settlement, and compliance — designed, tested, and maintained as protocol infrastructure.",
    points: [
      "ERC-4626 vaults, permissioned tokens, and settlement rails",
      "Foundry-based testing, invariant checks, and upgrade discipline",
      "Clear interfaces between product logic and operational controls",
    ],
  },
  {
    id: "defi",
    index: "02",
    title: "Decentralized finance",
    summary:
      "DeFi-native product mechanics that keep private-market exposure usable on-chain: liquidity design, staking, points, and secondary transfer.",
    points: [
      "Vault share accounting and redemption channels",
      "Launch, claim, and reputation systems",
      "Composable token designs for DeFi integration",
    ],
  },
  {
    id: "rwa",
    index: "03",
    title: "RWA tokenization",
    summary:
      "Tokenization architecture for private credit, fund interests, and private-company equity, with legal wrappers and on-chain transfer rules kept in their proper layers.",
    points: [
      "SPV and fund-interest issuance patterns",
      "Two-token compliance and DeFi mirror designs",
      "Distribution controls, waterfalls, and investor onboarding rails",
    ],
  },
  {
    id: "asset-management",
    index: "04",
    title: "Digital asset management",
    summary:
      "On-chain systems that represent managed portfolios, NAV, subscriptions, and redemptions with documented rules rather than informal promises.",
    points: [
      "Share issuance against reported net asset value",
      "Liquidity buffers, quotas, and redemption queues",
      "Treasury routing for fees and payouts",
    ],
  },
  {
    id: "architecture",
    index: "05",
    title: "Scalable blockchain architecture",
    summary:
      "Shared issuance, compliance, and reputation infrastructure so new products can launch without rebuilding the protocol from scratch.",
    points: [
      "Modular contracts for launch, KYC, and treasury",
      "BNB Chain deployment with a path to multi-chain expansion",
      "Indexing, monitoring, and operational tooling around mainnet",
    ],
  },
] as const;

export const principles = [
  {
    title: "Liquidity is a budget",
    body: "Instant exit is a finite resource with a cost. Redemption channels, fees, and quotas are engineered as first-class protocol rules.",
  },
  {
    title: "Compliance has its own layer",
    body: "Permissioned settlement and freely transferable DeFi exposure are different requirements. The architecture keeps them in separate token surfaces.",
  },
  {
    title: "Transparency over promise",
    body: "NAV, quotas, drop commitments, and settlement events are designed to be observable on-chain or through indexed protocol data.",
  },
  {
    title: "Security is continuous work",
    body: "Audits, access control, testing, and operational monitoring are part of shipping, not a one-time gate before launch.",
  },
] as const;

export const contracts = [
  { name: "PPT · Prime Vault", standard: "ERC-4626 share token", address: "0x8505c32631034A7cE8800239c08547e0434EdaD9" },
  { name: "pSPCX", standard: "EIP-3643 permissioned token", address: "0x6DC9a487bF8Fd047e41AB336003AE6e4FE602646" },
  { name: "xSPCX", standard: "Shadow ERC-20", address: "0x05353Dabf163Fb2fec87f9e0f00f94Eae4AC1631" },
  { name: "LaunchpadDrop V4", standard: "Issuance and settlement", address: "0xea088Af719F3238982823fa5eE1C1FaCb2E0e231" },
  { name: "PaimonBadge", standard: "Soulbound participation badges", address: "0x48e9a6846D9722599621aF8A6af0F23b0dB8184a" },
  { name: "PointsHubV2", standard: "On-chain reputation", address: "0x748560eaCcd4C01FC29b3B5b72d3b8C85B2B5017" },
  { name: "StakingModule", standard: "PPT staking", address: "0x80D9b50f4f1ECdd30CD61E400bf8B9b74eC8795f" },
] as const;
