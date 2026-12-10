"use client";

import { useState } from "react";
import site from "@/content/site";

const { contact } = site;
const KEY = process.env.NEXT_PUBLIC_WEB3FORMS_KEY;

export default function ContactForm() {
  const [state, setState] = useState<"idle" | "sending" | "sent" | "error">("idle");

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = Object.fromEntries(new FormData(form));
    if (!KEY) return setState("error");
    setState("sending");
    try {
      // Web3Forms delivers to the inbox the access key was created for (hello@eduralabs.com).
      const res = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({
          ...data,
          access_key: KEY,
          subject: `New enquiry: ${data.topic} — ${data.name}`,
          from_name: "eduralabs.com",
        }),
      });
      const json = await res.json();
      if (!json.success) throw new Error(json.message);
      form.reset();
      setState("sent");
    } catch {
      setState("error");
    }
  }

  if (state === "sent") {
    return <p role="status" className="neu-in rounded-3xl p-8 text-lg">{contact.success}</p>;
  }

  return (
    <form onSubmit={onSubmit} className="grid gap-5 sm:grid-cols-2">
      <Field label="Name" name="name" autoComplete="name" required />
      <Field label="Email" name="email" type="email" autoComplete="email" required />
      <Field label="Company (optional)" name="company" autoComplete="organization" />
      <Select label="What is it about?" name="topic" options={contact.topics} />
      <Select label="Budget (optional)" name="budget" options={contact.budgets} className="sm:col-span-2" />
      <label className="grid gap-2 sm:col-span-2">
        <span className="text-sm text-[var(--ink-muted)]">Message</span>
        <textarea name="message" required rows={5} className="field resize-y" />
      </label>
      {/* honeypot: bots fill it, Web3Forms drops the submission */}
      <input type="checkbox" name="botcheck" className="hidden" tabIndex={-1} autoComplete="off" />
      <div className="flex flex-wrap items-center gap-4 sm:col-span-2">
        <button type="submit" disabled={state === "sending"} className="btn-primary">
          {state === "sending" ? "Sending…" : contact.submitLabel}
        </button>
        {state === "error" && (
          <p role="alert" className="text-sm text-[var(--ink-muted)]">
            {contact.error.replace(contact.email, "")}
            <a className="underline" href={`mailto:${contact.email}`}>{contact.email}</a>.
          </p>
        )}
      </div>
    </form>
  );
}

function Field({ label, ...props }: { label: string } & React.InputHTMLAttributes<HTMLInputElement>) {
  return (
    <label className="grid gap-2">
      <span className="text-sm text-[var(--ink-muted)]">{label}</span>
      <input {...props} className="field" />
    </label>
  );
}

function Select({ label, name, options, className = "" }: { label: string; name: string; options: readonly string[]; className?: string }) {
  return (
    <label className={`grid gap-2 ${className}`}>
      <span className="text-sm text-[var(--ink-muted)]">{label}</span>
      <select name={name} className="field" defaultValue={options[0]}>
        {options.map((o) => <option key={o}>{o}</option>)}
      </select>
    </label>
  );
}
