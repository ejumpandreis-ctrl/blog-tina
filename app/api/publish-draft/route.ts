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

  function isEmptyRichText(value: unknown) {
    if (value === undefined || value === null || value === "") return true;
    if (Array.isArray(value)) return value.length === 0;
    if (typeof value === "object" && value !== null && "children" in value) {
      return !Array.isArray((value as { children?: unknown }).children) || (value as { children: unknown[] }).children.length === 0;
    }
    return false;
  }

  function mergeBlocks(existing: unknown, submitted: unknown) {
    if (!Array.isArray(submitted)) return existing;
    const existingBlocks = Array.isArray(existing) ? existing : [];
    return submitted.map((block, index) => {
      if (!block || typeof block !== "object") return block;
      const current = block as Record<string, unknown>;
      const previous = existingBlocks[index] as Record<string, unknown> | undefined;
      if (current._template === "richText" && isEmptyRichText(current.content)) {
        return { ...previous, ...current, content: previous?.content ?? "" };
      }
      return { ...previous, ...current };
    });
  }

export function OPTIONS() {
  return new NextResponse(null, { status: 204, headers: corsHeaders() });
}

export async function POST(request: NextRequest) {
  const values = await request.json();
  const slug = typeof values.slug === "string" ? values.slug : "";
  if (!/^[a-z0-9_-]+$/i.test(slug)) return NextResponse.json({ error: "Slug invalid." }, { status: 400, headers: corsHeaders() });

  const draftsDirectory = path.join(process.cwd(), "content", "drafts", "pages");
  const draftFiles = await fs.readdir(draftsDirectory).catch(() => []);
  let draftData: Record<string, unknown> = {};
  let draftContent = "";
  let draftPath: string | null = null;
  for (const filename of draftFiles.filter((name) => name.endsWith(".mdx"))) {
    const source = await fs.readFile(path.join(draftsDirectory, filename), "utf8");
    const parsed = matter(source);
    if (filename.replace(/\.mdx$/, "") === slug || parsed.data.slug === slug) {
      draftData = parsed.data;
      draftContent = parsed.content;
      draftPath = path.join(draftsDirectory, filename);
      break;
    }
  }

    const { body, blocks: submittedBlocks, previewSlug: _previewSlug, previewAction: _previewAction, viewAction: _viewAction, _collection, _template, ...submittedValues } = values;
  const frontmatter = { ...draftData, ...submittedValues, published: true };
    const mergedBlocks = mergeBlocks(draftData.blocks, submittedBlocks);
    if (mergedBlocks) frontmatter.blocks = mergedBlocks;
  delete frontmatter.previewSlug;
  delete frontmatter.previewAction;
  delete frontmatter.viewAction;
  delete frontmatter._collection;
  delete frontmatter._template;
  const outputBody = typeof body === "string" ? body : draftContent;
  const output = matter.stringify(outputBody, frontmatter);
  const pagesDirectory = path.join(process.cwd(), "content", "pages");
  await fs.mkdir(pagesDirectory, { recursive: true });
  await fs.writeFile(path.join(pagesDirectory, `${slug}.mdx`), output, "utf8");
  if (draftPath) {
    setTimeout(() => fs.unlink(draftPath!).catch(() => undefined), 3000);
  }
  return NextResponse.json({ ok: true, path: `content/pages/${slug}.mdx` }, { headers: corsHeaders() });
}