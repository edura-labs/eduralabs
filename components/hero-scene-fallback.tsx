import { useId } from "react";

type Props = { accent: string; surface: string; spark?: string; className?: string };

// Front elevation of HeroScene's assembled form (same layout, 1 unit = 100 SVG units).
// [x-centre, y-bottom, width, height, kind]
const BLOCKS: [number, number, number, number, ("accent" | "spark")?][] = [
  [0, 0, 2.2, 0.5],
  [-0.56, 0.5, 1.05, 1.0],
  [0.56, 0.5, 1.05, 0.5],
  [0.56, 1.0, 1.05, 0.5],
  [0, 1.5, 2.2, 0.5],
  [-0.6, 2.0, 0.55, 0.55],
  [0.55, 2.0, 0.8, 0.34, "accent"],
  [1.5, 0, 0.55, 0.55],
  [1.5, 0.55, 0.3, 0.3, "spark"],
];

const G = 4.5; // gap, SVG units
const U = 100;

/**
 * Static, dependency-free stand-in for <HeroScene>: reduced motion, no WebGL, or while loading.
 * Fills its box and mirrors the canvas composition: right half on wide boxes, lower-centre on tall ones.
 */
export default function HeroSceneFallback({ accent, surface, spark, className }: Props) {
  const id = useId().replace(/[^a-zA-Z0-9_-]/g, "");
  const cls = `hsf-${id}`;
  const shade = `color-mix(in srgb, ${surface} 18%, black)`; // same tint rule as the canvas
  return (
    <div className={`${cls} ${className ?? ""}`} aria-hidden>
      <style>{`
        .${cls}{width:100%;height:100%;container-type:size;display:grid;place-items:center;pointer-events:none}
        .${cls} svg{width:min(62cqw,48cqh,420px);height:auto;overflow:visible;transform:translateY(16cqh)}
        @container (min-aspect-ratio: 11/10){.${cls} svg{width:min(36cqw,62cqh,560px);transform:translate(22cqw,-3cqh)}}
      `}</style>
      <svg viewBox="-125 -275 320 300">
        <defs>
          <linearGradient id={`${id}-shade`} x1="0" y1="0" x2="0.3" y2="1">
            <stop offset="0" style={{ stopColor: "white" }} stopOpacity="0.5" />
            <stop offset="0.5" style={{ stopColor: "white" }} stopOpacity="0" />
            <stop offset="1" style={{ stopColor: shade }} stopOpacity="0.16" />
          </linearGradient>
          <filter id={`${id}-soft`} x="-30%" y="-30%" width="160%" height="160%">
            <feDropShadow dx="3" dy="5" stdDeviation="4" style={{ floodColor: shade }} floodOpacity="0.26" />
            <feDropShadow dx="-2" dy="-2" stdDeviation="2.5" style={{ floodColor: "white" }} floodOpacity="0.75" />
          </filter>
          <radialGradient id={`${id}-dimple`} cx="0.42" cy="0.38" r="0.62">
            <stop offset="0" style={{ stopColor: "black" }} stopOpacity="0.32" />
            <stop offset="0.8" style={{ stopColor: "black" }} stopOpacity="0.18" />
            <stop offset="1" style={{ stopColor: "white" }} stopOpacity="0.25" />
          </radialGradient>
          <radialGradient id={`${id}-floor`}>
            <stop offset="0" style={{ stopColor: shade }} stopOpacity="0.2" />
            <stop offset="1" style={{ stopColor: shade }} stopOpacity="0" />
          </radialGradient>
        </defs>
        <ellipse cx="34" cy="6" rx="170" ry="13" fill={`url(#${id}-floor)`} />
        {BLOCKS.map(([cx, yb, w, h, kind], i) => {
          if (kind === "spark" && !spark) return null;
          const W = w * U - G;
          const H = h * U - G;
          const x = cx * U - W / 2;
          const y = -(yb * U) - H - G / 2;
          const r = Math.min(W, H) * 0.26;
          const fill = kind === "accent" ? accent : kind === "spark" ? spark : surface;
          return (
            <g key={i} filter={`url(#${id}-soft)`}>
              <rect x={x} y={y} width={W} height={H} rx={r} fill={fill} stroke={shade} strokeOpacity="0.1" />
              <rect x={x} y={y} width={W} height={H} rx={r} fill={`url(#${id}-shade)`} />
              {kind === "accent" && <circle cx={cx * U} cy={y + H / 2} r={H * 0.3} fill={`url(#${id}-dimple)`} />}
            </g>
          );
        })}
      </svg>
    </div>
  );
}
