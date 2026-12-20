"use client";
import { useState } from "react";
import Link from "next/link";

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
      <input
        value={q}
        onChange={(e) => setQ(e.target.value)}
        placeholder="Search a document (e.g. PAN, Aadhaar)..."
        className="w-full border rounded-lg p-3 mb-4"
      />
      <div className="flex gap-2 flex-wrap mb-6">
        {categories.map((c) => (
          <button
            key={c}
            onClick={() => setCat(c)}
            className={`px-3 py-1 rounded-full border ${cat === c ? "bg-black text-white" : ""}`}
          >
            {c}
          </button>
        ))}
      </div>
      <div className="grid gap-4 sm:grid-cols-2">
        {filtered.map((d) => (
          <Link key={d.id} href={`/documents/${d.id}`} className="border rounded-xl p-4 hover:shadow">
            <p className="text-xs text-gray-500">{d.category}</p>
            <h2 className="font-semibold">{d.name}</h2>
            <p className="text-sm text-gray-600">{d.description}</p>
          </Link>
        ))}
        {filtered.length === 0 && <p>No documents found.</p>}
      </div>
    </div>
  );
}