import { getAllDocuments } from "@/lib/documents";

const BASE = "https://govdocs-guide.vercel.app";

export default function sitemap() {
  const docs = getAllDocuments().map((d) => ({
    url: `${BASE}/documents/${d.id}`,
    lastModified: d.lastVerified,
  }));
  return [{ url: BASE, lastModified: new Date() }, { url: `${BASE}/privacy` }, ...docs];
}