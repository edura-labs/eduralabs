import Image from "next/image";
import site from "@/content/site";
import Hero from "@/components/hero";
import Motion from "@/components/motion";
import ScrollTop from "@/components/scroll-top";
import ContactForm from "@/components/contact-form";
import WorldCta from "@/components/world-cta";
import ScrollLine from "@/components/scroll-line";
import Cursor from "@/components/cursor";
import ThemeToggle from "@/components/theme";

const { nav, statement, practices, work, process, launchpad, about, contact, footer } = site;

export default function Home() {
  return (
    <>
      <Motion />
      <Nav />
      <main className="relative">
        <ScrollLine />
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
            {practices.items.map((p) => (
              <article key={p.id} data-reveal className="card p-8 md:p-10">
                <h3 className="display text-2xl md:text-3xl">{p.name}</h3>
                <p className="mt-4 text-muted">{p.summary}</p>
                <ul className="mt-8 flex flex-wrap gap-3">
                  {p.points.map((pt) => (
                    <li key={pt} className="neu-out-sm rounded-full px-4 py-2 text-sm">{pt}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </section>

        {/* Work */}
        <section id="work" className="mx-auto max-w-7xl px-6 py-24 md:px-10">
          <SectionHead label="Selected work" title={work.intro} />
          <div className="mt-14 grid gap-24 md:gap-32">
            {work.items.map((w, i) => (
              <article key={w.id} className={`grid items-center gap-10 md:grid-cols-12 ${i % 2 ? "md:[&>*:first-child]:order-2" : ""}`}>
                <Tiles seed={i} />
                <div data-reveal className="md:col-span-5">
                  <p className="label">{w.sector}</p>
                  <h3 className="display mt-3 text-[1.75rem] md:text-[2.75rem]">{w.name}</h3>
                  <p className="mt-5 text-lg leading-relaxed text-muted">{w.summary}</p>
                  <ul className="mt-6 flex flex-wrap gap-x-5 gap-y-2 text-sm">
                    {w.role.map((r) => <li key={r} className="flex items-center gap-2"><span className="dimple" />{r}</li>)}
                  </ul>
                  <a href={w.url} target="_blank" rel="noopener" className="mt-8 inline-flex items-center gap-2 font-medium text-accent underline-offset-4 hover:underline">
                    Visit {new URL(w.url).hostname} <span aria-hidden>↗</span>
                  </a>
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* Process */}
        <section className="mx-auto max-w-7xl px-6 py-24 md:px-10">
          <SectionHead label="How we work" title="From first call to a product people use." />
          <ol className="mt-14 grid gap-10 md:grid-cols-4">
            {process.steps.map((s, i) => (
              <li key={s.name} data-reveal className="border-t border-line pt-6">
                <span className="label">Step {i + 1}</span>
                <h3 className="display mt-3 text-2xl">{s.name}</h3>
                <p className="mt-3 text-muted">{s.body}</p>
              </li>
            ))}
          </ol>
        </section>

        {/* Launchpad */}
        <section id="launchpad" className="px-4 py-24 md:px-10">
          <div className="card relative mx-auto max-w-7xl overflow-hidden px-6 py-16 md:px-16 md:py-24">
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
            <a href={launchpad.cta.href} className="btn-primary relative mt-12">{launchpad.cta.label}</a>
          </div>
        </section>

        {/* About */}
        <section id="about" className="mx-auto grid max-w-7xl items-center gap-14 px-6 py-32 md:grid-cols-12 md:px-10">
          <div className="md:col-span-7">
            <p className="label">About</p>
            <h2 className="display mt-4 text-[2.25rem] md:text-[4rem]" data-reveal>{about.headline}</h2>
            <p className="mt-6 max-w-2xl text-lg leading-relaxed text-muted" data-reveal>
              {about.body} <a href={about.founderUrl} target="_blank" rel="noopener" className="text-accent underline underline-offset-4">Meet Gideon</a>.
            </p>
          </div>
          <figure className="mx-auto w-full max-w-sm md:col-span-5" data-reveal>
            <div data-speed="0.12" className="relative aspect-[4/5] overflow-hidden rounded-[31.25%] rounded-bl-none bg-[var(--surface-2)] shadow-[var(--shadow-soft)]">
              <Image src={about.founder.photo} alt={`${about.founder.name}, ${about.founder.role} of Eduralabs`} fill sizes="(min-width: 768px) 384px, 90vw" className="object-cover object-top" />
            </div>
            <figcaption className="mt-5 flex items-center gap-3">
              <span className="dimple" />
              <span><span className="font-medium">{about.founder.name}</span> <span className="text-muted">· {about.founder.role}</span></span>
            </figcaption>
          </figure>
        </section>

        <WorldCta />

        {/* Contact */}
        <section id="contact" className="mx-auto max-w-5xl px-6 pb-32 md:px-10">
          <div className="grid gap-12 md:grid-cols-5">
            <div className="md:col-span-2">
              <h2 className="display text-[2.25rem] md:text-[3.25rem]">{contact.headline}</h2>
              <p className="mt-5 text-lg text-muted">{contact.sub}</p>
              <a href={`mailto:${contact.email}`} className="mt-6 inline-block font-medium text-accent underline underline-offset-4">{contact.email}</a>
            </div>
            <div className="md:col-span-3"><ContactForm /></div>
          </div>
        </section>
      </main>

      <footer className="overflow-hidden border-t border-line">
        <div className="mx-auto flex max-w-7xl flex-col gap-8 px-6 py-12 md:flex-row md:items-center md:justify-between md:px-10">
          <div>
            <Logo />
            <p className="mt-3 text-sm text-muted">{footer.tagline}</p>
          </div>
          <nav aria-label="Footer" className="flex flex-wrap gap-x-6 gap-y-3 text-sm">
            {nav.links.map((l) => <a key={l.href} href={l.href} className="hover:text-accent">{l.label}</a>)}
            <a href={footer.linkedin} target="_blank" rel="noopener" className="hover:text-accent">LinkedIn</a>
            <a href={`mailto:${contact.email}`} className="hover:text-accent">{contact.email}</a>
          </nav>
          <p className="text-sm text-muted">© Eduralabs</p>
        </div>
        <p className="footer-wordmark" aria-hidden>eduralabs</p>
      </footer>
      <ScrollTop />
      <Cursor />
    </>
  );
}

function Nav() {
  return (
    <header className="fixed inset-x-0 top-0 z-50">
      <div className="mx-auto mt-3 flex max-w-7xl items-center justify-between rounded-full px-4 py-2 backdrop-blur-md [background:color-mix(in_srgb,var(--surface)_72%,transparent)] md:mx-6 xl:mx-auto">
        <a href="#" aria-label="Eduralabs home"><Logo /></a>
        <nav aria-label="Primary" className="hidden items-center gap-8 text-sm md:flex">
          {nav.links.map((l) => <a key={l.href} href={l.href} className="hover:text-accent">{l.label}</a>)}
        </nav>
        <div className="flex items-center gap-3">
          <ThemeToggle />
          <a href={nav.cta.href} className="btn-primary !min-h-11 !px-4 text-sm md:!px-5">{nav.cta.label}</a>
        </div>
      </div>
    </header>
  );
}

function Logo() {
  return <span role="img" aria-label="Eduralabs" className="block h-7 w-[122px] bg-[var(--ink)] [mask:url(/brand/logo.svg)_no-repeat_left/contain]" />;
}

function SectionHead({ label, title }: { label: string; title: string }) {
  return (
    <div className="max-w-3xl">
      <p className="label">{label}</p>
      <h2 className="display mt-4 text-[2.25rem] md:text-[3.5rem]" data-reveal>{title}</h2>
    </div>
  );
}

function List({ title, items }: { title: string; items: readonly string[] }) {
  return (
    <div>
      <h3 className="label">{title}</h3>
      <ul className="mt-5 grid gap-3">
        {items.map((it) => <li key={it} className="flex items-center gap-3 text-lg"><span className="dimple" />{it}</li>)}
      </ul>
    </div>
  );
}

/** Abstract tile composition standing in for project imagery (swap for real screenshots later). */
function Tiles({ seed }: { seed: number }) {
  const accentAt = seed % 3;
  return (
    <div aria-hidden className="relative aspect-[4/3] overflow-hidden rounded-[36px] md:col-span-7 neu-in">
      {[0, 1, 2].map((k) => (
        <div
          key={k}
          data-speed={[0.12, 0.28, 0.45][k]}
          className={`absolute rounded-[31.25%] rounded-bl-none shadow-[var(--shadow-soft)] ${k === accentAt ? "bg-accent" : "bg-[var(--surface-2)]"}`}
          style={{
            width: `${[46, 30, 20][k]}%`, aspectRatio: "1",
            left: `${[14 + seed * 6, 52 - seed * 4, 66 - seed * 10][k]}%`,
            top: `${[22, 12 + seed * 8, 56 - seed * 4][k]}%`,
          }}
        >
          {k === accentAt && <span className="absolute left-[62%] top-[37%] size-[28%] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[var(--surface)] shadow-[inset_3px_3px_8px_rgb(0_0_0/0.3)]" />}
        </div>
      ))}
    </div>
  );
}
