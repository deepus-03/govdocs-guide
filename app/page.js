import DocBrowser from "@/components/DocBrowser";
import { getAllDocuments } from "@/lib/documents";

export default function Home() {
  const docs = getAllDocuments();
  return (
    <main>
      <section className="bg-gradient-to-b from-indigo-50 to-slate-50">
        <div className="mx-auto max-w-5xl px-5 pb-10 pt-14 text-center">
          <span className="rounded-full bg-indigo-100 px-3 py-1 text-xs font-medium text-indigo-700">
            ✔ Official .gov.in links only
          </span>
          <h1 className="mt-4 text-4xl font-extrabold tracking-tight text-slate-900 sm:text-5xl">
            Find your important documents,
            <br className="hidden sm:block" /> the safe way
          </h1>
          <p className="mx-auto mt-4 max-w-xl text-slate-600">
            Pick a document, follow the simple steps, and download it from the official
            government website. We never ask for your details.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-5xl px-5 pb-16">
        <DocBrowser docs={docs} />
      </section>
    </main>
  );
}