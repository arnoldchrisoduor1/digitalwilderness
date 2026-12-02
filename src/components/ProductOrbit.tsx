"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { useAnimate, useReducedMotion } from "framer-motion";
import {
  Fingerprint,
  Flame,
  HeartPulse,
  Pause,
  Play,
  Shirt,
  Users,
  type LucideIcon,
} from "lucide-react";
import { playTendrils } from "@/lib/orbitTendrils";

type Product = {
  name: string;
  kind: string;
  blurb: string;
  icon: LucideIcon;
};

const PRODUCTS: Product[] = [
  {
    name: "Visitor Management",
    kind: "Multi-tenant SaaS",
    blurb:
      "Check-in, badges and host alerts for churches, hospitals and corporates, configured per tenant.",
    icon: Users,
  },
  {
    name: "Entry Control",
    kind: "Biometric access",
    blurb:
      "Biometric devices tied into one access dashboard for sites with real foot traffic.",
    icon: Fingerprint,
  },
  {
    name: "FIRENEXA",
    kind: "Safety platform",
    blurb:
      "An emergency-safety platform with a mobile app, an admin console and a Rust backend.",
    icon: Flame,
  },
  {
    name: "Haus Laundry",
    kind: "Operations app",
    blurb:
      "Orders, pickups and billing for a cleaning business, from the counter to the doorstep.",
    icon: Shirt,
  },
  {
    name: "Haus Wellness",
    kind: "Booking platform",
    blurb:
      "Appointments, clients and payments for wellness studios in one place.",
    icon: HeartPulse,
  },
];

const RADIUS = 34; // ring radius, % of container
const BUBBLE = 26; // bubble diameter, % of container
const MAIN = 24; // venom body diameter, % of container
const DRIPS = [8, 6, 4.5]; // neck blobs, % of container
const INTERVAL = 5200;

const POS = PRODUCTS.map((_, i) => {
  const a = ((-90 + (i * 360) / PRODUCTS.length) * Math.PI) / 180;
  return { x: 50 + RADIUS * Math.cos(a), y: 50 + RADIUS * Math.sin(a) };
});

const at = (p: { x: number; y: number }) => ({
  left: `${p.x}%`,
  top: `${p.y}%`,
});

// Percent margins resolve against container width, so square blobs centre correctly.
const blobStyle = (size: number, p: { x: number; y: number }) => ({
  width: `${size}%`,
  aspectRatio: "1",
  marginLeft: `${-size / 2}%`,
  marginTop: `${-size / 2}%`,
  ...at(p),
});

