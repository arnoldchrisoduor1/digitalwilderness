"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { stagger, useAnimate, useReducedMotion } from "framer-motion";
import {
  Fingerprint,
  Flame,
  Pause,
  Play,
  Shirt,
  Users,
  type LucideIcon,
} from "lucide-react";

type Product = {
  name: string;
  kind: string;
  blurb: string;
  tags: string[];
  icon: LucideIcon;
};

const PRODUCTS: Product[] = [
  {
    name: "Visitor Management",
    kind: "Multi-tenant SaaS",
    blurb:
      "One platform for churches, hospitals and corporates: check-in, badges and host alerts, configured per tenant.",
    tags: ["Multi-tenant", "Check-in", "Badges"],
    icon: Users,
  },
  {
    name: "Entry Control",
    kind: "Biometric access",
    blurb:
      "Biometric devices tied into one access dashboard for sites with real foot traffic.",
    tags: ["IoT", "Biometrics", "Device SDKs"],
    icon: Fingerprint,
  },
  {
    name: "FIRENEXA",
    kind: "Safety platform",
    blurb:
      "An emergency-safety platform with a mobile app, an admin console and a Rust backend.",
    tags: ["Rust", "Next.js", "Mobile"],
    icon: Flame,
  },
  {
    name: "Haus Laundry",
    kind: "Operations app",
    blurb:
      "Orders, pickups and billing for a cleaning business, from the counter to the doorstep.",
    tags: ["Orders", "Billing", "Web app"],
    icon: Shirt,
  },
];

// Tendrils on the leading (right) and trailing (left) edge of the goo mass.
const FRONT = [
  { top: "4%", w: 70, h: 26 },
  { top: "17%", w: 110, h: 30 },
  { top: "31%", w: 56, h: 24 },
  { top: "44%", w: 96, h: 32 },
  { top: "58%", w: 64, h: 26 },
  { top: "70%", w: 118, h: 30 },
  { top: "83%", w: 74, h: 28 },
  { top: "93%", w: 52, h: 24 },
];
const BACK = [
  { top: "9%", w: 84, h: 28 },
  { top: "24%", w: 56, h: 24 },
  { top: "38%", w: 104, h: 32 },
  { top: "52%", w: 66, h: 26 },
  { top: "64%", w: 112, h: 30 },
  { top: "77%", w: 60, h: 26 },
  { top: "89%", w: 90, h: 28 },
];

const INTERVAL = 6500;
const EASE = [0.65, 0, 0.35, 1] as const;

