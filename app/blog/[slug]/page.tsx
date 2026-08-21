import Link from "next/link";
import { notFound } from "next/navigation";
import { SiteFooter, SiteHeader } from "@/components/site-chrome";
import fs from "fs";
import path from "path";
import matter from "gray-matter";

export function generateStaticParams() {
  const postsDir = path.join(process.cwd(), "content/posts");
  if (!fs.existsSync(postsDir)) return [];
  return fs.readdirSync(postsDir).filter((file) => file.endsWith(".mdx")).map((file) => ({ slug: file.replace(/\.mdx$/, "") }));
}

export const revalidate = 30;

export default function BlogPostPage({ params }: { params: { slug: string } }) {
  const filePath = path.join(process.cwd(), "content/posts", `${params.slug}.mdx`);
  if (!fs.existsSync(filePath)) notFound();
  const { data, content } = matter(fs.readFileSync(filePath, "utf8"));
  return <div className="site-shell"><SiteHeader /><main className="page-wrap"><article className="content-page"><div className="post-meta">{data.category && <span>{data.category}</span>}{data.date && <time>{new Date(data.date).toLocaleDateString("ro-RO")}</time>}</div><h1>{data.title || "Fără titlu"}</h1>{data.excerpt && <p className="lead">{data.excerpt}</p>}<div className="prose">{content.split("\n\n").map((paragraph, index) => paragraph.trim() && <p key={index}>{paragraph}</p>)}</div><Link href="/blog" className="text-link">← Înapoi la articole</Link></article></main><SiteFooter /></div>;
}
