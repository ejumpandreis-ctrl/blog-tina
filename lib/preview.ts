import crypto from "crypto";

const tokenLifetimeSeconds = 60 * 60;

function secret() {
  const value = process.env.PREVIEW_SECRET || process.env.ADMIN_PASSWORD;
  if (!value) throw new Error("PREVIEW_SECRET is not configured.");
  return value;
}

export function usesStaticToken() {
  return process.env.PREVIEW_STATIC_TOKEN === "true";
}

export function createPreviewToken(slug: string) {
  if (usesStaticToken()) return secret();
  const payload = Buffer.from(JSON.stringify({ slug, expiresAt: Math.floor(Date.now() / 1000) + tokenLifetimeSeconds })).toString("base64url");
  const signature = crypto.createHmac("sha256", secret()).update(payload).digest("base64url");
  return `${payload}.${signature}`;
}

export function verifyPreviewToken(token: string | undefined, slug: string) {
  if (!token) return false;
  if (usesStaticToken()) return token === secret();
  const [payload, signature] = token.split(".");
  if (!payload || !signature) return false;
  const expected = crypto.createHmac("sha256", secret()).update(payload).digest("base64url");
  const left = Buffer.from(signature);
  const right = Buffer.from(expected);
  if (left.length !== right.length || !crypto.timingSafeEqual(left, right)) return false;
  try {
    const parsed = JSON.parse(Buffer.from(payload, "base64url").toString("utf8"));
    return parsed.slug === slug && Number(parsed.expiresAt) > Math.floor(Date.now() / 1000);
  } catch {
    return false;
  }
}