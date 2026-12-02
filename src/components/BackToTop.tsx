"use client";

import { useEffect, useRef } from "react";
import { ArrowUp } from "lucide-react";

const easeInOutCubic = (t: number) =>
  t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;

// Longer pages take longer, within sensible bounds (ms).
const MIN_MS = 900;
const MAX_MS = 2200;

const focusRing =
  "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring";

export default function BackToTop() {
  const raf = useRef(0);

  useEffect(() => () => cancelAnimationFrame(raf.current), []);

  const scrollToTop = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    cancelAnimationFrame(raf.current);

    const start = window.scrollY;
    if (start <= 0) return;

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      window.scrollTo(0, 0);
      return;
    }

    const duration = Math.min(MAX_MS, Math.max(MIN_MS, start * 0.35));
    const t0 = performance.now();

    // Any manual scroll input hands control back to the user.
    const stop = () => cancelAnimationFrame(raf.current);
    window.addEventListener("wheel", stop, { once: true, passive: true });
    window.addEventListener("touchstart", stop, { once: true, passive: true });

    const frame = (now: number) => {
      const p = Math.min(1, (now - t0) / duration);
      // "instant" so the page's CSS smooth scrolling does not fight each frame
      window.scrollTo({ top: start * (1 - easeInOutCubic(p)), behavior: "instant" });
      if (p < 1) raf.current = requestAnimationFrame(frame);
      else {
        window.removeEventListener("wheel", stop);
        window.removeEventListener("touchstart", stop);
      }
    };
    raf.current = requestAnimationFrame(frame);
  };

  return (
    <a
      href="#top"
      onClick={scrollToTop}
      className={`group inline-flex min-h-11 cursor-pointer items-center gap-2 rounded-full border border-border px-4 font-mono text-xs tracking-widest text-foreground uppercase transition-colors duration-200 hover:border-primary hover:text-primary-strong ${focusRing}`}
    >
      Back to top
      <ArrowUp
        className="h-3.5 w-3.5 text-accent transition-transform duration-200 group-hover:-translate-y-0.5 motion-reduce:transition-none"
        aria-hidden="true"
        strokeWidth={2}
      />
    </a>
  );
}
