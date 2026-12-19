import fs from "node:fs";

const rolesDir = "d:/Myproject/Company/Paimon/src/content/jobs/roles";
const slugs = fs
  .readdirSync(rolesDir)
  .filter((file) => file.endsWith(".ts") && file !== "_template.ts")
  .map((file) => {
    const text = fs.readFileSync(`${rolesDir}/${file}`, "utf8");
    const match = text.match(/slug:\s*"([^"]+)"/);
    return match?.[1];
  })
  .filter(Boolean);

const urls = [
  "/",
  "/capabilities",
  "/protocol",
  "/security",
  "/about",
  "/careers",
  "/apply",
  "/contact",
  ...slugs.map((slug) => `/careers/${slug}`),
];

const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls.map((path) => `  <url><loc>https://www.paimonlabs.tech${path}</loc></url>`).join("\n")}
</urlset>
`;

fs.writeFileSync("d:/Myproject/Company/Paimon/public/sitemap.xml", xml);
console.log(`sitemap ${urls.length} urls`);