export default function ProductShowcase() {
  const reduce = useReducedMotion();
  const [scope, animate] = useAnimate();
  const [index, setIndex] = useState(0);
  const [playing, setPlaying] = useState(true);
  const [held, setHeld] = useState(false);
  const busy = useRef(false);
  const indexRef = useRef(0);

  useEffect(() => {
    indexRef.current = index;
  }, [index]);

  const goTo = useCallback(
    async (next: number) => {
      if (busy.current || next === indexRef.current) return;
      busy.current = true;

      if (reduce) {
        setIndex(next);
        busy.current = false;
        return;
      }

      try {
        // cover: goo sweeps in, tendrils reaching ahead
        animate(
          "[data-tendril]",
          { scaleX: [0.45, 1.2, 0.95] },
          { duration: 0.8, delay: stagger(0.03) }
        );
        await animate(
          "[data-slab]",
          { x: ["-125%", "0%"] },
          { duration: 0.75, ease: EASE }
        );

        // fully covered: swap the product
        setIndex(next);
        await new Promise((r) => setTimeout(r, 120));

        // reveal: goo keeps travelling right and exits
        animate(
          "[data-tendril]",
          { scaleX: [0.9, 1.25, 0.6] },
          { duration: 0.8, delay: stagger(0.03) }
        );
        await animate(
          "[data-slab]",
          { x: ["0%", "125%"] },
          { duration: 0.75, ease: EASE }
        );
      } catch {
        /* unmounted mid-animation */
      } finally {
        busy.current = false;
      }
    },
    [animate, reduce]
  );

  useEffect(() => {
    if (!playing || held || reduce) return;
    const id = setTimeout(
      () => goTo((index + 1) % PRODUCTS.length),
      INTERVAL
    );
    return () => clearTimeout(id);
  }, [index, playing, held, reduce, goTo]);

  const product = PRODUCTS[index];
  const Icon = product.icon;

  return (
    <section
      aria-roledescription="carousel"
      aria-label="Products we have built"
      className="w-full max-w-md"
      onPointerEnter={() => setHeld(true)}
      onPointerLeave={() => setHeld(false)}
      onFocusCapture={() => setHeld(true)}
      onBlurCapture={() => setHeld(false)}
    >
      <div
        ref={scope}
        className="relative isolate overflow-hidden rounded-2xl border border-border bg-background/60 backdrop-blur"
      >
        <div
          aria-live={playing && !reduce ? "off" : "polite"}
          className="flex min-h-[22rem] flex-col p-6 sm:p-8"
        >
          <div className="flex items-center justify-between font-mono text-xs tracking-widest text-muted-foreground uppercase">
            <span>
              {String(index + 1).padStart(2, "0")} /{" "}
              {String(PRODUCTS.length).padStart(2, "0")}
            </span>
            <span>{product.kind}</span>
          </div>

          <div className="mt-8 flex h-14 w-14 items-center justify-center rounded-2xl bg-primary/15 text-primary-strong">
            <Icon className="h-7 w-7" aria-hidden="true" />
          </div>

          <h3 className="mt-6 font-serif text-3xl leading-tight font-semibold tracking-tight">
            {product.name}
          </h3>
          <p className="mt-3 text-base leading-7 text-muted-foreground">
            {product.blurb}
          </p>

          <ul className="mt-auto flex flex-wrap gap-2 pt-8">
            {product.tags.map((t) => (
              <li
                key={t}
                className="rounded-full border border-border px-3 py-1 font-mono text-xs text-foreground"
              >
                {t}
              </li>
            ))}
          </ul>
        </div>

        {/* Venom layer */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-10"
        >
          <div className="absolute -inset-6" style={{ filter: "url(#goo)" }}>
            <div
              data-slab
              className="absolute inset-0 bg-foreground will-change-transform"
              style={{ transform: "translateX(-125%)" }}
            >
              {FRONT.map((t, i) => (
                <span
                  key={`f${i}`}
                  data-tendril
                  className="absolute rounded-full bg-foreground"
                  style={{
                    top: t.top,
                    left: "100%",
                    marginLeft: -12,
                    width: t.w,
                    height: t.h,
                    transformOrigin: "left center",
                  }}
                />
              ))}
              {BACK.map((t, i) => (
                <span
                  key={`b${i}`}
                  data-tendril
                  className="absolute rounded-full bg-foreground"
                  style={{
                    top: t.top,
                    right: "100%",
                    marginRight: -12,
                    width: t.w,
                    height: t.h,
                    transformOrigin: "right center",
                  }}
                />
              ))}
            </div>
          </div>
        </div>
      </div>

      <div className="mt-3 flex items-center gap-2">
        <div className="flex flex-1 items-center gap-2">
          {PRODUCTS.map((p, i) => (
            <button
              key={p.name}
              type="button"
              aria-label={`Show ${p.name}`}
              aria-current={i === index}
              onClick={() => goTo(i)}
              className="group flex-1 cursor-pointer py-4 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
            >
              <span
                className={`block h-1 rounded-full transition-colors duration-200 ${
                  i === index
                    ? "bg-primary-strong"
                    : "bg-border group-hover:bg-secondary"
                }`}
              />
            </button>
          ))}
        </div>

        {!reduce && (
          <button
            type="button"
            aria-label={playing ? "Pause carousel" : "Play carousel"}
            aria-pressed={!playing}
            onClick={() => setPlaying((v) => !v)}
            className="flex h-11 w-11 cursor-pointer items-center justify-center rounded-xl text-foreground transition-colors duration-200 hover:bg-border/40 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
          >
            {playing ? (
              <Pause className="h-4 w-4" aria-hidden="true" />
            ) : (
              <Play className="h-4 w-4" aria-hidden="true" />
            )}
          </button>
        )}
      </div>
    </section>
  );
}