import fs from "node:fs";

const docs = JSON.parse(fs.readFileSync("data/documents.json", "utf8"));
const ok = (url) => {
  try {
    const u = new URL(url);
    return u.protocol === "https:" && (u.hostname.endsWith(".gov.in") || u.hostname.endsWith(".nic.in"));
  } catch { return false; }
};

let bad = 0;
const ids = new Set();
for (const d of docs) {
  if (ids.has(d.id)) { console.error(`Duplicate id: ${d.id}`); bad++; }
  ids.add(d.id);
  if (!ok(d.officialUrl)) { console.error(`Not an official link: ${d.id} -> ${d.officialUrl}`); bad++; }
  for (const f of ["id", "name", "category", "description", "officialUrl", "steps", "needs", "lastVerified"]) {
    if (!d[f]) { console.error(`Missing ${f} in ${d.id || "?"}`); bad++; }
  }
}
if (bad) process.exit(1);
console.log(`All ${docs.length} documents are valid.`);