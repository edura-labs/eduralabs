"use client";

import { useEffect, useRef } from "react";
import site from "@/content/site";
import { DOTS } from "@/content/world-dots";

const { global: g } = site;
const SPAN_LAT = DOTS.rows * DOTS.step;
// Equirectangular, in 0..1 of the map box (matches how world-dots.ts was sampled).
const px = (lon: number) => (lon - DOTS.lon0) / 360;
const py = (lat: number) => (DOTS.lat0 - lat) / SPAN_LAT;

const FLY = 1700, HOLD = 1500; // ms per arc, then the city stays lit
const GLAZE = [143, 140, 255], KILN = [255, 122, 92];

function landDots() {
  const A = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789-_";
  const out: [number, number][] = [];
  let i = 0;
  for (const ch of DOTS.data) {
    const v = A.indexOf(ch);
    for (let b = 5; b >= 0; b--, i++) {
      if (i >= DOTS.cols * DOTS.rows) break;
      if ((v >> b) & 1) out.push([((i % DOTS.cols) + 0.5) / DOTS.cols, (Math.floor(i / DOTS.cols) + 0.5) / DOTS.rows]);
    }
  }
  return out;
}

export default function WorldCta() {
  const box = useRef<HTMLDivElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  const labels = useRef<(HTMLSpanElement | null)[]>([]);

  useEffect(() => {
    const el = box.current!, cv = canvas.current!, ctx = cv.getContext("2d")!;
    const dots = landDots();
    const cities = g.cities.map((c) => ({ ...c, x: px(c.lon), y: py(c.lat) }));
    const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
    let W = 0, H = 0, raf = 0, running = false, t0 = performance.now();

    // Live local time on each label: true "we work across time zones" without claiming clients there.
    const clock = (tz: string) => new Intl.DateTimeFormat("en-GB", { hour: "2-digit", minute: "2-digit", timeZone: tz }).format(new Date());
    const setTimes = () => labels.current.forEach((l, k) => {
      const tz = cities[k].tz;
      const t = l?.querySelector("[data-time]");
      if (t) t.textContent = clock(tz);
    });

    const size = () => {
      const r = el.getBoundingClientRect(), d = Math.min(devicePixelRatio || 1, 2);
      W = r.width; H = r.height;
      cv.width = W * d; cv.height = H * d;
      ctx.setTransform(d, 0, 0, d, 0, 0);
      if (!running) draw(performance.now());
    };

    // bezier point on the arc from one city to the next, lifted toward the top
    type P = { x: number; y: number };
    const prev = (k: number) => cities[(k - 1 + cities.length) % cities.length];
    const arc = (a: P, c: P, s: number) => {
      const x0 = a.x * W, y0 = a.y * H, x1 = c.x * W, y1 = c.y * H;
      const cx = (x0 + x1) / 2, cy = Math.min(y0, y1) - Math.hypot(x1 - x0, y1 - y0) * 0.35;
      const u = 1 - s;
      return [u * u * x0 + 2 * u * s * cx + s * s * x1, u * u * y0 + 2 * u * s * cy + s * s * y1];
    };

    function draw(now: number) {
      const ms = Math.max(0, now - t0), step = FLY + HOLD; // rAF time can trail t0 by a frame
      const active = Math.floor(ms / step) % cities.length, phase = (ms % step) / FLY; // phase > 1: landed
      // lights: the city the current light leaves from (kiln, pulsing); the last few landed cities fading out
      const from = prev(active);
      const lights: { x: number; y: number; k: number; c: number[] }[] = reduced ? [] : [{ x: from.x * W, y: from.y * H, k: 0.6 + 0.25 * Math.sin(now / 600), c: KILN }];
      const lit = new Set<number>();
      if (reduced) cities.forEach((c, k) => { lights.push({ x: c.x * W, y: c.y * H, k: 0.7, c: GLAZE }); lit.add(k); });
      else for (let back = 0; back < 3; back++) {
        const k = (active - back + cities.length) % cities.length;
        if (back === 0 && phase < 1) continue; // still in flight
        const age = back * (step / FLY) + phase - 1; // time since it landed, in flight lengths
        const fade = Math.max(0, 1 - age / 2.6);
        if (fade <= 0) continue;
        lights.push({ x: cities[k].x * W, y: cities[k].y * H, k: fade, c: GLAZE });
        lit.add(k);
      }

      ctx.clearRect(0, 0, W, H);
      const sx = W / DOTS.cols, R = sx * 9, r = Math.max(0.9, sx * 0.26);
      for (const [dx, dy] of dots) {
        const x = dx * W, y = dy * H;
        let a = 0.14, rr = 255, gg = 255, bb = 255, best = 0;
        for (const L of lights) {
          const d = Math.hypot(x - L.x, y - L.y);
          if (d < R) { const w = L.k * (1 - d / R) ** 2; if (w > best) { best = w; [rr, gg, bb] = L.c; } }
        }
        a += best * 0.85;
        ctx.fillStyle = best > 0.04 ? `rgba(${rr},${gg},${bb},${a})` : `rgba(255,255,255,${a})`;
        ctx.beginPath(); ctx.arc(x, y, r * (1 + best * 0.6), 0, 7); ctx.fill();
      }

      // arcs: faint trail for lit cities, bright head on the one in flight
      ctx.lineWidth = 1.6; ctx.lineCap = "round";
      const trace = (a: P, c: P, s0: number, s1: number, alpha: number) => {
        ctx.strokeStyle = `rgba(${GLAZE.join(",")},${alpha})`; ctx.beginPath();
        for (let s = s0; s <= s1 + 1e-6; s += 0.02) { const [x, y] = arc(a, c, Math.min(s, s1)); if (s === s0) ctx.moveTo(x, y); else ctx.lineTo(x, y); }
        ctx.stroke();
      };
      lit.forEach((k) => trace(prev(k), cities[k], 0, 1, 0.32));
      if (!reduced && phase < 1) {
        const e = phase < 0.5 ? 2 * phase * phase : 1 - (-2 * phase + 2) ** 2 / 2; // ease in-out
        trace(from, cities[active], Math.max(0, e - 0.3), e, 0.95);
        const [hx, hy] = arc(from, cities[active], e);
        ctx.fillStyle = "#fff"; ctx.beginPath(); ctx.arc(hx, hy, 2.4, 0, 7); ctx.fill();
      }
      // landing rings
      lights.filter((L) => L.c === GLAZE).forEach((L) => {
        const ring = ((now / 1400) % 1);
        ctx.strokeStyle = `rgba(${L.c.join(",")},${(1 - ring) * L.k * 0.8})`;
        ctx.beginPath(); ctx.arc(L.x, L.y, 4 + ring * 16, 0, 7); ctx.stroke();
      });
      if (!reduced) { ctx.fillStyle = `rgb(${KILN.join(",")})`; ctx.beginPath(); ctx.arc(from.x * W, from.y * H, 3.2, 0, 7); ctx.fill(); }

      const origin = cities.indexOf(from);
      labels.current.forEach((l, k) => { if (l) l.dataset.on = lit.has(k) || (!reduced && k === origin) ? "1" : ""; });
    }

    const loop = (now: number) => { draw(now); raf = requestAnimationFrame(loop); };
    const io = new IntersectionObserver(([e]) => {
      if (reduced) return;
      if (e.isIntersecting && !running) { running = true; t0 = performance.now(); raf = requestAnimationFrame(loop); }
      if (!e.isIntersecting && running) { running = false; cancelAnimationFrame(raf); }
    });
    const ro = new ResizeObserver(size);
    ro.observe(el); io.observe(el);
    setTimes();
    const tick = setInterval(setTimes, 30_000);
    return () => { cancelAnimationFrame(raf); io.disconnect(); ro.disconnect(); clearInterval(tick); };
  }, []);

  const pins = g.cities;

  return (
    <section aria-labelledby="global-title" className="px-4 py-16 md:px-10">
      <div className="world-card relative mx-auto max-w-7xl overflow-hidden rounded-[36px] px-6 pt-20 text-center md:pt-24">
        {/* the map sits under the copy (not behind it) so city labels never cover words; it fades in at its top edge */}
        <div className="relative mx-auto max-w-3xl">
          <p className="label !text-[#A9A6FF]">{g.eyebrow}</p>
          <h2 id="global-title" className="display mt-5 text-[2.5rem] text-[#F5F6FA] md:text-[4.25rem]">{g.headline}</h2>
          <p className="mx-auto mt-5 max-w-xl text-lg text-[#A4AAC0]">{g.sub}</p>
          <div className="mt-10 flex flex-wrap justify-center gap-4">
            <a href={g.cta.href} className="btn-primary" data-magnetic>{g.cta.label}</a>
            <a href={`mailto:${site.contact.email}`} className="btn-glass" data-magnetic>{site.contact.email}</a>
          </div>
        </div>
        <div ref={box} aria-hidden data-speed="0.18" className="world-map pointer-events-none relative left-1/2 -mt-10 aspect-[180/67] w-[175%] -translate-x-1/2 md:-mt-16 md:w-[min(100%,1240px)]">
          <canvas ref={canvas} className="absolute inset-0 size-full" />
          {pins.map((p, k) => (
            <span
              key={p.name}
              ref={(n) => { labels.current[k] = n; }}
              className="world-pin absolute -translate-x-1/2 translate-y-3"
              style={{ left: `${px(p.lon) * 100}%`, top: `${py(p.lat) * 100}%` }}
            >
              <span className="font-medium">{p.name}</span>
              <span data-time className="ml-1.5 font-mono opacity-60" />
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
