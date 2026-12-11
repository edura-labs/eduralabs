import type { Metadata } from "next";
import Link from "next/link";
import pages from "@/content/pages";
import site, { pageMeta } from "@/content/site";
import ContactForm from "@/components/contact-form";

const { contact: c } = pages;

export const metadata: Metadata = pageMeta("/contact", "Start a project", "Tell us about your web, mobile or AI product. Share a short brief and the Eduralabs team will reply by email.");

// Layout from nexahub-alpha.vercel.app/contact: what happens next on the left, the brief on the right.
export default function ContactPage() {
  return (
    <section className="grid-bg relative px-6 pb-32 pt-36 md:px-10 md:pt-44">
      <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <p className="label flex items-center gap-2.5"><span className="dot" />{c.eyebrow}</p>
          <h1 className="display mt-5 text-[2.75rem] md:text-[4rem]">{c.title}</h1>
          <p className="mt-5 text-lg text-muted">{c.sub}</p>

          <a href={`mailto:${site.contact.email}`} data-tilt className="card card-3d mt-10 block p-6">
            <span data-depth className="text-sm text-muted">Email us directly</span>
            <span data-depth className="mt-1 block text-lg font-medium text-accent">{site.contact.email}</span>
          </a>

          <ol className="mt-10 grid gap-6">
            {c.steps.map((s, i) => (
              <li key={s.name} className="flex gap-4">
                <span className="brief-n shrink-0">{String(i + 1).padStart(2, "0")}</span>
                <div><p className="font-medium">{s.name}</p><p className="mt-1 text-muted">{s.body}</p></div>
              </li>
            ))}
          </ol>

          <p className="mt-10 text-sm text-muted">
            Student or fresh graduate? <Link href="/launchpad#apply" className="font-medium text-accent underline-offset-4 hover:underline">Apply to Eduralabs Launchpad</Link>.
          </p>
        </div>
        <div className="lg:col-span-8"><ContactForm /></div>
      </div>
    </section>
  );
}
