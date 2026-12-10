"use client";

import { useSyncExternalStore } from "react";

export type Pref = "light" | "dark" | "system";
const PREFS: Pref[] = ["light", "dark", "system"];
const KEY = "theme";

/** Runs in <head> before paint so the page never flashes the wrong theme. */
export const themeScript = `(function(){try{var p=localStorage.getItem('${KEY}')||'system';var d=p==='dark'||(p==='system'&&matchMedia('(prefers-color-scheme: dark)').matches);var r=document.documentElement;r.dataset.theme=d?'dark':'light';r.dataset.themePref=p;matchMedia('(prefers-color-scheme: dark)').addEventListener('change',function(e){if(r.dataset.themePref==='system')r.dataset.theme=e.matches?'dark':'light'})}catch(e){}})()`;

const resolve = (p: Pref) =>
  p === "dark" || (p === "system" && matchMedia("(prefers-color-scheme: dark)").matches) ? "dark" : "light";

/** Subscribe to <html data-theme*> changes (from this toggle, the OS, or another tab's head script). */
export function useHtmlAttr(attr: string, fallback: string) {
  return useSyncExternalStore(
    (cb) => {
      const mo = new MutationObserver(cb);
      mo.observe(document.documentElement, { attributes: true, attributeFilter: [attr] });
      return () => mo.disconnect();
    },
    () => document.documentElement.getAttribute(attr) ?? fallback,
    () => fallback,
  );
}

function setTheme(next: Pref, from: HTMLElement) {
  const root = document.documentElement;
  try { localStorage.setItem(KEY, next); } catch {}
  const apply = () => { root.dataset.themePref = next; root.dataset.theme = resolve(next); };

  const same = resolve(next) === root.dataset.theme;
  if (same || !document.startViewTransition || matchMedia("(prefers-reduced-motion: reduce)").matches) return apply();

  // Depth transition: the old page sinks back and tilts away while the new one
  // expands as a lens from the toggle, slightly over-scaled so it "lands" forward.
  const { left, top, width, height } = from.getBoundingClientRect();
  const x = left + width / 2, y = top + height / 2;
  const r = Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y));
  root.style.setProperty("--vt-x", `${x}px`);
  root.style.setProperty("--vt-y", `${y}px`);

  const vt = document.startViewTransition(apply);
  vt.ready.then(() => {
    const opts = { duration: 950, easing: "cubic-bezier(.7,0,.2,1)", fill: "both" as const };
    root.animate(
      { clipPath: [`circle(0px at ${x}px ${y}px)`, `circle(${r}px at ${x}px ${y}px)`], transform: ["scale(1.08)", "scale(1)"], filter: ["blur(6px)", "blur(0)"] },
      { ...opts, pseudoElement: "::view-transition-new(root)" },
    );
    root.animate(
      { transform: ["perspective(1400px) translateZ(0) rotateX(0deg)", "perspective(1400px) translateZ(-260px) rotateX(7deg)"], filter: ["brightness(1)", "brightness(.55)"], borderRadius: ["0px", "36px"] },
      { ...opts, pseudoElement: "::view-transition-old(root)" },
    );
  });
}

const ICONS: Record<Pref, React.ReactNode> = {
  light: <><circle cx="12" cy="12" r="4" /><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" /></>,
  dark: <path d="M20 14.5A8 8 0 0 1 9.5 4a8 8 0 1 0 10.5 10.5Z" />,
  system: <><rect x="3" y="4" width="18" height="12" rx="2" /><path d="M8 20h8M12 16v4" /></>,
};
const Icon = ({ p }: { p: Pref }) => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden>{ICONS[p]}</svg>
);
const LABEL: Record<Pref, string> = { light: "Light", dark: "Dark", system: "System" };

export default function ThemeToggle() {
  const pref = useHtmlAttr("data-theme-pref", "system") as Pref;

  return (
    <>
      {/* compact: one button that cycles */}
      <button
        type="button"
        onClick={(e) => setTheme(PREFS[(PREFS.indexOf(pref) + 1) % 3], e.currentTarget)}
        aria-label={`Theme: ${LABEL[pref]}. Switch theme`}
        className="icon-btn size-11 md:hidden"
      >
        <Icon p={pref} />
      </button>

      {/* regular: a segmented control; the active option sits on a raised pill */}
      <div role="radiogroup" aria-label="Theme" className="hidden items-center gap-0.5 rounded-full bg-surface-2 p-1 shadow-[inset_0_0_0_1px_var(--line)] md:flex">
        {PREFS.map((p) => (
          <button
            key={p}
            type="button"
            role="radio"
            aria-checked={pref === p}
            aria-label={LABEL[p]}
            title={LABEL[p]}
            onClick={(e) => setTheme(p, e.currentTarget)}
            className={`grid size-9 place-items-center rounded-full transition-[background,box-shadow,color] duration-300 ${pref === p ? "bg-surface text-accent shadow-[var(--shadow-soft)]" : "text-muted hover:text-ink"}`}
          >
            <Icon p={p} />
          </button>
        ))}
      </div>
    </>
  );
}
