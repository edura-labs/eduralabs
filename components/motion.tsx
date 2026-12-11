"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";
import Lenis from "lenis";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

/**
 * One place for all page motion, driven by data attributes:
 *  data-speed="0.2"  parallax drift within the parent (positive = slower than scroll)
 *  data-reveal       fade/rise in once when scrolled into view
 *  data-line         statement lines that brighten as they pass the middle
 * Everything is skipped under prefers-reduced-motion. Smooth scrolling starts once; the scroll
 * effects and pointer handlers are re-attached on every page, since the layout stays mounted.
 */
export default function Motion() {
  const path = usePathname();

  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const lenis = new Lenis({ anchors: { offset: -72 }, stopInertiaOnNavigate: true });
    lenis.on("scroll", ScrollTrigger.update);
    const tick = (t: number) => lenis.raf(t * 1000);
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);
    return () => { gsap.ticker.remove(tick); lenis.destroy(); };
  }, []);

  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const ctx = gsap.context(() => {
      gsap.utils.toArray<HTMLElement>("[data-speed]").forEach((el) => {
        const speed = Number(el.dataset.speed);
        // Keep the travel proportional on narrow screens, with a cap on desktop.
        const offset = () => speed * Math.min(100, document.documentElement.clientWidth / 8);
        gsap.fromTo(el, { y: () => -offset() }, {
          y: offset, ease: "none",
          scrollTrigger: {
            trigger: el.parentElement, start: "top bottom", end: "bottom top",
            scrub: true, invalidateOnRefresh: true,
          },
        });
      });
      gsap.utils.toArray<HTMLElement>("[data-reveal]").forEach((el) => {
        gsap.from(el, {
          opacity: 0, y: 28, duration: 0.9, ease: "power3.out",
          scrollTrigger: { trigger: el, start: "top 88%", once: true },
        });
      });
      gsap.utils.toArray<HTMLElement>("[data-line]").forEach((el) => {
        gsap.fromTo(el, { opacity: 0.18 }, {
          opacity: 1, ease: "none",
          scrollTrigger: { trigger: el, start: "top 80%", end: "top 45%", scrub: true },
        });
      });
    });

    // Pointer interactions, mouse and trackpad only:
    //  data-spotlight  a soft light follows the pointer (CSS reads --mx/--my)
    //  data-tilt       the element leans toward the pointer in 3D
    //  data-magnetic   the element drifts a little toward the pointer
    const off: (() => void)[] = [];
    if (matchMedia("(hover: hover) and (pointer: fine)").matches) {
      const on = (el: HTMLElement, type: "pointermove" | "pointerleave", fn: (e: PointerEvent) => void) => {
        el.addEventListener(type, fn);
        off.push(() => el.removeEventListener(type, fn));
      };
      const rel = (el: HTMLElement, e: PointerEvent) => {
        const r = el.getBoundingClientRect();
        return { x: e.clientX - r.left, y: e.clientY - r.top, w: r.width, h: r.height };
      };
      document.querySelectorAll<HTMLElement>("[data-spotlight]").forEach((el) =>
        on(el, "pointermove", (e) => { const p = rel(el, e); el.style.setProperty("--mx", `${p.x}px`); el.style.setProperty("--my", `${p.y}px`); }));
      document.querySelectorAll<HTMLElement>("[data-tilt]").forEach((el) => {
        // the card leans; anything marked data-depth inside it rises toward the viewer
        const layers = el.querySelectorAll<HTMLElement>("[data-depth]");
        gsap.set(el, { transformPerspective: 1100, transformStyle: "preserve-3d" });
        on(el, "pointermove", (e) => {
          const p = rel(el, e);
          gsap.to(el, { rotateY: (p.x / p.w - 0.5) * 8, rotateX: (0.5 - p.y / p.h) * 8, y: -4, duration: 0.6, ease: "power3.out" });
          gsap.to(layers, { z: 36, duration: 0.6, ease: "power3.out" });
        });
        on(el, "pointerleave", () => { gsap.to(el, { rotateX: 0, rotateY: 0, y: 0, duration: 0.9, ease: "power3.out" }); gsap.to(layers, { z: 0, duration: 0.9, ease: "power3.out" }); });
      });
      document.querySelectorAll<HTMLElement>("[data-magnetic]").forEach((el) => {
        on(el, "pointermove", (e) => { const p = rel(el, e); gsap.to(el, { x: (p.x - p.w / 2) * 0.22, y: (p.y - p.h / 2) * 0.32, duration: 0.4, ease: "power3.out" }); });
        on(el, "pointerleave", () => gsap.to(el, { x: 0, y: 0, duration: 0.8, ease: "elastic.out(1, 0.45)" }));
      });
    }

    const refresh = requestAnimationFrame(() => ScrollTrigger.refresh());
    return () => {
      cancelAnimationFrame(refresh);
      off.forEach((f) => f());
      ctx.revert();
    };
  }, [path]);

  return null;
}
