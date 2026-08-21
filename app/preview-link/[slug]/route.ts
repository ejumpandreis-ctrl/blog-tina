import { NextRequest, NextResponse } from "next/server";
import { getDraftPage } from "@/lib/content";

export async function GET(request: NextRequest, { params }: { params: { slug: string } }) {
  if (!getDraftPage(params.slug)) return NextResponse.json({ error: "Draftul nu există." }, { status: 404 });
  const target = new URL(`/preview/${encodeURIComponent(params.slug)}`, request.nextUrl.origin);
  return NextResponse.redirect(target);
}