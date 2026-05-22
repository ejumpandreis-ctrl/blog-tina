import Link from "next/link";
import fs from "fs";
import path from "path";
import matter from "gray-matter";
import { notFound } from "next/navigation";

// Funcție pentru a obține toate articolele (pentru generateStaticParams)
export async function generateStaticParams() {
  const postsDir = path.join(process.cwd(), "content/posts");
  
  if (!fs.existsSync(postsDir)) {
    return [];
  }
  
  const files = fs.readdirSync(postsDir);
  
  return files
    .filter((file) => file.endsWith(".mdx"))
    .map((file) => ({
      slug: file.replace(".mdx", ""),
    }));
}

// Funcție pentru a obține un articol după slug
async function getPost(slug: string) {
  const filePath = path.join(process.cwd(), "content/posts", `${slug}.mdx`);
  
  if (!fs.existsSync(filePath)) {
    return null;
  }
  
  const fileContent = fs.readFileSync(filePath, "utf-8");
  const { data, content } = matter(fileContent);
  
  return {
    slug,
    title: data.title || "Fără titlu",
    excerpt: data.excerpt || "",
    date: data.date || "",
    category: data.category || "",
    image: data.image || "",
    content,
  };
}

export default async function BlogPostPage({ params }: { params: { slug: string } }) {
  const post = await getPost(params.slug);
  
  if (!post) {
    notFound();
  }
  
  return (
    <div style={{ minHeight: "100vh", background: "var(--bg)" }}>
      {/* Header */}
      <header
        style={{
          borderBottom: "1px solid var(--border)",
          padding: "2rem",
          display: "flex",
          justifyContent: "space-between",
          alignItems: "baseline",
          maxWidth: "900px",
          margin: "0 auto",
        }}
      >
        <div>
          <h1
            style={{
              fontFamily: "var(--font-display)",
              fontSize: "1.6rem",
              fontWeight: 700,
              letterSpacing: "-0.02em",
            }}
          >
            blog<span style={{ color: "var(--accent)" }}>.</span>
          </h1>
        </div>
        <nav style={{ display: "flex", gap: "2rem" }}>
          <Link
            href="/"
            style={{
              fontSize: "0.8rem",
              letterSpacing: "0.12em",
              textTransform: "uppercase",
              color: "var(--text-muted)",
            }}
          >
            Acasă
          </Link>
          <Link
            href="/admin/index.html"
            style={{
              fontSize: "0.8rem",
              letterSpacing: "0.12em",
              textTransform: "uppercase",
              color: "var(--accent)",
              opacity: 0.8,
            }}
          >
            Admin
          </Link>
        </nav>
      </header>

      {/* Articol */}
      <main style={{ maxWidth: "900px", margin: "0 auto", padding: "0 2rem" }}>
        <article style={{ padding: "4rem 0" }}>
          {/* Header articol */}
          <div style={{ marginBottom: "3rem" }}>
            <div style={{ display: "flex", gap: "1rem", alignItems: "center", marginBottom: "1rem" }}>
              {post.category && (
                <span
                  style={{
                    fontSize: "0.7rem",
                    letterSpacing: "0.15em",
                    textTransform: "uppercase",
                    color: "var(--accent)",
                    background: "var(--accent-dim)",
                    padding: "0.2em 0.6em",
                    borderRadius: "2px",
                  }}
                >
                  {post.category}
                </span>
              )}
              {post.date && (
                <time
                  style={{
                    fontSize: "0.75rem",
                    color: "var(--text-dim)",
                    fontVariantNumeric: "tabular-nums",
                  }}
                >
                  {new Date(post.date).toLocaleDateString("ro-RO", {
                    year: "numeric",
                    month: "long",
                    day: "numeric",
                  })}
                </time>
              )}
            </div>
            
            <h1
              style={{
                fontFamily: "var(--font-display)",
                fontSize: "clamp(2.2rem, 5vw, 3.5rem)",
                fontWeight: 700,
                lineHeight: 1.2,
                letterSpacing: "-0.02em",
                marginBottom: "1.5rem",
                color: "var(--text)",
              }}
            >
              {post.title}
            </h1>
            
            {post.excerpt && (
              <p
                style={{
                  fontSize: "1.1rem",
                  color: "var(--text-muted)",
                  lineHeight: 1.6,
                  maxWidth: "700px",
                  borderLeft: "3px solid var(--accent)",
                  paddingLeft: "1.5rem",
                  marginTop: "1rem",
                }}
              >
                {post.excerpt}
              </p>
            )}
          </div>
          
          {/* Conținut articol - MDX simplu convertit */}
          <div
            style={{
              fontSize: "1rem",
              lineHeight: 1.8,
              color: "var(--text)",
            }}
            className="blog-content"
          >
            {/* Paragrafe simple pentru demonstrare */}
            {post.content.split("\n\n").map((paragraph, idx) => {
              if (paragraph.trim().startsWith("#")) {
                const level = paragraph.match(/^#+/)?.[0].length || 1;
                const text = paragraph.replace(/^#+\s+/, "");
                const Tag = `h${level}` as keyof JSX.IntrinsicElements;
                return (
                  <Tag
                    key={idx}
                    style={{
                      fontFamily: "var(--font-display)",
                      fontSize: level === 1 ? "2rem" : level === 2 ? "1.5rem" : "1.25rem",
                      fontWeight: 600,
                      marginTop: "2rem",
                      marginBottom: "1rem",
                    }}
                  >
                    {text}
                  </Tag>
                );
              }
              
              if (paragraph.trim().startsWith("- ")) {
                const items = paragraph.split("\n").filter(line => line.trim().startsWith("- "));
                return (
                  <ul key={idx} style={{ marginBottom: "1.5rem", paddingLeft: "1.5rem" }}>
                    {items.map((item, i) => (
                      <li key={i} style={{ marginBottom: "0.5rem" }}>
                        {item.replace("- ", "")}
                      </li>
                    ))}
                  </ul>
                );
              }
              
              return (
                <p key={idx} style={{ marginBottom: "1.5rem" }}>
                  {paragraph}
                </p>
              );
            })}
          </div>
          
          {/* Link înapoi */}
          <div style={{ marginTop: "4rem", paddingTop: "2rem", borderTop: "1px solid var(--border)" }}>
            <Link
              href="/"
              style={{
                color: "var(--accent)",
                fontSize: "0.85rem",
                textDecoration: "none",
              }}
            >
              ← Înapoi la toate articolele
            </Link>
          </div>
        </article>
      </main>

      {/* Footer */}
      <footer
        style={{
          maxWidth: "900px",
          margin: "0 auto",
          padding: "3rem 2rem",
          borderTop: "1px solid var(--border)",
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
        }}
      >
        <span
          style={{
            fontSize: "0.75rem",
            color: "var(--text-dim)",
            letterSpacing: "0.1em",
          }}
        >
          © {new Date().getFullYear()} — blog-tina
        </span>
        <span style={{ fontSize: "0.75rem", color: "var(--text-dim)" }}>
          Powered by{" "}
          <a
            href="https://tina.io"
            target="_blank"
            style={{ color: "var(--text-muted)" }}
          >
            TinaCMS
          </a>{" "}
          &{" "}
          <a
            href="https://nextjs.org"
            target="_blank"
            style={{ color: "var(--text-muted)" }}
          >
            Next.js
          </a>
        </span>
      </footer>
    </div>
  );
}