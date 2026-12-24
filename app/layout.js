import { Inter } from "next/font/google";
import Link from "next/link";
import "./globals.css";

const inter = Inter({ subsets: ["latin"] });

export const metadata = {
  metadataBase: new URL("https://govdocs-guide.vercel.app"),
  title: "GovDocs Guide: find official document links",
  description:
    "Find the official government website to download Aadhaar, PAN, Voter ID, Driving Licence, Passport and more, with simple steps.",
  openGraph: {
    title: "GovDocs Guide",
    description: "Official .gov.in links and simple steps for your important documents.",
    type: "website",
  },
};  

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className={`${inter.className} min-h-screen flex flex-col antialiased`}>
        <header className="sticky top-0 z-10 border-b border-slate-200 bg-white/80 backdrop-blur">
          <div className="mx-auto flex max-w-5xl items-center justify-between px-5 py-3">
            <Link href="/" className="flex items-center gap-2 font-bold text-slate-900">
              <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-indigo-600 text-white">
                G
              </span>
              GovDocs Guide
            </Link>
            <nav className="flex items-center gap-5 text-sm text-slate-600">
              <Link href="/privacy" className="hover:text-slate-900">Privacy</Link>
              <a
                href="https://github.com/deepus-03/govdocs-guide"
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-lg border border-slate-300 px-3 py-1.5 hover:bg-slate-100"
              >
                GitHub
              </a>
            </nav>
          </div>
        </header>

        <div className="flex-1">{children}</div>

        <footer className="border-t border-slate-200 bg-white">
          <div className="mx-auto max-w-5xl px-5 py-6 text-xs text-slate-500">
            Independent project. Not affiliated with the Government of India. We never collect
            your documents or personal details. Always check that the address ends in .gov.in.
          </div>
        </footer>
      </body>
    </html>
  );
}