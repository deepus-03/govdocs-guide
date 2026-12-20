import fs from "node:fs";

const docs = JSON.parse(fs.readFileSync("data/documents.json", "utf8"));
const headers = { "User-Agent": "Mozilla/5.0 (GovDocsGuide link checker)" };

async function check(url) {
  try {
    let res = await fetch(url, { method: "HEAD", headers, redirect: "follow", signal: AbortSignal.timeout(20000) });
    if (res.status >= 400) {
      res = await fetch(url, { method: "GET", headers, redirect: "follow", signal: AbortSignal.timeout(20000) });
    }
    return res.status;
  } catch (e) {
    return "ERROR " + e.message;
  }
}

let broken = [];
for (const d of docs) {
  const status = await check(d.officialUrl);
  console.log(d.id, status);
  if (typeof status !== "number" || status >= 400) broken.push(`- ${d.name}: ${d.officialUrl} (${status})`);
}

if (broken.length) {
  fs.writeFileSync("broken.md", "These links failed the weekly check:\n\n" + broken.join("\n") +
    "\n\nSome govt sites block bots, so open each one manually before changing anything.");
  process.exit(1);
}