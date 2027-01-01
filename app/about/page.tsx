import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import pages from "@/content/pages";
import site, { pageMeta } from "@/content/site";
import { PageHead, SectionHead } from "@/components/ui";

const { about } = pages;

export const metadata: Metadata = pageMeta("/about", "About Eduralabs: vision, mission and values", about.intro);

// Order set by the owner: vision and mission open the page, the CEO closes it.
export default function AboutPage() {
  return (
    <>
      <PageHead label={about.eyebrow} title={about.title} intro={about.intro} />

      {/* Vision and mission: two big statements side by side */}
      <section className="mx-auto max-w-7xl px-6 pb-24 md:px-10">
        <div className="grid gap-6 lg:grid-cols-2">
          {[about.vision, about.mission].map((v, i) => (
            <article key={v.title} data-reveal data-tilt className={`card card-3d statement-card p-8 md:p-12 ${i ? "" : "statement-card--accent"}`}>
              <p data-depth className="label">{v.title}</p>
              <p data-depth className="display mt-6 text-[1.75rem] leading-[1.15] md:text-[2.5rem]">{v.text}</p>
            </article>
          ))}
        </div>
      </section>

      {/* Values */}
      <section className="mx-auto max-w-7xl px-6 py-24 md:px-10">
        <SectionHead label="Core values" title="What we hold ourselves to." />
        <ol className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {about.values.map((v, i) => (
            <li key={v.name} data-reveal data-tilt data-spotlight className="card card-3d p-8">
              <span data-depth className="practice-mark" aria-hidden>{String(i + 1).padStart(2, "0")}</span>
              <h3 data-depth className="display mt-6 text-2xl">{v.name}</h3>
              <p className="mt-3 text-muted">{v.body}</p>
            </li>
          ))}
        </ol>
      </section>

      {/* How we work */}
      <section className="mx-auto max-w-7xl px-6 py-24 md:px-10">
        <SectionHead label="How we work" title={about.processNote} />
        <ol className="mt-14 grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
          {site.process.steps.map((s, i) => (
            <li key={s.name} data-reveal className="border-t border-line pt-6">
              <span className="label">Step {i + 1}</span>
              <h3 className="display mt-3 text-2xl">{s.name}</h3>
              <p className="mt-3 text-muted">{s.body}</p>
            </li>
          ))}
        </ol>
      </section>

      {/* CEO, last */}
      <section className="mx-auto grid max-w-7xl items-center gap-14 px-6 py-32 md:grid-cols-12 md:px-10">
        <figure className="mx-auto w-full max-w-sm md:col-span-5" data-reveal>
          <div data-speed="0.12" className="relative aspect-[4/5] overflow-hidden rounded-[31.25%] rounded-bl-none bg-[var(--surface-2)] shadow-[var(--shadow-soft)]">
            <Image src={about.ceo.photo} alt={`${about.ceo.name}, ${about.ceo.role} of Eduralabs`} fill sizes="(min-width: 768px) 384px, 90vw" className="object-cover object-top" />
          </div>
        </figure>
        <div className="md:col-span-7">
          <p className="label">{about.ceo.role}</p>
          <h2 className="display mt-4 text-[2.25rem] md:text-[4rem]" data-reveal>{about.ceo.name}</h2>
          <p className="mt-6 max-w-2xl text-lg leading-relaxed text-muted" data-reveal>{about.ceo.bio}</p>
          <p className="mt-4 max-w-2xl text-lg leading-relaxed text-muted" data-reveal>{about.ceo.team}</p>
          <div className="mt-8 flex flex-wrap gap-4">
            <a href={about.ceo.portfolio} target="_blank" rel="noopener" className="btn-secondary" data-magnetic>See Gideon’s work ↗</a>
            <Link href="/contact" className="btn-primary" data-magnetic>Start a project</Link>
          </div>
        </div>
      </section>
    </>
  );
}
