import Link from "next/link";
import { SiteFooter, SiteHeader } from "@/components/site-chrome";
import { getPosts } from "@/lib/content";

export const revalidate = 30;

export default function BlogPage() {
  const posts = getPosts();
  return <div className="site-shell"><SiteHeader /><main className="page-wrap"><section className="page-heading"><p className="eyebrow">arhivă</p><h1>Toate articolele</h1><p className="lead">Idei, ghiduri și note din jurnal.</p></section><div className="post-list">{posts.map((post, index) => <Link key={post.slug} href={`/blog/${post.slug}`} className="post-row"><div><div className="post-meta">{post.category && <span>{post.category}</span>}<small>{String(index + 1).padStart(2, "0")}</small></div><h2>{post.title}</h2><p>{post.excerpt}</p></div><time>{post.date ? new Date(post.date).toLocaleDateString("ro-RO") : ""} <b>→</b></time></Link>)}</div></main><SiteFooter /></div>;
}
