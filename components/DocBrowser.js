"use client";
import { useState } from "react";
import Link from "next/link";

const ICONS = {
  Identity: "🪪",
  Tax: "🧾",
  Vehicle: "🚗",
  Travel: "✈️",
  Employment: "💼",
  Education: "🎓",
};

export default function DocBrowser({ docs }) {
  const [q, setQ] = useState("");
  const [cat, setCat] = useState("All");

  const categories = ["All", ...new Set(docs.map((d) => d.category))];
  const filtered = docs.filter((d) => {
    const matchCat = cat === "All" || d.category === cat;
    const matchQ = (d.name + " " + d.description).toLowerCase().includes(q.toLowerCase());
    return matchCat && matchQ;
  });

  return (
    <div>
      <div className="-mt-2">
        <input
          value={q}
          onChange={(e) => setQ(e.target.value)}
          placeholder="Search a document, e.g. PAN, Aadhaar, Passport..."
          className="w-full rounded-2xl border border-slate-200 bg-white px-5 py-4 text-base shadow-sm outline-none transition focus:border-indigo-500 focus:ring-4 focus:ring-indigo-100"
        />
      </div>

      <div className="mt-5 flex flex-wrap gap-2">
        {categories.map((c) => (
          <button
            key={c}
            onClick={() => setCat(c)}
            className={`rounded-full border px-4 py-1.5 text-sm font-medium transition ${
              cat === c
                ? "border-indigo-600 bg-indigo-600 text-white"
                : "border-slate-200 bg-white text-slate-700 hover:border-indigo-300"
            }`}
          >
            {c}
          </button>
        ))}
      </div>

      <p className="mt-6 text-sm text-slate-500">
        {filtered.length} document{filtered.length === 1 ? "" : "s"}
      </p>

      <div className="mt-3 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {filtered.map((d) => (
          <Link
            key={d.id}
            href={`/documents/${d.id}`}
            className="group rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition hover:-translate-y-0.5 hover:border-indigo-300 hover:shadow-md"
          >
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-indigo-50 text-2xl">
              {ICONS[d.category] || "📄"}
            </div>
            <p className="mt-4 text-xs font-medium uppercase tracking-wide text-indigo-600">
              {d.category}
            </p>
            <h2 className="mt-1 font-semibold text-slate-900">{d.name}</h2>
            <p className="mt-1 text-sm text-slate-600">{d.description}</p>
            <p className="mt-4 text-sm font-medium text-indigo-600">
              View steps <span className="inline-block transition group-hover:translate-x-1">→</span>
            </p>
          </Link>
        ))}
      </div>

      {filtered.length === 0 && (
        <div className="mt-10 rounded-2xl border border-dashed border-slate-300 p-10 text-center text-slate-500">
          No documents found. Try another word.
        </div>
      )}
    </div>
  );
}