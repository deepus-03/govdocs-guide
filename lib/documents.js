import docs from "@/data/documents.json";

const ALLOWED_SUFFIXES = [".gov.in", ".nic.in"];

export function isOfficialUrl(url) {
  try {
    const u = new URL(url);
    if (u.protocol !== "https:") return false;
    return ALLOWED_SUFFIXES.some((s) => u.hostname.endsWith(s));
  } catch {
    return false;
  }
}

// Only documents with a valid official link are ever served
const safeDocs = docs.filter((d) => isOfficialUrl(d.officialUrl));

export function getAllDocuments() {
  return safeDocs;
}

export function getDocument(id) {
  return safeDocs.find((d) => d.id === id) || null;
}

export function searchDocuments(q) {
  const term = q.trim().toLowerCase();
  if (!term) return safeDocs;
  return safeDocs.filter((d) =>
    [d.name, d.description, d.category, d.id].join(" ").toLowerCase().includes(term)
  );
}