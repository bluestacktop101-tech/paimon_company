import fs from "node:fs";
import path from "node:path";

const sourceDir = "d:/Myproject/Company/blockvora-company-site/src/content/jobs/roles";
const destDir = "d:/Myproject/Company/Paimon/src/content/jobs/roles";
const sqlSource = "d:/Myproject/Company/blockvora-company-site/supabase/migrations";
const sqlDest = "d:/Myproject/Company/Paimon/supabase/migrations";

const aboutFrom =
  "is a technology company focused on blockchain infrastructure, decentralized systems and intelligent software solutions. We are developing Luxvora, our proprietary real-world asset protocol designed to connect high-value physical assets with digital ownership infrastructure, fractional ownership and decentralized financial services.";
const aboutTo =
  "is the technology and engineering team behind Paimon Finance. We design, secure, and scale the protocol, products, and infrastructure that bring private markets on-chain, including private credit, fund interests, and private-company equity.";

function adapt(text) {
  return text
    .replaceAll(aboutFrom, aboutTo)
    .replaceAll("Blockvora", "Paimon Finance Tech")
    .replaceAll("Luxvora Protocol", "Paimon Protocol")
    .replaceAll("Luxvora", "Paimon Finance")
    .replaceAll("LUXV token", "protocol token")
    .replaceAll("LUXV", "Paimon")
    .replaceAll("hello@blockvora.org", "contact@paimon.finance")
    .replaceAll("Ethereum and Arbitrum", "BNB Chain")
    .replaceAll("Arbitrum", "BNB Chain")
    .replaceAll("open: false,", "open: true,");
}

function ident(file) {
  return file
    .replace(/\.ts$/, "")
    .replace(/-([a-z])/g, (_, letter) => letter.toUpperCase());
}

fs.mkdirSync(destDir, { recursive: true });
fs.mkdirSync(sqlDest, { recursive: true });

const files = fs
  .readdirSync(sourceDir)
  .filter((file) => file.endsWith(".ts"))
  .sort();

const roleFiles = [];
for (const file of files) {
  const raw = fs.readFileSync(path.join(sourceDir, file), "utf8");
  const next = adapt(raw);
  fs.writeFileSync(path.join(destDir, file), next);
  if (file !== "_template.ts") roleFiles.push(file);
}

const imports = roleFiles
  .map((file) => `import ${ident(file)} from "./roles/${file.replace(/\.ts$/, "")}";`)
  .join("\n");
const list = roleFiles.map((file) => `  ${ident(file)},`).join("\n");

fs.writeFileSync(
  "d:/Myproject/Company/Paimon/src/content/jobs/index.ts",
  `import type { JobPosting } from "../types";
${imports}

const catalog: JobPosting[] = [
${list}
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
`,
);

for (const file of fs.readdirSync(sqlSource)) {
  const raw = fs.readFileSync(path.join(sqlSource, file), "utf8");
  const next = raw
    .replaceAll("VITE_SUPABASE_URL", "NEXT_PUBLIC_SUPABASE_URL")
    .replaceAll(
      "https://supabase.com/dashboard/project/omdcyfewrmcqflfxopqz/sql/new",
      "the Supabase SQL editor for this project",
    );
  fs.writeFileSync(path.join(sqlDest, file), next);
}

const setup = [
  "20260906_create_career_applications.sql",
  "20261116_admin_candidates.sql",
  "20261116_application_signals.sql",
]
  .map((file) => fs.readFileSync(path.join(sqlDest, file), "utf8"))
  .join("\n\n");
fs.writeFileSync("d:/Myproject/Company/Paimon/supabase/setup.sql", setup);
fs.writeFileSync(
  "d:/Myproject/Company/Paimon/src/lib/setup-sql.ts",
  `export const setupSql = ${JSON.stringify(setup)};\n`,
);

const leftover = [];
for (const file of files) {
  const text = fs.readFileSync(path.join(destDir, file), "utf8");
  if (/Blockvora|Luxvora|LUXV|blockvora|hello@blockvora/i.test(text)) leftover.push(file);
}

console.log(`ported ${roleFiles.length} roles`);
if (leftover.length) {
  console.log("leftover company names:", leftover.join(", "));
  process.exitCode = 1;
}
