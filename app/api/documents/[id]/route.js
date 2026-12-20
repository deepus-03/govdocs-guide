import { NextResponse } from "next/server";
import { getDocument } from "@/lib/documents";

export async function GET(request, { params }) {
  const { id } = await params;
  const doc = getDocument(id);
  if (!doc) return NextResponse.json({ error: "Not found" }, { status: 404 });
  return NextResponse.json(doc);
}