export default function ProductOrbit() {
  const reduce = useReducedMotion();
  const [scope, animate] = useAnimate();
  const [index, setIndex] = useState(0);
  const [playing, setPlaying] = useState(true);
  const [held, setHeld] = useState(false);
  const busy = useRef(false);
  const indexRef = useRef(0);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const cancelTendrils = useRef<() => void>(() => {});

  useEffect(() => () => cancelTendrils.current(), []);

  useEffect(() => {
    indexRef.current = index;
  }, [index]);

  // Drips start hidden
  useEffect(() => {
    if (reduce) return;
    DRIPS.forEach((_, k) =>
      animate(`[data-drip="${k}"]`, { scale: 0 }, { duration: 0 })
    );
  }, [animate, reduce]);

  const goTo = useCallback(
    async (next: number) => {
      if (busy.current || next === indexRef.current) return;

      if (reduce) {
        setIndex(next);
        return;
      }

      busy.current = true;
      const from = POS[indexRef.current];
      const to = POS[next];
      const spring = { type: "spring" as const, stiffness: 34, damping: 14 };

      try {
        // Park the drips inside the current bubble
        await Promise.all(
          DRIPS.map((_, k) =>
            animate(
              `[data-drip="${k}"]`,
              { ...at(from), scale: 0 },
              { duration: 0 }
            )
          )
        );

        // Each drip swells, then flows to the target. The stagger builds the neck.
        const drips = DRIPS.map(async (_, k) => {
          const sel = `[data-drip="${k}"]`;
          await animate(sel, { scale: 1 }, { duration: 0.25, delay: k * 0.09 });
          await animate(sel, at(to), {
            ...spring,
            stiffness: 34 + k * 6,
          });
          await animate(sel, { scale: 0 }, { duration: 0.4, delay: 0.25 });
        });

        // The body squeezes down, is pulled through the neck, then fills the new bubble
        const body = (async () => {
          await animate(
            "[data-main]",
            { scale: 0.5 },
            { duration: 0.5, ease: "easeInOut" }
          );
          await animate("[data-main]", at(to), { ...spring, stiffness: 30 });
          setIndex(next);
          await animate(
            "[data-main]",
            { scale: 1 },
            { type: "spring", stiffness: 90, damping: 14 }
          );
        })();

        // Tendrils arc out of the source, reach into the target, then retract
        const tendrils = (() => {
          const box = scope.current as HTMLElement | null;
          const canvas = canvasRef.current;
          const main = box?.querySelector<HTMLElement>("[data-main]");
          if (!box || !canvas || !main) return Promise.resolve();
          const size = box.clientWidth;
          const px = (p: { x: number; y: number }) => ({
            x: (p.x / 100) * size,
            y: (p.y / 100) * size,
          });
          const run = playTendrils(canvas, {
            from: px(from),
            to: px(to),
            size,
            targetSize: (BUBBLE / 100) * size,
            color: getComputedStyle(main).backgroundColor,
          });
          cancelTendrils.current = run.cancel;
          return run.done;
        })();

        await Promise.all([...drips, body, tendrils]);
      } catch {
        /* unmounted mid-animation */
      } finally {
        busy.current = false;
      }
    },
    [animate, reduce, scope]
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

  return (
    <section
      aria-roledescription="carousel"
      aria-label="Products we have built"
      className="w-full max-w-lg"
      onPointerEnter={() => setHeld(true)}
      onPointerLeave={() => setHeld(false)}
      onFocusCapture={() => setHeld(true)}
      onBlurCapture={() => setHeld(false)}
    >
      <div ref={scope} className="relative isolate aspect-square w-full">
        {/* Ring */}
        <svg
          aria-hidden="true"
          viewBox="0 0 100 100"
          className="pointer-events-none absolute inset-0 text-border"
          fill="none"
          stroke="currentColor"
          strokeWidth="0.3"
          strokeDasharray="1 1.6"
        >
          <circle cx="50" cy="50" r={RADIUS} />
        </svg>

        {/* Bubble backgrounds (low opacity) */}
        {PRODUCTS.map((p, i) => (
          <div
            key={p.name}
            aria-hidden="true"
            className={`absolute rounded-full border border-border/70 transition-colors duration-300 ${
              reduce && i === index ? "bg-foreground" : "bg-primary/5"
            }`}
            style={blobStyle(BUBBLE, POS[i])}
          />
        ))}

        {/* Venom */}
        {!reduce && (
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 z-10"
          >
            {/* Tendrils: own light filter, heavy goo would erase thin strands */}
            <div
              className="absolute inset-0"
              style={{ filter: "url(#goo-fine)" }}
            >
              <canvas
                ref={canvasRef}
                className="absolute inset-0 h-full w-full"
              />
            </div>
            {/* Body + drips: heavy goo merges blobs */}
            <div
              className="absolute inset-0"
              style={{ filter: "url(#goo)" }}
            >
            <div
              data-main
              className="absolute rounded-full bg-foreground"
              style={blobStyle(MAIN, POS[0])}
            />
            {DRIPS.map((size, k) => (
              <div
                key={k}
                data-drip={k}
                className="absolute rounded-full bg-foreground"
                style={blobStyle(size, POS[0])}
              />
            ))}
            </div>
          </div>
        )}

        {/* Centre label */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-20 flex flex-col items-center justify-center px-[30%] text-center"
        >
          <span className="font-mono text-[0.65rem] tracking-widest text-muted-foreground uppercase">
            {String(index + 1).padStart(2, "0")} /{" "}
            {String(PRODUCTS.length).padStart(2, "0")}
          </span>
          <span className="mt-2 font-serif text-xl leading-tight font-semibold text-foreground">
            {product.name}
          </span>
        </div>

        {/* Bubble controls and content */}
        {PRODUCTS.map((p, i) => {
          const Icon = p.icon;
          const lit = i === index;
          return (
            <button
              key={p.name}
              type="button"
              aria-label={`Show ${p.name}`}
              aria-current={lit}
              onClick={() => goTo(i)}
              className={`absolute z-20 flex cursor-pointer flex-col items-center justify-center gap-1.5 rounded-full transition-colors duration-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring ${
                lit
                  ? "text-background"
                  : "text-foreground/45 hover:text-foreground/80"
              }`}
              style={blobStyle(BUBBLE, POS[i])}
            >
              <Icon className="h-6 w-6" aria-hidden="true" strokeWidth={1.75} />
              <span className="max-w-[80%] text-[0.65rem] leading-tight font-semibold">
                {p.name}
              </span>
            </button>
          );
        })}
      </div>

      <div className="mt-4 flex items-start gap-3">
        <div aria-live={playing && !reduce ? "off" : "polite"} className="flex-1">
          <p className="font-mono text-xs tracking-widest text-primary-strong uppercase">
            {product.kind}
          </p>
          <p className="mt-1 text-base leading-7 text-muted-foreground">
            {product.blurb}
          </p>
        </div>

        {!reduce && (
          <button
            type="button"
            aria-label={playing ? "Pause carousel" : "Play carousel"}
            aria-pressed={!playing}
            onClick={() => setPlaying((v) => !v)}
            className="flex h-11 w-11 shrink-0 cursor-pointer items-center justify-center rounded-xl text-foreground transition-colors duration-200 hover:bg-border/40 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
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