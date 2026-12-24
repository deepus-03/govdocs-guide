import Link from "next/link";
import { notFound } from "next/navigation";
import { getDocument } from "@/lib/documents";

const REPO = "deepus-03/govdocs-guide";

export async function generateMetadata({ params }) {
  const { id } = await params;
  const doc = getDocument(id);
  return {   title: doc ? `How to download ${doc.name} | GovDocs Guide` : "Not found",
  description: doc ? `${doc.description} Official link and step-by-step guide.` : "", };
}

export default async function DocPage({ params }) {
  const { id } = await params;
  const doc = getDocument(id);
  if (!doc) notFound();

  const reportUrl =
    `https://github.com/${REPO}/issues/new?labels=broken-link` +
    `&title=${encodeURIComponent("Broken link: " + doc.name)}`;

  return (
    <main className="mx-auto max-w-3xl px-5 py-10">
      <Link href="/" className="text-sm text-slate-500 hover:text-slate-900">
        ← All documents
      </Link>

      <div className="mt-4 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
        <span className="text-xs font-medium uppercase tracking-wide text-indigo-600">
          {doc.category}
        </span>
        <h1 className="mt-1 text-3xl font-extrabold tracking-tight">{doc.name}</h1>
        <p className="mt-2 text-slate-600">{doc.description}</p>

        <p className="mt-4 inline-flex items-center gap-2 rounded-full bg-emerald-50 px-3 py-1 text-xs font-medium text-emerald-700">
          ✔ Official government link · last verified {doc.lastVerified}
        </p>

        <h2 className="mt-8 text-lg font-semibold">What you need</h2>
        <ul className="mt-3 space-y-2">
          {doc.needs.map((n) => (
            <li key={n} className="flex gap-2 text-slate-700">
              <span className="text-emerald-600">✓</span> {n}
            </li>
          ))}
        </ul>

        <h2 className="mt-8 text-lg font-semibold">Steps</h2>
        <ol className="mt-3 space-y-4">
          {doc.steps.map((s, i) => (
            <li key={s} className="flex gap-3">
              <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-indigo-600 text-sm font-semibold text-white">
                {i + 1}
              </span>
              <span className="pt-0.5 text-slate-700">{s}</span>
            </li>
          ))}
        </ol>

        <a
          href={doc.officialUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-8 flex items-center justify-center gap-2 rounded-xl bg-indigo-600 px-6 py-4 font-semibold text-white shadow-sm transition hover:bg-indigo-700"
        >
          Go to Official Website ↗
        </a>
        <p className="mt-2 text-center text-xs text-slate-500">
          Opens {new URL(doc.officialUrl).hostname}
        </p>
      </div>

      <p className="mt-6 text-center text-sm text-slate-500">
        Link not working?{" "}
        <a
          className="underline hover:text-slate-900"
          href={reportUrl}
          target="_blank"
          rel="noopener noreferrer"
        >
          Report it
        </a>
      </p>
    </main>
  );
}