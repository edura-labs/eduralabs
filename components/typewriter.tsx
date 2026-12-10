"use client";

import { useEffect, useState } from "react";

const TYPE_MS = 55, ERASE_MS = 28, HOLD_MS = 2200, GAP_MS = 380;
type Phase = "typing" | "holding" | "erasing" | "gap";

/**
 * Hero headline: a fixed intro, then the last words rotate (type, hold, erase, next).
 * Same pattern as gideonchukwuoma.com / elinaacademy.com: the first line ships fully typed in the HTML,
 * the real <h1> is one clean sentence for screen readers and search, and an invisible copy of the
 * longest line reserves the space so nothing below jumps. Reduced motion: static first line, no caret.
 */
export default function Typewriter({ intro, words, className = "" }: { intro: string; words: readonly string[]; className?: string }) {
  const [i, setI] = useState(0);
  const [n, setN] = useState(words[0]?.length ?? 0);
  const [phase, setPhase] = useState<Phase>("holding");
  const [still, setStill] = useState(true); // true until we know motion is allowed and the tab is visible

  useEffect(() => {
    const rm = matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => setStill(rm.matches || document.hidden);
    sync();
    rm.addEventListener("change", sync);
    document.addEventListener("visibilitychange", sync);
    return () => { rm.removeEventListener("change", sync); document.removeEventListener("visibilitychange", sync); };
  }, []);

  useEffect(() => {
    if (still) return;
    const word = words[i] ?? "";
    const t =
      phase === "typing" ? setTimeout(() => (n < word.length ? setN(n + 1) : setPhase("holding")), TYPE_MS)
      : phase === "holding" ? setTimeout(() => setPhase("erasing"), HOLD_MS)
      : phase === "erasing" ? setTimeout(() => (n > 0 ? setN(n - 1) : setPhase("gap")), ERASE_MS)
      : setTimeout(() => { setI((i + 1) % words.length); setPhase("typing"); }, GAP_MS);
    return () => clearTimeout(t);
  }, [still, words, i, n, phase]);

  const longest = words.reduce((a, b) => (b.length > a.length ? b : a), "");

  return (
    <div className={className}>
      <h1 className="sr-only">{intro} {words[0]}</h1>
      <span aria-hidden="true" className="grid">
        <span className="invisible col-start-1 row-start-1">{intro} <span>{longest}</span></span>
        <span className="col-start-1 row-start-1">
          {intro} <span className="text-accent">{(words[i] ?? "").slice(0, n)}</span>
          {!still && <span className="tw-caret" data-blink={phase === "holding" || undefined} />}
        </span>
      </span>
    </div>
  );
}
