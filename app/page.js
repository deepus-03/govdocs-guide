import DocBrowser from "@/components/DocBrowser";
import { getAllDocuments } from "@/lib/documents";

export default function Home() {
  const docs = getAllDocuments();
  return (
    <main className="max-w-3xl mx-auto p-6">
      <h1 className="text-3xl font-bold mb-2">GovDocs Guide</h1>
      <p className="mb-6 text-gray-600">
        Find the official government website for your important documents, with simple steps.
      </p>
      <DocBrowser docs={docs} />
      <footer className="mt-12 text-xs text-gray-500">
        Not affiliated with the Government of India. We never collect your documents or personal details.
      </footer>
    </main>
  );
}
<a href="/privacy" className="underline">Privacy</a>