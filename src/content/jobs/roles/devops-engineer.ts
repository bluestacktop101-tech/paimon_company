import { defineJob } from "../shared";

export default defineJob({
  open: true,
  order: 60,
  slug: "devops-engineer",
  title: "Senior DevOps Engineer",
  department: "Engineering",
  team: "Infrastructure",
  location: "Remote",
  type: "Full-time / Part-time",
  stage: "Senior",
  summary:
    "Build dependable delivery and operational infrastructure for blockchain-connected services.",
  about:
    "Paimon Finance Tech is the technology and engineering team behind Paimon Finance. We design, secure, and scale the protocol, products, and infrastructure that bring private markets on-chain, including private credit, fund interests, and private-company equity. This role builds dependable delivery and operational infrastructure for blockchain-connected services.",
  responsibilities: [
    "Maintain CI/CD pipelines and deployment automation",
    "Manage infrastructure as code and environments",
    "Improve monitoring, alerting and service reliability",
    "Implement secure secrets and access management",
    "Support RPC and indexing service operations",
    "Develop backup and recovery practices",
    "Participate in incident response and operational reviews",
    "Partner with engineering teams on release readiness",
  ],
  requirements: [
    "5+ years in DevOps, SRE or infrastructure engineering",
    "Experience operating production cloud services",
    "Strong Linux, networking and container knowledge",
    "Experience with infrastructure as code and CI/CD",
    "Knowledge of observability and incident management",
    "Experience with secure access and secrets management",
    "Strong scripting and troubleshooting skills",
  ],
  niceToHave: [
    "Blockchain node or RPC operations",
    "Kubernetes and distributed service operations",
    "Disaster recovery exercises",
    "Financial infrastructure experience",
  ],
  techStack: ["Linux", "Docker", "Terraform", "CI/CD", "Cloud platforms", "Prometheus", "Grafana"],
  benefits: [
    "Opportunity to contribute to Paimon Finance from its foundational development stage",
    "Meaningful ownership of engineering decisions within your discipline",
    "Challenging work across RWA and distributed financial infrastructure",
    "Remote collaboration with a multidisciplinary engineering team",
    "Opportunities for long-term professional growth",
  ],
  hiringProcess: [
    "Application review",
    "Shortlisted candidates receive product documentation and technical evaluation details",
  ],
  howToApply: [
    "Updated CV or professional profile",
    "Portfolio or GitHub profile, where available",
    "Examples of previous work",
    "Availability and preferred engagement arrangement",
  ],
});
