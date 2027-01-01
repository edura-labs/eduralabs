import { ImageResponse } from "next/og";
import site from "@/content/site";

export const alt = site.meta.title;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

// Brand tokens (docs/tokens.css, light). Satori can't read CSS variables, so they're repeated here.
const surface = "#FBFBFD", surface2 = "#ECEEF4", ink = "#161A2E", muted = "#4A5170", accent = "#3B36D9", spark = "#FF5A36";

const tile = (s: number, bg: string, dimple: boolean) => (
  <div style={{ position: "relative", width: s, height: s, background: bg, borderRadius: s * 0.3125, borderBottomLeftRadius: 0, display: "flex", boxShadow: "0 24px 48px -16px rgba(22,26,46,.28)" }}>
    {dimple && <div style={{ position: "absolute", left: s * 0.48, top: s * 0.23, width: s * 0.28, height: s * 0.28, borderRadius: 999, background: surface }} />}
  </div>
);

export default function OG() {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", background: surface, display: "flex", padding: 80, justifyContent: "space-between" }}>
        <div style={{ display: "flex", flexDirection: "column", justifyContent: "space-between", width: 700 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
            {tile(48, ink, true)}
            <div style={{ fontSize: 40, fontWeight: 700, color: ink, letterSpacing: -1 }}>eduralabs</div>
          </div>
          <div style={{ display: "flex", flexDirection: "column", gap: 24 }}>
            <div style={{ fontSize: 72, fontWeight: 700, color: ink, lineHeight: 1.02, letterSpacing: -2 }}>{site.hero.headline}</div>
            <div style={{ fontSize: 30, color: muted }}>Websites, web apps and mobile apps for companies anywhere.</div>
          </div>
        </div>
        <div style={{ display: "flex", flexDirection: "column", alignItems: "flex-end", justifyContent: "center", gap: 20 }}>
          <div style={{ display: "flex", gap: 20, alignItems: "flex-end" }}>{tile(70, spark, false)}{tile(150, accent, true)}</div>
          <div style={{ display: "flex", gap: 20 }}>{tile(120, surface2, false)}{tile(170, surface2, false)}</div>
        </div>
      </div>
    ),
    size,
  );
}
