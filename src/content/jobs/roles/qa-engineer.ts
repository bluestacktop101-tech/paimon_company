import { defineJob } from "../shared";

export default defineJob({
  open: true,
  order: 80,
  slug: "qa-engineer",
  title: "Senior QA Engineer",
  department: "Engineering",
  team: "Quality",
  location: "Remote",
  type: "Full-time / Part-time",
  stage: "Senior",
  summary:
    "Own quality engineering practices across web applications, APIs and blockchain-integrated workflows.",
  about:
    "Paimon Finance Tech is the technology and engineering team behind Paimon Finance. We design, secure, and scale the protocol, products, and infrastructure that bring private markets on-chain, including private credit, fund interests, and private-company equity. This role owns quality engineering practices across web applications, APIs and blockchain-integrated workflows.",
  responsibilities: [
    "Design risk-based test strategies and test plans",
    "Build and maintain automated regression suites",
    "Validate API and user-facing behavior",
    "Test wallet and transaction lifecycle scenarios",
    "Investigate defects and document reproducible findings",
    "Integrate automated checks into CI pipelines",
    "Coordinate release readiness and regression testing",
    "Collaborate with engineers to improve testability",
  ],
  requirements: [
    "5+ years in software testing or quality engineering",
    "Experience building automated test suites",
    "Strong API and web application testing skills",
    "Experience with CI and test reporting",
    "Knowledge of test design and defect management",
    "Ability to debug distributed application behavior",
    "Strong communication and documentation skills",
  ],
  niceToHave: [
    "Blockchain transaction testing",
    "Financial workflow and reconciliation testing",
    "Performance and reliability testing",
    "Experience with contract test frameworks",
  ],
  techStack: ["Playwright", "API testing tools", "TypeScript", "Python", "CI/CD", "Foundry"],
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
