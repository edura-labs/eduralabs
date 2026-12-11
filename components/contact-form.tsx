"use client";

import { useState } from "react";
import Link from "next/link";
import site from "@/content/site";
import pages from "@/content/pages";

const { contact } = site;
const { contact: brief, launchpad } = pages;
const KEY = process.env.NEXT_PUBLIC_WEB3FORMS_KEY;

/**
 * The brief form (pattern from nexahub-alpha.vercel.app/contact): numbered steps of choice cards and
 * pills, then contact details and an optional note. Two variants share one Web3Forms post:
 *  contact    subject "<kind prefix>: <name>" (Project enquiry / Partnership / Enquiry)
 *  launchpad  subject "Launchpad application: <name>", blocks fresh graduates below a 2:1
 */
export default function ContactForm({ variant = "contact" }: { variant?: "contact" | "launchpad" }) {
  const [state, setState] = useState<"idle" | "sending" | "sent" | "error">("idle");
  const [status, setStatus] = useState<string>(launchpad.form.statuses[0]);
  const [degree, setDegree] = useState("");
  const [note, setNote] = useState(false);
  const isLaunchpad = variant === "launchpad";
  const ineligible = isLaunchpad && status === launchpad.form.statuses[1] && launchpad.form.classes.indexOf(degree as never) >= launchpad.form.eligibleClasses;
  const copy = isLaunchpad ? launchpad.form : contact;

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (ineligible) return;
    const form = e.currentTarget;
    const fd = new FormData(form);
    // multi-select steps arrive as repeated keys: join them so the email reads as one line each
    const data: Record<string, string> = {};
    for (const k of new Set(fd.keys())) data[k] = fd.getAll(k).map(String).join(", ");
    if (!KEY) return setState("error");
    const kind = brief.kinds.find((k) => k.value === data.kind) ?? brief.kinds[0];
    setState("sending");
    try {
      // Web3Forms delivers to the inbox the access key was created for (hello@eduralabs.com).
      const res = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({
          ...data,
          kind: isLaunchpad ? "Launchpad application" : kind.label,
          access_key: KEY,
          subject: `${isLaunchpad ? "Launchpad application" : kind.subjectPrefix}: ${data.name}`,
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
    return <p role="status" className="card p-8 text-lg">{copy.success}</p>;
  }

  let n = 0;
  const step = () => String(++n).padStart(2, "0");

  return (
    <form onSubmit={onSubmit} className="brief card grid gap-10 p-6 sm:p-8 md:p-10">
      {isLaunchpad ? (
        <>
          <Step n={step()} title="Which track?" hint="Pick one">
            <div className="grid gap-3 sm:grid-cols-3">
              {launchpad.tracks.map((t, i) => <Choice key={t} type="radio" name="track" value={t} icon={(["web", "design", "ai"] as const)[i]} required defaultChecked={i === 0} />)}
            </div>
          </Step>
          <Step n={step()} title="You are a…">
            <Pills name="status" options={launchpad.form.statuses} value={status} onChange={setStatus} />
          </Step>
          {status === launchpad.form.statuses[1] && (
            <Step n={step()} title="Degree class" hint="Fresh graduates need at least a 2:1">
              <Pills name="degree" options={launchpad.form.classes} value={degree} onChange={setDegree} required />
              {ineligible && <p role="alert" className="mt-4 rounded-2xl bg-[var(--surface)] p-4 text-sm shadow-[inset_0_0_0_1px_var(--line-strong)]">{launchpad.form.ineligible}</p>}
            </Step>
          )}
        </>
      ) : (
        <>
          <Step n={step()} title="What brings you here?">
            <Pills name="kind" options={brief.kinds.map((k) => k.label)} values={brief.kinds.map((k) => k.value)} />
          </Step>
          <Step n={step()} title="What do you need?" hint="Pick all that apply">
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
              {brief.needs.map((o) => <Choice key={o.label} type="checkbox" name="needs" value={o.label} icon={o.icon} />)}
            </div>
          </Step>
          <Step n={step()} title="Where are you at?"><Pills name="stage" options={brief.stages} /></Step>
          <Step n={step()} title="When would you like to start?"><Pills name="timing" options={brief.timings} /></Step>
          <Step n={step()} title="How should we reach you?"><Pills name="reach" options={brief.reach} /></Step>
        </>
      )}

      <fieldset className="grid gap-5 sm:grid-cols-2">
        <legend className="brief-step mb-5"><span className="brief-n">{step()}</span>Your details</legend>
        <Field label="Name" name="name" autoComplete="name" required />
        <Field label="Email" name="email" type="email" autoComplete="email" required />
        <Field label="Phone or WhatsApp (optional)" name="phone" type="tel" autoComplete="tel" />
        {isLaunchpad ? (
          <>
            <Field label="University or polytechnic" name="institution" autoComplete="organization" required />
            <Field label="Course of study" name="course" required />
            <Field label={status === launchpad.form.statuses[1] ? "Graduation year" : "Expected graduation year"} name="graduation" inputMode="numeric" pattern="\d{4}" placeholder="2026" required />
            <Field label="Portfolio, GitHub or LinkedIn (optional)" name="portfolio" type="url" placeholder="https://" className="sm:col-span-2" />
          </>
        ) : (
          <Field label="Company (optional)" name="company" autoComplete="organization" />
        )}
      </fieldset>

      {isLaunchpad ? (
        <label className="grid gap-2">
          <span className="text-sm text-muted">Why do you want to join? A few lines is enough.</span>
          <textarea name="message" required rows={4} className="field resize-y" />
        </label>
      ) : note ? (
        <label className="grid gap-2">
          <span className="text-sm text-muted">Your note</span>
          <textarea name="message" rows={4} className="field resize-y" autoFocus />
        </label>
      ) : (
        <button type="button" onClick={() => setNote(true)} className="justify-self-start text-sm font-medium text-accent underline-offset-4 hover:underline">+ Add a note (optional)</button>
      )}

      {/* honeypot: bots fill it, Web3Forms drops the submission */}
      <input type="checkbox" name="botcheck" className="hidden" tabIndex={-1} autoComplete="off" />
      <div className="flex flex-wrap items-center gap-4">
        <button type="submit" disabled={state === "sending" || ineligible} className="btn-primary">
          {state === "sending" ? "Sending…" : isLaunchpad ? "Send application" : contact.submitLabel} <span aria-hidden>↗</span>
        </button>
        {state === "error" && (
          <p role="alert" className="text-sm text-muted">
            {copy.error.replace(contact.email, "").replace(/\.$/, "")}
            <a className="underline" href={`mailto:${contact.email}`}>{contact.email}</a>.
          </p>
        )}
      </div>
      <Link href={site.footer.privacy.href} className="inline-flex min-h-11 items-center justify-self-start text-sm text-accent underline underline-offset-4">{pages.privacy.formLink}</Link>
    </form>
  );
}

function Step({ n, title, hint, children }: { n: string; title: string; hint?: string; children: React.ReactNode }) {
  return (
    <fieldset>
      <legend className="brief-step"><span className="brief-n">{n}</span>{title}{hint && <span className="ml-2 font-normal text-muted">· {hint}</span>}</legend>
      <div className="mt-5">{children}</div>
    </fieldset>
  );
}

/** Pill radios. Controlled when `onChange` is given (the Launchpad status and degree steps). */
function Pills({ name, options, values, value, onChange, required }: {
  name: string; options: readonly string[]; values?: readonly string[]; value?: string; onChange?: (v: string) => void; required?: boolean;
}) {
  return (
    <div className="flex flex-wrap gap-2.5">
      {options.map((o, i) => {
        const v = values?.[i] ?? o;
        return (
          <label key={o} className="pill">
            <input type="radio" name={name} value={v} required={required}
              {...(onChange ? { checked: value === v, onChange: () => onChange(v) } : { defaultChecked: i === 0 })} />
            <span>{o}</span>
          </label>
        );
      })}
    </div>
  );
}

const ICONS = {
  web: "M3 5h18v14H3zM3 9h18",
  mobile: "M8 2h8a1 1 0 0 1 1 1v18a1 1 0 0 1-1 1H8a1 1 0 0 1-1-1V3a1 1 0 0 1 1-1zM11 18h2",
  design: "M4 20l4-1 11-11-3-3L5 16zM14 6l3 3",
  ai: "M12 3l1.8 4.6L18 9.5l-4.2 1.9L12 16l-1.8-4.6L6 9.5l4.2-1.9zM18 15l.8 2 2 .8-2 .8-.8 2-.8-2-2-.8 2-.8z",
  unsure: "M9.5 9a2.5 2.5 0 1 1 3.5 2.3c-.6.3-1 .9-1 1.6V14M12 17.5v.5M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18z",
} as const;

function Choice({ icon, ...props }: { icon: keyof typeof ICONS } & React.InputHTMLAttributes<HTMLInputElement>) {
  return (
    <label className="choice">
      <input {...props} />
      <svg viewBox="0 0 24 24" aria-hidden className="size-6"><path d={ICONS[icon]} fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" /></svg>
      <span>{props.value}</span>
      <span className="choice-tick" aria-hidden />
    </label>
  );
}

function Field({ label, className = "", ...props }: { label: string } & React.InputHTMLAttributes<HTMLInputElement>) {
  return (
    <label className={`grid gap-2 ${className}`}>
      <span className="text-sm text-muted">{label}</span>
      <input {...props} className="field" />
    </label>
  );
}
