import { cacheLife } from "next/cache";
import Link from "next/link";
import site from "@/content/site";
import { Logo } from "./ui";

const { nav, footer, contact } = site;

export default async function Footer() {
  // Cached because Next can't prerender an uncached new Date(); "days" refreshes the year daily.
  "use cache";
  cacheLife("days");
  const year = new Date().getFullYear();
  return (
    <footer className="grid-bg relative overflow-hidden border-t border-line">
      <div className="mx-auto grid max-w-7xl gap-10 px-6 py-14 md:grid-cols-4 md:px-10">
        <div className="md:col-span-2">
          <Logo />
          <p className="mt-4 max-w-sm text-muted">{footer.tagline}</p>
          <a href={`mailto:${contact.email}`} className="mt-6 inline-block text-lg font-medium text-accent underline-offset-4 hover:underline">{contact.email}</a>
        </div>
        <nav aria-label="Footer">
          <p className="text-sm text-muted">Explore</p>
          <ul className="mt-4 grid gap-2">
            {[{ href: "/", label: "Home" }, ...nav.links].map((l) => <li key={l.href}><Link href={l.href} className="hover:text-accent">{l.label}</Link></li>)}
          </ul>
        </nav>
        <div>
          <p className="text-sm text-muted">Elsewhere</p>
          <ul className="mt-4 grid gap-2">
            <li><a href={footer.linkedin} target="_blank" rel="noopener" className="hover:text-accent">LinkedIn ↗</a></li>
            <li><Link href="/launchpad" className="hover:text-accent">Apply to Launchpad</Link></li>
            <li><Link href={footer.privacy.href} className="inline-flex min-h-11 items-center hover:text-accent">{footer.privacy.label}</Link></li>
          </ul>
          <p className="mt-8 text-sm text-muted">© {year} Eduralabs · Remote-first, worldwide</p>
        </div>
      </div>
      <p className="footer-wordmark" aria-hidden>eduralabs</p>
    </footer>
  );
}
