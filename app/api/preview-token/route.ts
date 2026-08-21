import { NextRequest, NextResponse } from "next/server";
import { getDraftPage } from "@/lib/content";
import { createPreviewToken, usesStaticToken } from "@/lib/preview";

export async function GET(request: NextRequest) {
  const slug = request.nextUrl.searchParams.get("slug");
  if (!slug || !/^[a-z0-9_-]+$/i.test(slug)) return NextResponse.json({ error: "Slug invalid." }, { status: 400 });
  try {
    const page = getDraftPage(slug);
    if (!page) return NextResponse.json({ error: "Draftul nu există." }, { status: 404 });
    const token = createPreviewToken(slug);
    return NextResponse.json({ url: `${request.nextUrl.origin}/preview/${encodeURIComponent(slug)}?token=${encodeURIComponent(token)}`, expiresIn: usesStaticToken() ? null : 3600 });
  } catch {
    return NextResponse.json({ error: "Preview-ul nu este configurat." }, { status: 503 });
  }
}