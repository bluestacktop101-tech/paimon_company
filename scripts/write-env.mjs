import fs from "node:fs";

function parse(file) {
  const out = {};
  if (!fs.existsSync(file)) return out;
  for (const line of fs.readFileSync(file, "utf8").split(/\r?\n/)) {
    const match = line.match(/^([A-Z0-9_]+)=(.*)$/);
    if (!match) continue;
    let value = match[2].trim();
    if (
      (value.startsWith('"') && value.endsWith('"')) ||
      (value.startsWith("'") && value.endsWith("'"))
    ) {
      value = value.slice(1, -1);
    }
    out[match[1]] = value;
  }
  return out;
}

const env = {
  ...parse("d:/Myproject/Company/blockvora-company-site/.env"),
  ...parse("d:/Myproject/Company/blockvora-company-site/.env.local"),
};

const url = env.NEXT_PUBLIC_SUPABASE_URL || env.SUPABASE_URL || env.VITE_SUPABASE_URL;
const key =
  env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY ||
  env.SUPABASE_PUBLISHABLE_KEY ||
  env.VITE_SUPABASE_PUBLISHABLE_KEY;
const password = env.ADMIN_PASSWORD;
const secret = env.ADMIN_SESSION_SECRET;

if (!url || !key || !password || !secret) {
  console.error("Missing careers env values.");
  process.exit(1);
}

fs.writeFileSync(
  "d:/Myproject/Company/Paimon/.env.local",
  [
    `NEXT_PUBLIC_SUPABASE_URL=${url}`,
    `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY=${key}`,
    `ADMIN_PASSWORD=${password}`,
    `ADMIN_SESSION_SECRET=${secret}`,
    "",
  ].join("\n"),
);

console.log("wrote .env.local with supabase and admin keys");
