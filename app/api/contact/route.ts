import { NextRequest, NextResponse } from "next/server";
import { getContactForm } from "@/lib/content";

export async function POST(request: NextRequest) {
  const config = getContactForm();
  const apiKey = process.env.MAILGUN_API_KEY;
  if (!config || !apiKey || !config.mailgunDomain) return NextResponse.json({ error: "Formularul nu este configurat." }, { status: 503 });
  const values = await request.json();
  const body = Object.entries(values).map(([key, value]) => `${key}: ${String(value)}`).join("\n");
  const form = new URLSearchParams({ from: `Website <mailgun@${config.mailgunDomain}>`, to: config.recipient, subject: config.subject || "Mesaj nou", text: body });
  const baseUrl = config.mailgunApiUrl || "https://api.mailgun.net/v3";
  const response = await fetch(`${baseUrl}/${config.mailgunDomain}/messages`, { method: "POST", headers: { Authorization: `Basic ${Buffer.from(`api:${apiKey}`).toString("base64")}`, "Content-Type": "application/x-www-form-urlencoded" }, body: form });
  if (!response.ok) return NextResponse.json({ error: "Mailgun a respins mesajul." }, { status: 502 });
  return NextResponse.json({ ok: true });
}
