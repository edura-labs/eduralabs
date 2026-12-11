"use client";

import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";

type Geo = { d: string; w: number; h: number; nodes: { x: number; y: number; at: number }[]; samples: number[] };

/**
 * A dotted path that weaves from the hero to the last section: it swings to the right edge, back to the
 * left, and so on, one swing per section. It sits behind the page (z -1) and fades as it crosses the
 * middle, so it reads as passing into depth behind the content. The dots light in the accent up to the
 * middle of the screen, and each section's node lights as the path reaches it. It tracks the scroll
 * exactly, with no easing, so it reads as a progress mark rather than an animation.
 */
export default function ScrollLine() {
  const path = usePathname();
  const svg = useRef<SVGSVGElement>(null);
  const reveal = useRef<SVGPathElement>(null);
  const head = useRef<SVGCircleElement>(null);
  const [geo, setGeo] = useState<Geo | null>(null);

  // geometry: one waypoint per top-level section of <main>
  useEffect(() => {
    const main = svg.current?.parentElement;
    if (!main) return;
    const build = () => {
      // Measure the layout box so the previous SVG cannot extend its own height.
      const w = main.clientWidth, h = main.clientHeight;
      const edge = Math.max(10, Math.min(40, (w - 1280) / 2 + 24));
      const base = main.getBoundingClientRect().top;
      const secs = Array.from(main.children).filter((c) => c.tagName === "SECTION");
      if (secs.length < 2) return setGeo(null);
      const ys = secs.map((s) => s.getBoundingClientRect().top - base);
      // start below the page header, clear of its text; on a tall hero, part way down the first screen
      const first = secs[0].getBoundingClientRect().height;
      ys[0] = first > innerHeight * 1.2 ? Math.min(innerHeight * 0.55, 420) : first - 24;
      const pts = ys.map((y, i) => ({ x: i % 2 ? w - edge : edge, y: Math.max(y, 0) }));
      pts.push({ x: pts.length % 2 ? w - edge : edge, y: h - 24 });
      let d = `M${pts[0].x} ${pts[0].y}`;
      for (let i = 1; i < pts.length; i++) {
        const a = pts[i - 1], b = pts[i], dy = (b.y - a.y) * 0.5;
        d += ` C${a.x} ${a.y + dy} ${b.x} ${b.y - dy} ${b.x} ${b.y}`;
      }
      // length ↔ y lookup (y always grows along the path), and each node's length
      const probe = document.createElementNS("http://www.w3.org/2000/svg", "path");
      probe.setAttribute("d", d);
      const L = probe.getTotalLength(), N = 400, samples: number[] = [];
      for (let k = 0; k <= N; k++) samples.push(probe.getPointAtLength((L * k) / N).y);
      const lenAt = (y: number) => { let k = 0; while (k < N && samples[k] < y) k++; return (L * k) / N; };
      setGeo({ d, w, h, samples, nodes: pts.slice(0, -1).map((p) => ({ ...p, at: lenAt(p.y) })) });
    };
    build();
    const ro = new ResizeObserver(build);
    ro.observe(main);
    return () => ro.disconnect();
  }, [path]);

  // progress: light the path up to the middle of the screen
  useEffect(() => {
    if (!geo || !svg.current || !reveal.current) return;
    const s = svg.current, r = reveal.current, L = r.getTotalLength(), N = geo.samples.length - 1;
    let raf = 0;
    const update = () => {
      raf = 0;
      const y = innerHeight * 0.55 - s.getBoundingClientRect().top;
      let k = 0;
      while (k < N && geo.samples[k] < y) k++;
      const lit = (L * k) / N;
      r.style.strokeDashoffset = `${L - lit}`;
      const pt = r.getPointAtLength(lit);
      head.current?.setAttribute("cx", `${pt.x}`);
      head.current?.setAttribute("cy", `${pt.y}`);
      s.querySelectorAll<SVGCircleElement>("[data-node]").forEach((n, i) => n.classList.toggle("lit", lit >= geo.nodes[i].at - 1));
    };
    r.style.strokeDasharray = `${L} ${L}`;
    update();
    const onScroll = () => { if (!raf) raf = requestAnimationFrame(update); };
    addEventListener("scroll", onScroll, { passive: true });
    addEventListener("resize", onScroll);
    return () => { removeEventListener("scroll", onScroll); removeEventListener("resize", onScroll); cancelAnimationFrame(raf); };
  }, [geo]);

  return (
    <svg ref={svg} aria-hidden className="scroll-line" width={geo?.w ?? 0} height={geo?.h ?? 0} viewBox={geo ? `0 0 ${geo.w} ${geo.h}` : undefined}>
      {geo && (
        <>
          <defs>
            <mask id="sl-lit" maskUnits="userSpaceOnUse">
              <path ref={reveal} d={geo.d} fill="none" stroke="#fff" strokeWidth="14" />
            </mask>
          </defs>
          <path d={geo.d} className="sl-dim" />
          <path d={geo.d} className="sl-lit" mask="url(#sl-lit)" />
          {geo.nodes.map((n, i) => <circle key={i} data-node cx={n.x} cy={n.y} r="5.5" className="sl-node" />)}
          <circle ref={head} r="4" className="sl-head" />
        </>
      )}
    </svg>
  );
}
