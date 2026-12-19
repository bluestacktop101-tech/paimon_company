import type { JobPosting } from "../types";
import backendEngineer from "./roles/backend-engineer";
import blockchainArchitect from "./roles/blockchain-architect";
import blockchainDeveloper from "./roles/blockchain-developer";
import blockchainEngineer from "./roles/blockchain-engineer";
import customerSupportCommunityManager from "./roles/customer-support-community-manager";
import dataAnalyst from "./roles/data-analyst";
import dataEngineer from "./roles/data-engineer";
import databaseArchitect from "./roles/database-architect";
import developerRelationsEngineer from "./roles/developer-relations-engineer";
import devopsEngineer from "./roles/devops-engineer";
import engineeringLeader from "./roles/engineering-leader";
import engineeringManager from "./roles/engineering-manager";
import frontendEngineerVue from "./roles/frontend-engineer-vue";
import frontendEngineer from "./roles/frontend-engineer";
import fullStackBlockchainEngineer from "./roles/full-stack-blockchain-engineer";
import fullStackEngineer from "./roles/full-stack-engineer";
import goBackendEngineer from "./roles/go-backend-engineer";
import javaBackendEngineer from "./roles/java-backend-engineer";
import leadDeveloper from "./roles/lead-developer";
import mobileDeveloper from "./roles/mobile-developer";
import productDesigner from "./roles/product-designer";
import productManager from "./roles/product-manager";
import projectManager from "./roles/project-manager";
import protocolEngineer from "./roles/protocol-engineer";
import qaEngineer from "./roles/qa-engineer";
import rdEngineer from "./roles/rd-engineer";
import rustBackendEngineer from "./roles/rust-backend-engineer";
import securityEngineer from "./roles/security-engineer";
import seniorBlockchainEngineer from "./roles/senior-blockchain-engineer";
import seniorProductDesigner from "./roles/senior-product-designer";
import smartContractAuditor from "./roles/smart-contract-auditor";
import smartContractEngineer from "./roles/smart-contract-engineer";
import staffSoftwareEngineer from "./roles/staff-software-engineer";
import techLead from "./roles/tech-lead";
import technicalArchitect from "./roles/technical-architect";

const catalog: JobPosting[] = [
  backendEngineer,
  blockchainArchitect,
  blockchainDeveloper,
  blockchainEngineer,
  customerSupportCommunityManager,
  dataAnalyst,
  dataEngineer,
  databaseArchitect,
  developerRelationsEngineer,
  devopsEngineer,
  engineeringLeader,
  engineeringManager,
  frontendEngineerVue,
  frontendEngineer,
  fullStackBlockchainEngineer,
  fullStackEngineer,
  goBackendEngineer,
  javaBackendEngineer,
  leadDeveloper,
  mobileDeveloper,
  productDesigner,
  productManager,
  projectManager,
  protocolEngineer,
  qaEngineer,
  rdEngineer,
  rustBackendEngineer,
  securityEngineer,
  seniorBlockchainEngineer,
  seniorProductDesigner,
  smartContractAuditor,
  smartContractEngineer,
  staffSoftwareEngineer,
  techLead,
  technicalArchitect,
];

function collectJobs(includeClosed: boolean): JobPosting[] {
  return catalog
    .filter((job) => includeClosed || job.open !== false)
    .sort((a, b) => (a.order ?? 100) - (b.order ?? 100) || a.title.localeCompare(b.title));
}

export const jobs: JobPosting[] = collectJobs(false);
export const allJobs: JobPosting[] = collectJobs(true);

export function getJob(slug: string) {
  return jobs.find((item) => item.slug === slug);
}

export function getAnyJob(slug: string) {
  return allJobs.find((item) => item.slug === slug);
}
