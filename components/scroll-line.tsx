"use client";

import { useEffect, useRef } from "react";

const SECTIONS = ["practices", "work", "launchpad", "about", "contact"];

/**
 * A quiet dotted path down the left gutter, from the hero to the contact form. The dots light in the
 * accent up to wherever the middle of the screen is, and each section's node lights as they reach it.
 * No easing: it tracks the scroll exactly, so it reads as a progress mark, not an animation.
 * Cards that run into the gutter on phones sit above it (it is drawn first, at z-0).
 */
export default function ScrollLine() {
  const wrap = useRef<HTMLDivElement>(null);
  const fill = useRef<HTMLDivElement>(null);
  const nodes = useRef<(HTMLSpanElement | null)[]>([]);

  useEffect(() => {
    const el = wrap.current!, main = el.parentElement!;
    let tops: number[] = [], raf = 0;

    const measure = () => {
      const base = main.getBoundingClientRect().top + scrollY;
      tops = SECTIONS.map((id) => {
        const s = document.getElementById(id);
        return s ? s.getBoundingClientRect().top + scrollY - base + 8 : -1;
      });
      tops.forEach((t, k) => { const n = nodes.current[k]; if (n) n.style.top = `${t}px`; });
      update();
    };
    const update = () => {
      raf = 0;
      const y = scrollY + innerHeight * 0.5 - (main.getBoundingClientRect().top + scrollY);
      const h = Math.max(0, Math.min(y, main.offsetHeight));
      fill.current!.style.height = `${h}px`;
      tops.forEach((t, k) => { const n = nodes.current[k]; if (n) n.toggleAttribute("data-lit", t >= 0 && h >= t); });
    };
    const onScroll = () => { if (!raf) raf = requestAnimationFrame(update); };

    const ro = new ResizeObserver(measure);
    ro.observe(main);
    addEventListener("scroll", onScroll, { passive: true });
    return () => { ro.disconnect(); removeEventListener("scroll", onScroll); cancelAnimationFrame(raf); };
  }, []);

  return (
    <div ref={wrap} aria-hidden className="pointer-events-none absolute inset-y-0 z-0 w-[6px]" style={{ left: "max(5px, calc(50% - 667px))" }}>
      <div className="sl-dots absolute inset-0 text-line-strong opacity-40" />
      <div ref={fill} className="sl-dots absolute inset-x-0 top-0 text-accent">
        <span className="absolute -bottom-1.5 left-1/2 size-2.5 -translate-x-1/2 rounded-full bg-accent shadow-[0_0_14px_3px_var(--accent)]" />
      </div>
      {SECTIONS.map((id, k) => <span key={id} ref={(n) => { nodes.current[k] = n; }} className="sl-node" />)}
    </div>
  );
}
