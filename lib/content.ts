import fs from "fs";
import path from "path";
import matter from "gray-matter";

const contentRoot = path.join(process.cwd(), "content");

export type MenuItem = { label: string; href: string };
export type SiteSettings = {
  header: { siteName: string; logo?: string; menu: MenuItem[] };
  footer: { copyright: string; text: string; links: MenuItem[] };
};

const defaults: SiteSettings = {
  header: { siteName: "blog.", logo: "", menu: [{ label: "Acasă", href: "/" }, { label: "Blog", href: "/blog" }, { label: "Contact", href: "/contact" }] },
  footer: { copyright: "© 2026 blog-tina", text: "", links: [] },
};

export function getSiteSettings(): SiteSettings {
  const filePath = path.join(contentRoot, "settings", "site.json");
  if (!fs.existsSync(filePath)) return defaults;
  try {
    return { ...defaults, ...JSON.parse(fs.readFileSync(filePath, "utf8")) };
  } catch {
    return defaults;
  }
}

export function getPosts() {
  const postsDir = path.join(contentRoot, "posts");
  if (!fs.existsSync(postsDir)) return [];
  return fs.readdirSync(postsDir)
    .filter((file) => file.endsWith(".mdx"))
    .map((file) => {
      const { data } = matter(fs.readFileSync(path.join(postsDir, file), "utf8"));
      return { slug: file.replace(/\.mdx$/, ""), title: data.title || "Fără titlu", excerpt: data.excerpt || "", date: data.date || "", category: data.category || "", image: data.image || "" };
    })
    .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
}

export function getPage(slug: string) {
  return readPage(path.join(contentRoot, "pages"), slug, false);
}

export function getDraftPage(slug: string) {
  return readPage(path.join(contentRoot, "drafts", "pages"), slug, true);
}

function readPage(directory: string, slug: string, draft: boolean) {
  if (!fs.existsSync(directory)) return null;
  const file = fs.readdirSync(directory).filter((name) => name.endsWith(".mdx")).map((name) => {
    const parsed = matter(fs.readFileSync(path.join(directory, name), "utf8"));
    return { name, ...parsed };
  }).find(({ name, data }) => name.replace(/\.mdx$/, "") === slug || data.slug === slug);
  if (!file) return null;
  const { data, content } = file;
  if (!draft && data.published === false) return null;
  return { title: data.title || slug, excerpt: data.excerpt || "", content, blocks: data.blocks || [], published: data.published !== false, slug: data.slug || slug };
}

export function getForm(slug: string) {
  const filePath = path.join(contentRoot, "forms", `${slug}.json`);
  if (!fs.existsSync(filePath)) return null;
  return JSON.parse(fs.readFileSync(filePath, "utf8"));
}

export function getContactForm() {
  return getForm("contact");
}
