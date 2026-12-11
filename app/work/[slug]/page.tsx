import type { Metadata } from "next";
import { pageMeta } from "@/content/site";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getProject, projects } from "@/content/work";
import { Cover, Frame } from "@/components/ui";

export const generateStaticParams = () => projects.map((p) => ({ slug: p.slug }));

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const p = getProject((await params).slug);
  // in-progress client work stays out of search results until it launches
  return p ? pageMeta(`/work/${p.slug}`, `${p.name}: ${p.sector}`, p.summary, { index: p.status === "live" }) : {};
}

// Case study layout follows gideonchukwuoma.com: back link, headline, spec, visit link, screens, story, next.
export default async function CaseStudy({ params }: { params: Promise<{ slug: string }> }) {
  const p = getProject((await params).slug);
  if (!p) notFound();
  const i = projects.indexOf(p);
  const next = projects[(i + 1) % projects.length];
  const gallery = p.shots[0]?.kind === "desktop" ? p.shots.slice(1) : p.shots;
  const desktopShots = gallery.filter((shot) => shot.kind === "desktop");
  const mobileShots = gallery.filter((shot) => shot.kind === "mobile");
  const spec = [
    ["Role", p.role.join(", ")],
    ["Client", p.kind === "product" ? "Our own product, built by our founder" : p.client],
    ["Platforms", p.platforms.join(", ")],
    ["Status", p.status === "live" ? "Live" : "In progress, not launched yet"],
  ].filter((r): r is [string, string] => !!r[1]);

  return (
    <>
      <section id="case-study-top" className="grid-bg relative overflow-hidden px-6 pb-16 pt-36 md:px-10 md:pt-44">
        <div className="mx-auto max-w-7xl">
          <Link href="/work" className="text-sm font-medium text-muted hover:text-accent">← All work</Link>
          <p className="label mt-8 flex items-center gap-2.5"><span className="dot" />{p.name} · {p.sector}</p>
          <h1 className="display mt-5 max-w-4xl text-[2.75rem] md:text-[5rem]">
            {p.headline.before}<em className="not-italic text-accent">{p.headline.emphasis}</em>{p.headline.after}
          </h1>
          <p className="mt-6 max-w-2xl text-lg leading-relaxed text-muted md:text-xl">{p.summary}</p>

          <div className="mt-12 grid gap-8 border-t border-line pt-8 md:grid-cols-[1fr_auto] md:items-end">
            <dl className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {spec.map(([k, v]) => (
                <div key={k}><dt className="text-sm text-muted">{k}</dt><dd className="mt-1 font-medium">{v}</dd></div>
              ))}
            </dl>
            {p.url && <a href={p.url} target="_blank" rel="noopener" className="btn-primary" data-magnetic>{p.urlLabel ?? "Visit"} <span aria-hidden>↗</span></a>}
          </div>
          {p.stack && (
            <ul className="mt-6 flex flex-wrap gap-2.5" aria-label="Stack">
              {p.stack.map((s) => <li key={s} className="chip">{s}</li>)}
            </ul>
          )}
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 md:px-10">
        <div data-tilt className="card card-3d p-3 md:p-4"><Cover p={p} seed={i} /></div>
      </section>

      {gallery.length > 0 && (
        <section className="mx-auto grid max-w-7xl gap-10 px-6 pt-16 md:px-10 md:pt-24" aria-label="Screens">
          <div className={`grid items-start gap-6 ${mobileShots.length === 1 ? "md:grid-cols-[minmax(0,1fr)_minmax(0,17rem)]" : "md:grid-cols-2"}`}>
            {(mobileShots.length === 1 ? [...desktopShots, ...mobileShots] : desktopShots).map((s) => (
              <figure key={s.src} data-reveal>
                <Frame shot={s} />
                <figcaption className="mt-3 text-sm text-muted">{s.alt}</figcaption>
              </figure>
            ))}
          </div>
          {mobileShots.length > 1 && (
            <div className="grid grid-cols-2 items-start gap-6 sm:grid-cols-3 xl:grid-cols-6">
              {mobileShots.map((s) => (
                <figure key={s.src} data-reveal>
                  <Frame shot={s} />
                  <figcaption className="mt-3 text-sm text-muted">{s.alt}</figcaption>
                </figure>
              ))}
            </div>
          )}
        </section>
      )}

      <section className="mx-auto grid max-w-5xl gap-14 px-6 py-24 md:px-10">
        {p.steps.map((s) => (
          <article key={s.title} data-reveal className="grid gap-4 md:grid-cols-[220px_1fr] md:gap-10">
            <h2 className="label pt-1">{s.title}</h2>
            <div className="grid gap-4 text-lg leading-relaxed wrap-anywhere">{s.body.map((b) => <p key={b}>{b}</p>)}</div>
          </article>
        ))}
      </section>

      <section className="mx-auto max-w-7xl px-6 pb-32 md:px-10">
        <Link href={`/work/${next.slug}#case-study-top`} data-tilt data-spotlight className="card card-3d group flex flex-wrap items-center justify-between gap-6 p-8 md:p-12">
          <div data-depth>
            <p className="text-sm text-muted">Next case study</p>
            <p className="display mt-2 text-[2rem] md:text-[3rem]">{next.name}</p>
          </div>
          <span aria-hidden className="icon-btn size-14 text-xl transition-transform duration-300 group-hover:-rotate-45">→</span>
        </Link>
      </section>
    </>
  );
}
