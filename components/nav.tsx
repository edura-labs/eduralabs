"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import site from "@/content/site";
import ThemeToggle from "./theme";
import { Logo } from "./ui";

const { nav } = site;

/** Letter roll (as on gideonchukwuoma.com and elinaacademy.com): two stacked copies of each letter slide up on hover/focus. */
export function Roll({ text, delay = 0 }: { text: string; delay?: number }) {
  return (
    <>
      <span className="sr-only">{text}</span>
      <span className="roll" aria-hidden="true">
        {Array.from(text, (c, i) => (
          <span key={i} className="roll-letter">
            <span className="roll-track" style={{ transitionDelay: `${delay + i * 14}ms` }}>
              <span>{c === " " ? " " : c}</span>
              <span>{c === " " ? " " : c}</span>
            </span>
          </span>
        ))}
      </span>
    </>
  );
}

export default function Nav() {
  const path = usePathname();
  const [open, setOpen] = useState(false);
  const pill = useRef<HTMLDivElement>(null);
  const isCurrent = (href: string) => (href === "/" ? path === "/" : path.startsWith(href));

  // the glass pill catches the pointer as a light on its edge (--lx/--ly/--lin)
  useEffect(() => {
    const el = pill.current;
    if (!el || !matchMedia("(hover: hover) and (pointer: fine)").matches) return;
    const move = (e: PointerEvent) => {
      const r = el.getBoundingClientRect();
      el.style.setProperty("--lx", `${((e.clientX - r.left) / r.width) * 100}%`);
      el.style.setProperty("--ly", `${((e.clientY - r.top) / r.height) * 100}%`);
    };
    const enter = () => el.style.setProperty("--lin", "1");
    const leave = () => el.style.setProperty("--lin", "0");
    el.addEventListener("pointermove", move);
    el.addEventListener("pointerenter", enter);
    el.addEventListener("pointerleave", leave);
    return () => { el.removeEventListener("pointermove", move); el.removeEventListener("pointerenter", enter); el.removeEventListener("pointerleave", leave); };
  }, []);

  // close the sheet on Escape or when the window grows past phone width (links close it on click)
  useEffect(() => {
    if (!open) return;
    document.documentElement.style.overflow = "hidden";
    const key = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    const mq = matchMedia("(min-width: 768px)");
    const grow = () => mq.matches && setOpen(false);
    addEventListener("keydown", key);
    mq.addEventListener("change", grow);
    return () => { document.documentElement.style.overflow = ""; removeEventListener("keydown", key); mq.removeEventListener("change", grow); };
  }, [open]);

  return (
    <header className="pointer-events-none fixed inset-x-3 top-3 z-50 flex justify-center md:inset-x-6">
      <div ref={pill} className="nav-pill glass pointer-events-auto flex w-full max-w-7xl items-center justify-between gap-2 rounded-full py-1.5 pl-4 pr-1.5 md:pl-6">
        <Link href="/" aria-label="Eduralabs home" className="flex min-h-11 items-center"><Logo /></Link>
        <nav aria-label="Primary" className="hidden md:block">
          <ul className="flex items-center gap-1">
            {nav.links.map((l) => (
              <li key={l.href}>
                <Link href={l.href} aria-current={isCurrent(l.href) ? "page" : undefined} className="nav-tab">
                  <Roll text={l.label} />
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <div className="flex items-center gap-2">
          <ThemeToggle />
          <Link href={nav.cta.href} className="btn-primary !hidden !min-h-11 !px-5 text-sm md:!inline-flex" data-magnetic><Roll text={nav.cta.label} /></Link>
          <button type="button" onClick={() => setOpen(true)} aria-expanded={open} aria-controls="site-menu" className="icon-btn !min-h-11 gap-2 px-4 text-sm font-medium md:!hidden">
            <Roll text="Menu" />
          </button>
        </div>
      </div>

      {open && (
        <div id="site-menu" role="dialog" aria-modal="true" aria-label="Site menu" className="menu-sheet pointer-events-auto fixed inset-0 z-50 flex flex-col">
          <div className="flex items-center justify-between px-7 pt-5">
            <Logo />
            <button type="button" onClick={() => setOpen(false)} className="icon-btn !min-h-11 px-4 text-sm font-medium" autoFocus>Close</button>
          </div>
          <ul className="mt-14 grid gap-2 px-7">
            {[{ href: "/", label: "Home" }, ...nav.links].map((l, i) => (
              <li key={l.href} className="menu-item" style={{ animationDelay: `${60 + i * 55}ms` }}>
                <Link href={l.href} onClick={() => setOpen(false)} aria-current={isCurrent(l.href) ? "page" : undefined} className="display block py-2 text-[2.75rem] aria-[current=page]:text-accent">{l.label}</Link>
              </li>
            ))}
          </ul>
          <Link href={nav.cta.href} onClick={() => setOpen(false)} className="btn-primary mx-7 mt-auto mb-10 justify-center">{nav.cta.label}</Link>
        </div>
      )}
    </header>
  );
}
