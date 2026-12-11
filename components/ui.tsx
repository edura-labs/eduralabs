import Image from "next/image";
import Link from "next/link";
import type { Project, Shot } from "@/content/work";

export function Logo() {
  return <span role="img" aria-label="Eduralabs" className="block h-7 w-[122px] bg-[var(--ink)] [mask:url(/brand/logo.svg)_no-repeat_left/contain]" />;
}

export function SectionHead({ label, title, intro }: { label: string; title: string; intro?: string }) {
  return (
    <div className="max-w-3xl">
      <p className="label">{label}</p>
      <h2 className="display mt-4 text-[2.25rem] md:text-[3.5rem]" data-reveal>{title}</h2>
      {intro && <p className="mt-5 text-lg leading-relaxed text-muted" data-reveal>{intro}</p>}
    </div>
  );
}

/** Top of every inner page: eyebrow, big title, intro, on the grid backdrop. */
export function PageHead({ label, title, intro, children }: { label: string; title: string; intro?: string; children?: React.ReactNode }) {
  return (
    <section className="grid-bg relative overflow-hidden px-6 pb-16 pt-36 md:px-10 md:pb-24 md:pt-44">
      <div className="mx-auto max-w-7xl">
        <p className="label flex items-center gap-2.5"><span className="dot" />{label}</p>
        <h1 className="display mt-5 max-w-4xl text-[2.75rem] md:text-[5rem]">{title}</h1>
        {intro && <p className="mt-6 max-w-2xl text-lg leading-relaxed text-muted md:text-xl">{intro}</p>}
        {children}
      </div>
    </section>
  );
}

export function List({ title, items }: { title: string; items: readonly string[] }) {
  return (
    <div>
      <h3 className="label">{title}</h3>
      <ul className="mt-5 grid gap-3">
        {items.map((it) => <li key={it} className="flex items-start gap-3 text-lg"><span className="dot mt-3" />{it}</li>)}
      </ul>
    </div>
  );
}

/** Brand tile composition: stands in for a project until its screenshots are added. */
export function Tiles({ seed }: { seed: number }) {
  const accentAt = seed % 3;
  return (
    <div aria-hidden className="absolute inset-0">
      {[0, 1, 2].map((k) => (
        <div
          key={k}
          data-depth
          className={`absolute rounded-[31.25%] rounded-bl-none shadow-[var(--shadow-soft)] ${k === accentAt ? "bg-accent" : "bg-surface"}`}
          style={{ width: `${[46, 30, 20][k]}%`, aspectRatio: "1", left: `${[14 + seed * 6, 52 - seed * 4, 66 - seed * 10][k]}%`, top: `${[22, 12 + seed * 8, 56 - seed * 4][k]}%` }}
        >
          {k === accentAt && <span className="absolute left-[62%] top-[37%] size-[28%] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[var(--surface)] shadow-[inset_3px_3px_8px_rgb(0_0_0/0.3)]" />}
        </div>
      ))}
    </div>
  );
}

/** A screenshot in a device frame: a browser window for desktop shots, a phone for mobile ones. */
export function Frame({ shot, priority = false, className = "" }: { shot: Shot; priority?: boolean; className?: string }) {
  if (shot.kind === "mobile") {
    return (
      <div className={`phone ${className}`}>
        <Image src={shot.src} alt={shot.alt} width={shot.w} height={shot.h} sizes="(min-width: 768px) 280px, 60vw" priority={priority} className="block h-auto w-full rounded-[1.6rem]" />
      </div>
    );
  }
  return (
    <div className={`browser ${className}`}>
      <div className="browser-bar" aria-hidden><span /><span /><span /></div>
      <Image src={shot.src} alt={shot.alt} width={shot.w} height={shot.h} sizes="(min-width: 1024px) 900px, 95vw" priority={priority} className="block h-auto w-full" />
    </div>
  );
}

/** The picture for a project card: up to three phones fanned out, one browser window, or brand tiles. */
export function Cover({ p, seed, priority = false }: { p: Project; seed: number; priority?: boolean }) {
  const mobile = p.shots.filter((s) => s.kind === "mobile").slice(0, 3);
  const desk = p.shots.find((s) => s.kind === "desktop");
  return (
    <div className="cover relative aspect-[4/3] overflow-hidden rounded-[var(--radius-xl)]">
      {desk ? (
        <div data-depth className="absolute inset-x-[7%] top-[10%]"><Frame shot={desk} priority={priority} /></div>
      ) : mobile.length ? (
        <div className="absolute inset-0 flex items-start justify-center gap-[4%] pt-[9%]">
          {mobile.map((s, i) => (
            <div key={s.src} data-depth className="w-[27%]" style={{ marginTop: `${[8, 0, 8][i]}%` }}><Frame shot={s} priority={priority && i === 1} /></div>
          ))}
        </div>
      ) : (
        <Tiles seed={seed} />
      )}
    </div>
  );
}

/** A project card linking to its case study. Every card leans toward the pointer (data-tilt). */
export function ProjectCard({ p, i }: { p: Project; i: number }) {
  return (
    <Link href={`/work/${p.slug}`} data-tilt data-spotlight className="card group block p-3 md:p-4" data-reveal>
      <Cover p={p} seed={i} />
      <div className="flex items-start justify-between gap-6 px-3 pb-3 pt-6 md:px-4">
        <div>
          <p className="text-sm text-muted">{p.sector}{p.kind === "product" ? " · Our product" : ""}{p.status === "in-progress" ? " · In progress" : ""}</p>
          <h3 className="display mt-2 text-[1.75rem] md:text-[2.25rem]">{p.name}</h3>
          <p className="mt-3 max-w-md text-muted">{p.summary}</p>
        </div>
        <span aria-hidden className="icon-btn size-11 shrink-0 transition-transform duration-300 group-hover:-rotate-45">→</span>
      </div>
    </Link>
  );
}
