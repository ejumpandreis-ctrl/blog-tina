import fs from "fs/promises";
import path from "path";
import matter from "gray-matter";
import { NextRequest, NextResponse } from "next/server";

function corsHeaders() {
  return {
    "Access-Control-Allow-Origin": process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000",
    "Access-Control-Allow-Credentials": "true",
    "Access-Control-Allow-Headers": "Content-Type, Authorization",
    "Access-Control-Allow-Methods": "POST, OPTIONS",
  };
}

export function OPTIONS() {
  return new NextResponse(null, { status: 204, headers: corsHeaders() });
}

export async function POST(request: NextRequest) {
  const values = await request.json();
  const slug = typeof values.slug === "string" ? values.slug : "";
  if (!/^[a-z0-9_-]+$/i.test(slug)) return NextResponse.json({ error: "Slug invalid." }, { status: 400, headers: corsHeaders() });

  const publicPath = path.join(process.cwd(), "content", "pages", `${slug}.mdx`);
  const source = await fs.readFile(publicPath, "utf8").catch(() => "");
  if (!source) return NextResponse.json({ error: "Pagina publicată nu există." }, { status: 404, headers: corsHeaders() });

  const parsed = matter(source);
  const { viewAction: _viewAction, previewAction: _previewAction, previewSlug: _previewSlug, _collection, _template, ...submittedValues } = values;
  const frontmatter = { ...parsed.data, ...submittedValues, published: false };
  delete frontmatter.viewAction;
  delete frontmatter.previewAction;
  delete frontmatter.previewSlug;
  delete frontmatter._collection;
  delete frontmatter._template;

  const draftsDirectory = path.join(process.cwd(), "content", "drafts", "pages");
  await fs.mkdir(draftsDirectory, { recursive: true });
  await fs.writeFile(path.join(draftsDirectory, `${slug}.mdx`), matter.stringify(parsed.content, frontmatter), "utf8");
  setTimeout(() => fs.unlink(publicPath).catch(() => undefined), 3000);
  return NextResponse.json({ ok: true, path: `content/drafts/pages/${slug}.mdx` }, { headers: corsHeaders() });
}