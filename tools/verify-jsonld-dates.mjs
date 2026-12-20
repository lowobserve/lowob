#!/usr/bin/env node
// Checks live article pages for date-only values in JSON-LD after the patch is deployed.
//   node scripts/verify-jsonld-dates.mjs https://lowob.com/research/a/ https://lowob.com/research/b/ ...
// With no URLs, it checks the first 25 /research/ URLs in https://lowob.com/sitemap.xml.

const FIELDS = ["datePublished", "dateModified", "dateCreated"];
let urls = process.argv.slice(2);

if (!urls.length) {
  const xml = await (await fetch("https://lowob.com/sitemap.xml")).text();
  urls = [...xml.matchAll(/<loc>([^<]+\/research\/[^<]+)<\/loc>/g)].map((m) => m[1]).slice(0, 25);
}

let bad = 0;
for (const url of urls) {
  const html = await (await fetch(url)).text();
  const blocks = [...html.matchAll(/<script[^>]*application\/ld\+json[^>]*>([\s\S]*?)<\/script>/gi)].map((m) => m[1]);
  const problems = [];
  for (const b of blocks) {
    for (const f of FIELDS) {
      for (const m of b.matchAll(new RegExp(`"${f}"\\s*:\\s*"([^"]+)"`, "g"))) {
        if (!/T\d{2}:\d{2}(:\d{2})?([+-]\d{2}:\d{2}|Z)$/.test(m[1])) problems.push(`${f}=${m[1]}`);
      }
    }
  }
  if (!blocks.length) problems.push("no JSON-LD found");
  console.log(`${problems.length ? "FAIL" : "ok  "}  ${url}${problems.length ? "  " + problems.join(", ") : ""}`);
  if (problems.length) bad++;
}
console.log(`\n${urls.length - bad} of ${urls.length} pages pass.`);
process.exit(bad ? 1 : 0);
