"use client";

import { useEffect, useRef } from "react";

const KEY = "eduralabs-intro";

/**
 * Runs in <head> before first paint. The intro plays on the first page of a visit only: not on
 * client-side page changes (the layout stays mounted), not on reload, not under reduced motion.
 * sessionStorage means a new visit (new tab or browser session) sees it again.
 */
export const introScript = `(function(){var r=document.documentElement;try{if(sessionStorage.getItem('${KEY}')||matchMedia('(prefers-reduced-motion: reduce)').matches){r.dataset.intro='done'}else{sessionStorage.setItem('${KEY}','1');r.dataset.intro='play'}}catch(e){r.dataset.intro='done'}})()`;

// Three clay blocks in the hero's style. Units are --u (scales with the screen); y grows downward.
// The accent block lands last, on top, and becomes the mark: square corner bottom-left, dimple top-right.
const BLOCKS = [
  { size: 130, x: -72, y: 50, z: 0, delay: 0.15, accent: false },
  { size: 100, x: 66, y: 65, z: 18, delay: 0.32, accent: false },
  { size: 112, x: -6, y: -71, z: -4, delay: 0.55, accent: true },
];

/**
 * Building-blocks intro (CSS 3D, no WebGL, so it shows on the first paint). Blocks drop in and
 * stack, the wordmark rises, then the screen wipes up to the page underneath. The whole timeline
 * is CSS: this component only handles skipping (click or Escape) and hands the page back.
 */
export default function Intro() {
  const el = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const root = document.documentElement;
    const node = el.current;
    if (root.dataset.intro !== "play" || !node) return;
    // smooth scrolling ignores overflow: hidden, so hold the wheel and touch scroll while it plays
    const hold = (e: Event) => e.preventDefault();
    const skip = () => node.classList.add("intro--skip");
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && skip();
    // release everything the moment the intro ends, however it ends: the component stays mounted,
    // so cleanup alone would leave touch scrolling blocked until a reload
    const release = () => {
      node.removeEventListener("animationend", onEnd);
      node.removeEventListener("click", skip);
      removeEventListener("keydown", onKey);
      removeEventListener("wheel", hold);
      removeEventListener("touchmove", hold);
      clearTimeout(safety);
    };
    const done = () => { root.dataset.intro = "done"; release(); };
    const onEnd = (e: AnimationEvent) => e.target === node && done();
    node.addEventListener("animationend", onEnd);
    node.addEventListener("click", skip);
    addEventListener("keydown", onKey);
    addEventListener("wheel", hold, { passive: false });
    addEventListener("touchmove", hold, { passive: false });
    const safety = setTimeout(done, 6000); // never leave the page covered, even if an animation event is missed
    return release;
  }, []);

  return (
    <div ref={el} className="intro" aria-hidden="true">
      <div className="intro-stage">
        <div className="intro-scene">
          <span className="intro-shadow" />
          {BLOCKS.map((b) => (
            <span
              key={b.delay}
              className={`ib${b.accent ? " ib--accent" : ""}`}
              style={{ "--size": b.size, "--x": b.x, "--y": b.y, "--z": b.z, "--d": `${b.delay}s` } as React.CSSProperties}
            >
              <i /><i /><i /><i /><i /><i />
            </span>
          ))}
        </div>
        <span className="intro-logo" />
      </div>
      <span className="intro-hint">Skip intro</span>
    </div>
  );
}
