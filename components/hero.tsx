"use client";

import { useEffect, useRef, useState } from "react";
import dynamic from "next/dynamic";
import Link from "next/link";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import site from "@/content/site";
import Fallback from "./hero-scene-fallback";
import Typewriter from "./typewriter";
import { useHtmlAttr } from "./theme";

const HeroScene = dynamic(() => import("./hero-scene"), { ssr: false });
const { hero } = site;

export default function Hero() {
  const wrap = useRef<HTMLElement>(null);
  const progress = useRef(0);
  const [use3D, setUse3D] = useState(false);
  const [slow, setSlow] = useState(false);
  const theme = useHtmlAttr("data-theme", "light");
  const [colors, setColors] = useState({ accent: "#3B36D9", surface: "#E8EBF1", spark: "#FF5A36" });

  useEffect(() => {
    const css = getComputedStyle(document.documentElement);
    const v = (n: string) => css.getPropertyValue(n).trim();
    // eslint-disable-next-line react-hooks/set-state-in-effect -- tokens only exist in the DOM; re-read on theme change
    setColors({ accent: v("--accent"), surface: v("--surface"), spark: v("--spark") });
  }, [theme]);

  useEffect(() => {
    const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const gl = document.createElement("canvas").getContext("webgl2");
    // No core-count gate: iOS reports 2 cores on every iPhone and Brave randomises the value, so phones
    // that run this easily were shown the static picture. HeroScene measures real frame times instead
    // and calls onSlow on a device that genuinely can't keep up.
    // eslint-disable-next-line react-hooks/set-state-in-effect -- browser-only values, read once after mount
    setUse3D(!reduced && !!gl);
    if (reduced) { progress.current = 1; return; }

    gsap.registerPlugin(ScrollTrigger);
    const st = ScrollTrigger.create({
      // desktop: sticky stage, assemble over the extra 70svh; mobile: normal flow, assemble as the hero scrolls up
      trigger: wrap.current, start: "top top", end: matchMedia("(min-width: 768px)").matches ? "bottom bottom" : "bottom 30%",
      onUpdate: (s) => { progress.current = s.progress; },
    });
    return () => st.kill();
  }, []);

  return (
    <section ref={wrap} className="relative md:h-[170svh]" aria-label="Introduction">
      <div className="flex flex-col overflow-hidden md:sticky md:top-0 md:h-svh md:flex-row md:items-center">
        <div className="relative order-2 h-[58svh] md:absolute md:inset-y-0 md:left-[30%] md:right-0 md:order-none md:h-auto" aria-hidden>
          {use3D && !slow ? <HeroScene progress={progress} onSlow={() => setSlow(true)} {...colors} /> : <Fallback {...colors} />}
        </div>
        <div className="relative mx-auto w-full max-w-7xl px-6 pt-28 md:px-10 md:pt-24">
          <div className="max-w-2xl">
            <p className="label mb-6 flex items-center gap-2.5"><span className="dot" />{hero.eyebrow}</p>
            <Typewriter intro={hero.intro} words={hero.words} className="display text-[2.75rem] md:text-[5.5rem]" />
            <p className="mt-6 max-w-lg text-lg leading-relaxed text-muted md:text-[1.375rem]">{hero.sub}</p>
            <div className="mt-10 flex flex-wrap gap-4">
              <Link href={hero.primaryCta.href} className="btn-primary" data-magnetic>{hero.primaryCta.label}</Link>
              <Link href={hero.secondaryCta.href} className="btn-secondary" data-magnetic>{hero.secondaryCta.label}</Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
