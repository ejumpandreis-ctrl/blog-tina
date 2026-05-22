import Link from "next/link";
import { notFound } from "next/navigation";
import { client } from "@/tina/__generated__/client";
import { TinaMarkdown } from "tinacms/dist/rich-text";

export const revalidate = 30;

export async function generateStaticParams() {
  try {
    const postsResponse = await client.queries.postConnection();
    const posts = postsResponse.data.postConnection.edges ?? [];
    return posts.map((post) => ({
      slug: post?.node?._sys.filename,
    }));
  } catch {
    return [];
  }
}

async function getPost(slug: string) {
  try {
    const postResponse = await client.queries.post({
      relativePath: `${slug}.mdx`,
    });
    return postResponse;
  } catch {
    return null;
  }
}

export default async function BlogPostPage({
  params,
}: {
  params: { slug: string };
}) {
  const data = await getPost(params.slug);

  if (!data) notFound();

  const post = data.data.post;
  const date = post.date
    ? new Date(post.date).toLocaleDateString("ro-RO", {
        year: "numeric",
        month: "long",
        day: "numeric",
      })
    : "";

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
        <Link
          href="/"
          style={{
            fontFamily: "var(--font-display)",
            fontSize: "1.6rem",
            fontWeight: 700,
            letterSpacing: "-0.02em",
          }}
        >
          blog<span style={{ color: "var(--accent)" }}>.</span>
        </Link>
        <Link
          href="/"
          style={{
            fontSize: "0.78rem",
            letterSpacing: "0.12em",
            textTransform: "uppercase",
            color: "var(--text-muted)",
            display: "flex",
            alignItems: "center",
            gap: "0.5rem",
          }}
        >
          ← Înapoi
        </Link>
      </header>

      <main style={{ maxWidth: "900px", margin: "0 auto", padding: "0 2rem" }}>
        {/* Article header */}
        <section style={{ padding: "4rem 0 3rem" }}>
          <div
            style={{
              display: "flex",
              gap: "1rem",
              alignItems: "center",
              marginBottom: "2rem",
            }}
          >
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
            {date && (
              <span
                style={{
                  fontSize: "0.78rem",
                  color: "var(--text-dim)",
                  letterSpacing: "0.05em",
                }}
              >
                {date}
              </span>
            )}
          </div>

          <h1
            style={{
              fontFamily: "var(--font-display)",
              fontSize: "clamp(2rem, 5vw, 3.5rem)",
              fontWeight: 700,
              lineHeight: 1.1,
              letterSpacing: "-0.03em",
              marginBottom: "1.5rem",
              maxWidth: "800px",
            }}
          >
            {post.title}
          </h1>

          {post.excerpt && (
            <p
              style={{
                fontSize: "1.1rem",
                color: "var(--text-muted)",
                maxWidth: "600px",
                lineHeight: 1.7,
                borderLeft: "2px solid var(--accent)",
                paddingLeft: "1.25rem",
              }}
            >
              {post.excerpt}
            </p>
          )}
        </section>

        {/* Cover image */}
        {post.coverImage && (
          <div
            style={{
              marginBottom: "3rem",
              borderRadius: "6px",
              overflow: "hidden",
              border: "1px solid var(--border)",
            }}
          >
            <img
              src={post.coverImage}
              alt={post.title || ""}
              style={{ width: "100%", display: "block" }}
            />
          </div>
        )}

        {/* Divider */}
        <div
          style={{
            height: "1px",
            background:
              "linear-gradient(to right, var(--accent), transparent)",
            marginBottom: "3rem",
            width: "120px",
          }}
        />

        {/* Body */}
        {post.body && (
          <div className="prose" style={{ marginBottom: "6rem" }}>
            <TinaMarkdown content={post.body} />
          </div>
        )}

        {/* Footer nav */}
        <div
          style={{
            borderTop: "1px solid var(--border)",
            padding: "3rem 0",
          }}
        >
          <Link
            href="/"
            style={{
              fontSize: "0.78rem",
              letterSpacing: "0.12em",
              textTransform: "uppercase",
              color: "var(--text-muted)",
              transition: "color 0.2s",
            }}
          >
            ← Toate articolele
          </Link>
        </div>
      </main>
    </div>
  );
}
