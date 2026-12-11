import type { Metadata } from "next";
import { pageMeta } from "@/content/site";
import pages from "@/content/pages";
import ContactForm from "@/components/contact-form";
import { List, SectionHead } from "@/components/ui";

const { launchpad: lp } = pages;

export const metadata: Metadata = pageMeta("/launchpad", lp.name, lp.intro);

// Its own look: a deep ink hero band and a track rail, so it reads as a programme, not a sales page.
export default function LaunchpadPage() {
  return (
    <>
      <section className="launchpad-hero relative overflow-hidden px-6 pb-20 pt-36 md:px-10 md:pb-28 md:pt-44">
        <div aria-hidden data-speed="0.45" className="launchpad-orbit" />
        <div className="relative mx-auto max-w-7xl">
          <p className="label lp-eyebrow flex items-center gap-2.5"><span className="dot" />{lp.eyebrow}</p>
          <h1 className="display mt-5 max-w-4xl text-[2.75rem] text-white md:text-[5.5rem]">{lp.title}</h1>
          <p className="mt-6 max-w-2xl lp-sub text-lg leading-relaxed md:text-xl">{lp.intro}</p>
          <div className="mt-10 flex flex-wrap gap-3">
            {lp.tracks.map((t) => <span key={t} className="btn-glass !min-h-10 text-sm">{t}</span>)}
          </div>
          <a href="#apply" className="btn-primary mt-10" data-magnetic>Apply now</a>
        </div>
      </section>

      {/* Requirements first: it decides who should read on */}
      <section className="mx-auto max-w-7xl px-6 py-24 md:px-10">
        <div className="grid gap-6 lg:grid-cols-3">
          <article data-reveal data-tilt className="card card-3d statement-card statement-card--accent p-8 lg:col-span-1">
            <h2 data-depth className="label">Requirements</h2>
            <ul data-depth className="mt-6 grid gap-4">
              {lp.requirements.map((r) => <li key={r} className="flex items-start gap-3 text-lg"><span className="dot mt-3" />{r}</li>)}
            </ul>
          </article>
          <div data-reveal className="card p-8"><List title="Who it’s for" items={lp.forWho} /></div>
          <div data-reveal className="card p-8"><List title="What you get" items={lp.offers} /></div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-24 md:px-10">
        <SectionHead label="How it works" title="From application to reference." />
        <ol className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {lp.steps.map((s, i) => (
            <li key={s.name} data-reveal data-tilt className="card card-3d p-7">
              <span data-depth className="practice-mark" aria-hidden>{String(i + 1).padStart(2, "0")}</span>
              <h3 data-depth className="display mt-5 text-2xl">{s.name}</h3>
              <p className="mt-3 text-muted">{s.body}</p>
            </li>
          ))}
        </ol>
      </section>

      <section id="apply" className="mx-auto grid max-w-7xl gap-12 px-6 py-24 md:px-10 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <SectionHead label="Apply" title={lp.form.title} intro={lp.form.sub} />
          <dl className="mt-10 grid gap-5">
            {lp.faq.map((f) => (
              <details key={f.q} className="faq">
                <summary className="font-medium">{f.q}</summary>
                <p className="mt-2 text-muted">{f.a}</p>
              </details>
            ))}
          </dl>
        </div>
        <div className="lg:col-span-8"><ContactForm variant="launchpad" /></div>
      </section>
    </>
  );
}
