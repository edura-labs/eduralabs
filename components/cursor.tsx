"use client";

import { useEffect, useRef } from "react";

const HOVER = "a, button, [role='radio'], summary, label, select";

/**
 * A dot that sits exactly on the pointer, with a ring and glow that follow with a little lag. Inverts
 * against whatever is under it, so it reads on putty, ink and the world band alike.
 * Mouse and trackpad only: touch, reduced motion and form fields keep the system cursor.
 */
export default function Cursor() {
  const dot = useRef<HTMLDivElement>(null);
  const ring = useRef<HTMLDivElement>(null);
  const glow = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!matchMedia("(hover: hover) and (pointer: fine)").matches || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const root = document.documentElement, d = dot.current!, r = ring.current!, g = glow.current!;
    root.classList.add("has-cursor");
    let x = -100, y = -100, rx = x, ry = y, raf = 0;

    const loop = () => {
      rx += (x - rx) * 0.18; ry += (y - ry) * 0.18;
      g.style.transform = r.style.transform = `translate3d(${rx}px, ${ry}px, 0)`;
      raf = Math.abs(x - rx) + Math.abs(y - ry) > 0.1 ? requestAnimationFrame(loop) : 0;
    };
    const move = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      x = e.clientX; y = e.clientY;
      d.style.transform = `translate3d(${x}px, ${y}px, 0)`;
      if (!g.dataset.on) {
        rx = x; ry = y;
        g.style.transform = r.style.transform = d.style.transform;
      }
      d.dataset.on = r.dataset.on = g.dataset.on = "1";
      r.toggleAttribute("data-hover", !!(e.target as Element).closest?.(HOVER));
      if (!raf) raf = requestAnimationFrame(loop);
    };
    const hide = () => { delete d.dataset.on; delete r.dataset.on; delete g.dataset.on; };
    const down = () => r.setAttribute("data-down", "");
    const up = () => r.removeAttribute("data-down");

    addEventListener("pointermove", move, { passive: true });
    addEventListener("pointerdown", down);
    addEventListener("pointerup", up);
    document.addEventListener("pointerleave", hide);
    return () => {
      root.classList.remove("has-cursor");
      cancelAnimationFrame(raf);
      removeEventListener("pointermove", move); removeEventListener("pointerdown", down); removeEventListener("pointerup", up);
      document.removeEventListener("pointerleave", hide);
    };
  }, []);

  return (
    <>
      <div ref={glow} className="cur-glow" aria-hidden />
      <div ref={ring} className="cur-ring" aria-hidden />
      <div ref={dot} className="cur-dot" aria-hidden />
    </>
  );
}
