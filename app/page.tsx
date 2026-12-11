import Image from "next/image";
import Link from "next/link";
import site from "@/content/site";
import { projects } from "@/content/work";
import Hero from "@/components/hero";
import WorldCta from "@/components/world-cta";
import { List, ProjectCard, SectionHead } from "@/components/ui";

const { statement, practices, work, process, launchpad, about } = site;
const featured = projects.filter((p) => p.status === "live");

export default function Home() {
  return (
    <>
      <Hero />

      {/* Statement */}
      <section className="mx-auto max-w-5xl px-6 py-32 md:px-10 md:py-48">
        <p className="display text-[2rem] leading-[1.12] md:text-[3.5rem]">
          {statement.lines.map((l) => <span key={l} data-line className="block">{l}</span>)}
        </p>
      </section>

      {/* Practices */}
      <section id="practices" className="mx-auto max-w-7xl px-6 py-24 md:px-10">
        <SectionHead label="What we do" title={practices.intro} />
        <div className="mt-14 grid gap-6 md:grid-cols-2">
          {practices.items.map((p, i) => (
            <article key={p.id} data-reveal data-spotlight data-tilt className="card card-3d p-8 md:p-10">
              <span data-depth className="practice-mark" aria-hidden>{String(i + 1).padStart(2, "0")}</span>
              <h3 data-depth className="display mt-6 text-2xl md:text-3xl">{p.name}</h3>
              <p className="mt-4 text-muted">{p.summary}</p>
              <ul className="mt-8 flex flex-wrap gap-3">
                {p.points.map((pt) => <li key={pt} className="chip">{pt}</li>)}
              </ul>
            </article>
          ))}
        </div>
      </section>

      {/* Work */}
      <section id="work" className="mx-auto max-w-7xl px-6 py-24 md:px-10">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <SectionHead label="Selected work" title={work.intro} />
          <Link href={work.all.href} className="btn-secondary" data-magnetic>{work.all.label}</Link>
        </div>
        <div className="mt-14 grid gap-6 md:grid-cols-2">
          {featured.map((p, i) => <ProjectCard key={p.slug} p={p} i={i} />)}
        </div>
      </section>

      {/* Process */}
      <section className="mx-auto max-w-7xl px-6 py-24 md:px-10">
        <SectionHead label="How we work" title="From first call to a product people use." />
        <ol className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {process.steps.map((s, i) => (
            <li key={s.name} data-reveal data-tilt className="card card-3d p-7">
              <span data-depth className="label">Step {i + 1}</span>
              <h3 data-depth className="display mt-3 text-2xl">{s.name}</h3>
              <p className="mt-3 text-muted">{s.body}</p>
            </li>
          ))}
        </ol>
      </section>

      {/* Launchpad teaser */}
      <section id="launchpad" className="px-4 py-24 md:px-10">
        <div className="launchpad-band relative mx-auto max-w-7xl overflow-hidden rounded-[var(--radius-xl)] px-6 py-16 md:px-16 md:py-24">
          <div aria-hidden data-speed="0.25" className="absolute -right-10 -top-10 hidden size-56 rounded-[31.25%] rounded-bl-none bg-accent opacity-90 md:block">
            <span className="absolute left-[62%] top-[37%] size-12 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[var(--surface-2)] shadow-[inset_4px_4px_10px_rgb(0_0_0/0.25)]" />
          </div>
          <div className="relative max-w-2xl">
            <p className="label">{launchpad.eyebrow}</p>
            <h2 className="display mt-4 text-[2.25rem] md:text-[4rem]">{launchpad.headline}</h2>
            <p className="mt-6 text-lg leading-relaxed text-muted">{launchpad.body}</p>
          </div>
          <div className="relative mt-12 grid gap-10 md:grid-cols-2">
            <List title="Who it’s for" items={launchpad.whoFor} />
            <List title="What you get" items={launchpad.offers} />
          </div>
          <Link href={launchpad.cta.href} className="btn-primary relative mt-12" data-magnetic>{launchpad.cta.label}</Link>
        </div>
      </section>

      {/* About teaser */}
      <section id="about" className="mx-auto grid max-w-7xl items-center gap-14 px-6 py-32 md:grid-cols-12 md:px-10">
        <div className="md:col-span-7">
          <p className="label">About</p>
          <h2 className="display mt-4 text-[2.25rem] md:text-[4rem]" data-reveal>{about.headline}</h2>
          <p className="mt-6 max-w-2xl text-lg leading-relaxed text-muted" data-reveal>{about.body}</p>
          <Link href="/about" className="btn-secondary mt-8" data-magnetic>Our vision and values</Link>
        </div>
        <figure className="mx-auto w-full max-w-sm md:col-span-5" data-reveal>
          <div data-speed="0.12" className="relative aspect-[4/5] overflow-hidden rounded-[31.25%] rounded-bl-none bg-[var(--surface-2)] shadow-[var(--shadow-soft)]">
            <Image src={about.founder.photo} alt={`${about.founder.name}, ${about.founder.role} of Eduralabs`} fill sizes="(min-width: 768px) 384px, 90vw" className="object-cover object-top" />
          </div>
          <figcaption className="mt-5 flex items-center gap-3">
            <span className="dot" />
            <span><span className="font-medium">{about.founder.name}</span> <span className="text-muted">· {about.founder.role}</span></span>
          </figcaption>
        </figure>
      </section>

      <WorldCta />
    </>
  );
}
