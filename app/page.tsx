import Link from "next/link";
import fs from "fs";
import path from "path";
import matter from "gray-matter";

export const revalidate = 30;

async function getPosts() {
  const postsDir = path.join(process.cwd(), "content/posts");
  
  if (!fs.existsSync(postsDir)) {
    return [];
  }
  
  const files = fs.readdirSync(postsDir);
  
  const posts = files
    .filter((file) => file.endsWith(".mdx"))
    .map((file) => {
      const filePath = path.join(postsDir, file);
      const fileContent = fs.readFileSync(filePath, "utf-8");
      const { data } = matter(fileContent);
      
      return {
        slug: file.replace(".mdx", ""),
        title: data.title || "Fără titlu",
        excerpt: data.excerpt || "",
        date: data.date || "",
        category: data.category || "",
        image: data.image || "",
      };
    })
    .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
  
  return posts;
}

export default async function HomePage() {
  const posts = await getPosts();

  return (
    <div style={{ minHeight: "100vh", background: "var(--bg)" }}>
      {/* Header - același cod ca la tine */}
      <header style={{ borderBottom: "1px solid var(--border)", padding: "2rem", display: "flex", justifyContent: "space-between", alignItems: "baseline", maxWidth: "900px", margin: "0 auto" }}>
        <div>
          <h1 style={{ fontFamily: "var(--font-display)", fontSize: "1.6rem", fontWeight: 700, letterSpacing: "-0.02em" }}>
            blog<span style={{ color: "var(--accent)" }}>.</span>
          </h1>
        </div>
        <nav style={{ display: "flex", gap: "2rem" }}>
          <Link href="/" style={{ fontSize: "0.8rem", letterSpacing: "0.12em", textTransform: "uppercase", color: "var(--text-muted)" }}>Acasă</Link>
          <Link href="/admin/index.html" style={{ fontSize: "0.8rem", letterSpacing: "0.12em", textTransform: "uppercase", color: "var(--accent)", opacity: 0.8 }}>Admin</Link>
        </nav>
      </header>

      {/* Hero */}
      <main style={{ maxWidth: "900px", margin: "0 auto", padding: "0 2rem" }}>
        <section style={{ padding: "5rem 0 4rem", borderBottom: "1px solid var(--border)" }}>
          <p style={{ fontSize: "0.75rem", letterSpacing: "0.2em", textTransform: "uppercase", color: "var(--accent)", marginBottom: "1.5rem" }}>— jurnal digital</p>
          <h2 style={{ fontFamily: "var(--font-display)", fontSize: "clamp(2.5rem, 6vw, 4.5rem)", lineHeight: 1.1, fontWeight: 700, letterSpacing: "-0.03em", maxWidth: "700px", marginBottom: "2rem" }}>
            Gânduri, cod<br /><em style={{ fontStyle: "italic", fontWeight: 400 }}>și alte lucruri</em>
          </h2>
          <p style={{ color: "var(--text-muted)", fontSize: "1rem", maxWidth: "460px", lineHeight: 1.7 }}>Un blog despre tehnologie, design și tot ce se întâmplă între ele. Scris în Română.</p>
        </section>

        {/* Posts list */}
        <section style={{ padding: "4rem 0" }}>
          <p style={{ fontSize: "0.72rem", letterSpacing: "0.18em", textTransform: "uppercase", color: "var(--text-dim)", marginBottom: "3rem" }}>Articole recente</p>

          {posts.length === 0 ? (
            <div style={{ padding: "4rem 0", color: "var(--text-muted)", fontSize: "0.9rem" }}>
              Niciun articol încă. Adaugă primul din <Link href="/admin/index.html" style={{ color: "var(--accent)" }}>panoul de administrare</Link>.
            </div>
          ) : (
            <div style={{ display: "flex", flexDirection: "column", gap: "0" }}>
              {posts.map((post, i) => (
                <Link key={post.slug} href={`/blog/${post.slug}`} style={{ display: "block" }}>
                  <article style={{ display: "grid", gridTemplateColumns: "1fr auto", alignItems: "start", padding: "2.5rem 0", borderBottom: "1px solid var(--border)", gap: "2rem", transition: "all 0.2s", cursor: "pointer" }}>
                    <div>
                      <div style={{ display: "flex", gap: "1rem", alignItems: "center", marginBottom: "0.75rem" }}>
                        {post.category && (
                          <span style={{ fontSize: "0.7rem", letterSpacing: "0.15em", textTransform: "uppercase", color: "var(--accent)", background: "var(--accent-dim)", padding: "0.2em 0.6em", borderRadius: "2px" }}>
                            {post.category}
                          </span>
                        )}
                        <span style={{ fontSize: "0.75rem", color: "var(--text-dim)", fontVariantNumeric: "tabular-nums" }}>
                          {String(i + 1).padStart(2, "0")}
                        </span>
                      </div>
                      <h3 style={{ fontFamily: "var(--font-display)", fontSize: "1.5rem", fontWeight: 700, lineHeight: 1.2, letterSpacing: "-0.02em", marginBottom: "0.75rem", color: "var(--text)" }}>
                        {post.title}
                      </h3>
                      {post.excerpt && (
                        <p style={{ color: "var(--text-muted)", fontSize: "0.9rem", lineHeight: 1.6, maxWidth: "520px" }}>
                          {post.excerpt}
                        </p>
                      )}
                    </div>
                    <div style={{ textAlign: "right", flexShrink: 0, paddingTop: "0.25rem" }}>
                      {post.date && (
                        <span style={{ fontSize: "0.75rem", color: "var(--text-dim)", display: "block", whiteSpace: "nowrap" }}>
                          {new Date(post.date).toLocaleDateString("ro-RO", { year: "numeric", month: "long", day: "numeric" })}
                        </span>
                      )}
                      <span style={{ fontSize: "1.2rem", color: "var(--accent)", display: "block", marginTop: "1rem" }}>→</span>
                    </div>
                  </article>
                </Link>
              ))}
            </div>
          )}
        </section>
      </main>

      {/* Footer */}
      <footer style={{ maxWidth: "900px", margin: "0 auto", padding: "3rem 2rem", borderTop: "1px solid var(--border)", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <span style={{ fontSize: "0.75rem", color: "var(--text-dim)", letterSpacing: "0.1em" }}>© {new Date().getFullYear()} — blog-tina</span>
        <span style={{ fontSize: "0.75rem", color: "var(--text-dim)" }}>
          Powered by <a href="https://tina.io" target="_blank" style={{ color: "var(--text-muted)" }}>TinaCMS</a> & <a href="https://nextjs.org" target="_blank" style={{ color: "var(--text-muted)" }}>Next.js</a>
        </span>
      </footer>
    </div>
  );
}