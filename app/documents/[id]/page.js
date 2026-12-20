import { notFound } from "next/navigation";
import { getDocument } from "@/lib/documents";

const REPO = "deepus-03/govdocs-guide";

export default async function DocPage({ params }) {
  const { id } = await params;
  const doc = getDocument(id);
  if (!doc) notFound();

  const reportUrl =
    `https://github.com/${REPO}/issues/new?labels=broken-link` +
    `&title=${encodeURIComponent("Broken link: " + doc.name)}`;

  return (
    <main className="max-w-2xl mx-auto p-6">
      <a href="/" className="text-sm underline">← Back</a>
      <h1 className="text-2xl font-bold mt-4">{doc.name}</h1>
      <p className="text-green-700 text-sm mt-1">
        ✔ Official govt link · last verified {doc.lastVerified}
      </p>
      <p className="mt-4">{doc.description}</p>

      <h2 className="font-semibold mt-6">What you need</h2>
      <ul className="list-disc ml-6">{doc.needs.map((n) => <li key={n}>{n}</li>)}</ul>

      <h2 className="font-semibold mt-6">Steps</h2>
      <ol className="list-decimal ml-6 space-y-1">{doc.steps.map((s) => <li key={s}>{s}</li>)}</ol>

      <a
        href={doc.officialUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="inline-block mt-8 bg-blue-600 text-white px-5 py-3 rounded-lg"
      >
        Go to Official Website ↗
      </a>
      <p className="text-xs text-gray-500 mt-2">Opens {new URL(doc.officialUrl).hostname}</p>

      <p className="mt-8 text-sm">
        Link not working? <a className="underline" href={reportUrl} target="_blank" rel="noopener noreferrer">Report it</a>
      </p>
    </main>
  );
}