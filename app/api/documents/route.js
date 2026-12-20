import { NextResponse } from "next/server";
import { getAllDocuments } from "@/lib/documents";

export async function GET(request) {
  const category = request.nextUrl.searchParams.get("category");
  let list = getAllDocuments();
  if (category) {
    list = list.filter((d) => d.category.toLowerCase() === category.toLowerCase());
  }
  return NextResponse.json({ count: list.length, documents: list });
}