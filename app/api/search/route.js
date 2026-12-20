import { NextResponse } from "next/server";
import { searchDocuments } from "@/lib/documents";

export async function GET(request) {
  const q = request.nextUrl.searchParams.get("q") || "";
  const results = searchDocuments(q);
  return NextResponse.json({ query: q, count: results.length, documents: results });
}