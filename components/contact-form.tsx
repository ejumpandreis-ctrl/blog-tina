"use client";

import { FormEvent, useState } from "react";

type FormField = { name: string; label: string; type?: string; required?: boolean };

export default function ContactForm({ fields }: { fields: FormField[] }) {
  const [status, setStatus] = useState("");
  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setStatus("Se trimite...");
    const form = event.currentTarget;
    const response = await fetch("/api/contact", { method: "POST", body: JSON.stringify(Object.fromEntries(new FormData(form))), headers: { "Content-Type": "application/json" } });
    setStatus(response.ok ? "Mesajul a fost trimis." : "Mesajul nu a putut fi trimis.");
    if (response.ok) form.reset();
  }
  return <form className="contact-form" onSubmit={submit}>
    {fields.map((field) => field.type === "textarea" ? <label key={field.name}>{field.label}<textarea name={field.name} required={field.required} rows={6} /></label> : <label key={field.name}>{field.label}<input name={field.name} type={field.type || "text"} required={field.required} /></label>)}
    <button type="submit">Trimite mesajul</button>
    {status && <p role="status">{status}</p>}
  </form>;
}
