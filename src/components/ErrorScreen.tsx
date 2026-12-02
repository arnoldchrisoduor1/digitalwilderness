"use client";

import type { ReactNode } from "react";
import { motion, useReducedMotion, type Variants } from "framer-motion";
import OrbitRings from "@/components/OrbitRings";

type ErrorScreenProps = {
  /** Three characters. Each "0" is drawn as an animated ring. */
  code: string;
  /** "lost": a signal that never arrived (404). "fault": a signal that broke (500). */
  tone: "lost" | "fault";
  eyebrow: string;
  heading: ReactNode;
  text: string;
  /** Buttons. */
  actions: ReactNode;
  /** Terminal body under the code. */
  readout: ReactNode;
  readoutTitle: string;
  /** Use when rendered outside the root layout (no navbar above or footer below). */
  standalone?: boolean;
};

const EASE = [0.22, 1, 0.36, 1] as const;
const CHAMFER =
  "polygon(0 0, calc(100% - 30px) 0, 100% 30px, 100% 100%, 30px 100%, 0 calc(100% - 30px))";

/** The "0": nested rings that turn against each other around a pulsing core. */
function ZeroRing({ tone, reduce }: { tone: "lost" | "fault"; reduce: boolean }) {
  const spin = (seconds: number, reverse = false): React.CSSProperties => ({
    animationDirection: reverse ? "reverse" : "normal",
    animationDuration: `${seconds}s`,
    transformBox: "view-box",
    transformOrigin: "50% 50%",
  });

  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 100 100"
      fill="none"
      className="inline-block h-[0.72em] w-[0.72em] align-baseline text-primary-strong"
    >
      {/* Outer ring: a gap for a lost signal, shards for a fault */}
      <g
        className="motion-safe:animate-[ring-spin_linear_infinite]"
        style={spin(tone === "lost" ? 18 : 6)}
      >
        <circle
          cx="50"
          cy="50"
          r="45"
          stroke="currentColor"
          strokeWidth="3"
          strokeLinecap="round"
          strokeDasharray={tone === "lost" ? "200 83" : "54 10 22 10 72 10 12 10"}
        />
      </g>
      {/* Inner dotted ring turns the other way */}
      <g
        className="motion-safe:animate-[ring-spin_linear_infinite]"
        style={spin(tone === "lost" ? 26 : 9, true)}
      >
        <circle
          cx="50"
          cy="50"
          r="31"
          stroke="var(--color-border)"
          strokeWidth="3"
          strokeLinecap="round"
          strokeDasharray="0.1 8"
        />
        <circle cx="81" cy="50" r="4" className="fill-primary" />
      </g>
      {/* Core */}
      <motion.circle
        cx="50"
        cy="50"
        r="7"
        className="fill-primary"
        animate={
          reduce
            ? undefined
            : tone === "lost"
              ? { opacity: [1, 0.25, 1], scale: [1, 0.7, 1] }
              : { opacity: [1, 1, 0, 1, 0.2, 1] }
        }
        style={{ transformBox: "fill-box", transformOrigin: "center" }}
        transition={{
          duration: tone === "lost" ? 2.4 : 1.6,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      />
    </svg>
  );
}

function Code({
  code,
  tone,
  reduce,
}: {
  code: string;
  tone: "lost" | "fault";
  reduce: boolean;
}) {
  return (
    <motion.p
      role="img"
      aria-label={`Error ${code}`}
      className="flex items-baseline justify-center gap-[0.06em] font-serif text-[6.5rem] leading-none font-semibold select-none sm:text-[9rem] lg:text-[10rem]"
      // A 500 stutters now and then, like a signal breaking up.
      animate={
        reduce || tone === "lost"
          ? undefined
          : { x: [0, -3, 4, -2, 0, 0], skewX: [0, -4, 3, 0, 0, 0] }
      }
      transition={{
        duration: 0.5,
        repeat: Infinity,
        repeatDelay: 3.2,
        times: [0, 0.2, 0.4, 0.6, 0.8, 1],
      }}
    >
      {Array.from(code).map((ch, i) =>
        ch === "0" ? (
          <ZeroRing key={i} tone={tone} reduce={reduce} />
        ) : (
          <span
            key={i}
            aria-hidden="true"
            style={{
              color: "transparent",
              WebkitTextStroke: "2px var(--color-primary-strong)",
              backgroundImage:
                "linear-gradient(to bottom, color-mix(in oklab, var(--color-primary) 55%, transparent), transparent 90%)",
              backgroundClip: "text",
              WebkitBackgroundClip: "text",
            }}
          >
            {ch}
          </span>
        )
      )}
    </motion.p>
  );
}

export default function ErrorScreen({
  code,
  tone,
  eyebrow,
  heading,
  text,
  actions,
  readout,
  readoutTitle,
  standalone = false,
}: ErrorScreenProps) {
  const reduce = useReducedMotion() ?? false;

  const reveal: Variants = {
    hidden: reduce ? { opacity: 0 } : { opacity: 0, y: 24, filter: "blur(8px)" },
    show: (i: number = 0) => ({
      opacity: 1,
      y: 0,
      filter: "blur(0px)",
      transition: { duration: 0.7, ease: EASE, delay: 0.08 * i },
    }),
  };

  const lines: Variants = {
    hidden: {},
    show: { transition: { staggerChildren: 0.16, delayChildren: 0.6 } },
  };

  return (
    <main
      className={`relative isolate flex flex-col justify-center overflow-hidden px-6 py-24 sm:px-10 lg:px-16 ${
        standalone
          ? "min-h-dvh"
          : "min-h-[calc(100dvh-var(--header-h))]"
      }`}
    >
      {/* Backdrop: grid, rings, drifting light, scanline */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
        <div
          className="absolute inset-0 opacity-30 [mask-image:radial-gradient(ellipse_at_70%_50%,black,transparent_70%)]"
          style={{
            backgroundImage:
              "linear-gradient(var(--color-border) 1px, transparent 1px), linear-gradient(90deg, var(--color-border) 1px, transparent 1px)",
            backgroundSize: "48px 48px",
          }}
        />
        <OrbitRings className="absolute -top-[22rem] -left-[22rem] h-[44rem] w-[44rem] text-border sm:-top-[28rem] sm:-left-[28rem] sm:h-[56rem] sm:w-[56rem]" />
        {!reduce && (
          <>
            <motion.div
              className="absolute top-1/4 right-0 h-80 w-80 rounded-full bg-primary/15 blur-3xl"
              animate={{ x: [0, -50, 0], y: [0, 40, 0] }}
              transition={{ duration: 22, repeat: Infinity, ease: "easeInOut" }}
            />
            <div className="absolute inset-x-0 top-0 h-10 bg-gradient-to-b from-transparent via-primary/10 to-transparent motion-safe:animate-[dw-scan_9s_linear_infinite]" />
          </>
        )}
      </div>

      <div className="relative mx-auto grid w-full max-w-6xl items-center gap-14 lg:grid-cols-12 lg:gap-10">
        {/* Copy */}
        <div className="lg:col-span-6">
          <motion.p
            variants={reveal}
            custom={0}
            initial="hidden"
            animate="show"
            className="mb-6 flex items-center gap-4 text-sm font-semibold tracking-[0.18em] text-primary-strong uppercase"
          >
            <span aria-hidden="true" className="h-px w-10 bg-primary" />
            {eyebrow}
          </motion.p>

          <motion.h1
            variants={reveal}
            custom={1}
            initial="hidden"
            animate="show"
            className="font-serif text-5xl leading-[1.05] font-semibold tracking-tight text-balance sm:text-6xl"
          >
            {heading}
          </motion.h1>

          <motion.p
            variants={reveal}
            custom={2}
            initial="hidden"
            animate="show"
            className="mt-6 max-w-lg text-lg leading-8 text-muted-foreground sm:text-xl"
          >
            {text}
          </motion.p>

          <motion.div
            variants={reveal}
            custom={3}
            initial="hidden"
            animate="show"
            className="mt-10 flex flex-wrap gap-4"
          >
            {actions}
          </motion.div>
        </div>

        {/* Code + readout */}
        <motion.div
          variants={reveal}
          custom={2}
          initial="hidden"
          animate="show"
          className="lg:col-span-6"
        >
          <div className="group relative">
            {/* Border layer with a light circling the panel */}
            <div
              aria-hidden="true"
              className="absolute inset-0 overflow-hidden bg-border"
              style={{ clipPath: CHAMFER }}
            >
              {!reduce && (
                <motion.div
                  className="absolute top-1/2 left-1/2 aspect-square w-[180%] -translate-x-1/2 -translate-y-1/2"
                  style={{
                    background:
                      "conic-gradient(from 0deg, transparent 0 72%, var(--color-primary) 92%, transparent 100%)",
                  }}
                  animate={{ rotate: 360 }}
                  transition={{
                    duration: tone === "lost" ? 10 : 5,
                    ease: "linear",
                    repeat: Infinity,
                  }}
                />
              )}
            </div>

            <div
              className="relative m-px overflow-hidden bg-background/90 backdrop-blur-md"
              style={{ clipPath: CHAMFER }}
            >
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 opacity-40 [mask-image:linear-gradient(to_bottom_right,black,transparent_70%)]"
                style={{
                  backgroundImage:
                    "radial-gradient(var(--color-border) 1px, transparent 1px)",
                  backgroundSize: "18px 18px",
                }}
              />
              <span
                aria-hidden="true"
                className="absolute top-4 left-4 h-3 w-3 border-t border-l border-primary/70"
              />
              <span
                aria-hidden="true"
                className="absolute right-4 bottom-4 h-3 w-3 border-r border-b border-primary/70"
              />

              <div className="relative px-6 pt-12 pb-8 sm:px-10">
                <Code code={code} tone={tone} reduce={reduce} />
              </div>

              <div className="relative border-t border-border">
                <div className="flex items-center gap-2 px-5 py-3">
                  <span aria-hidden="true" className="h-2.5 w-2.5 rounded-full bg-border" />
                  <span aria-hidden="true" className="h-2.5 w-2.5 rounded-full bg-border" />
                  <span aria-hidden="true" className="h-2.5 w-2.5 rounded-full bg-primary/70" />
                  <span className="ml-3 font-mono text-xs tracking-widest text-muted-foreground uppercase">
                    {readoutTitle}
                  </span>
                </div>
                <motion.div
                  variants={lines}
                  initial="hidden"
                  animate="show"
                  className="space-y-2.5 px-5 pb-6 font-mono text-sm leading-6"
                >
                  {readout}
                </motion.div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </main>
  );
}

/** One animated line of the terminal readout. */
export function ReadoutLine({
  children,
  tone = "default",
}: {
  children: ReactNode;
  tone?: "default" | "muted" | "accent";
}) {
  const reduce = useReducedMotion() ?? false;
  const line: Variants = {
    hidden: reduce ? { opacity: 0 } : { opacity: 0, x: -12 },
    show: { opacity: 1, x: 0, transition: { duration: 0.5, ease: EASE } },
  };
  const color =
    tone === "muted"
      ? "text-muted-foreground"
      : tone === "accent"
        ? "text-primary-strong"
        : "text-foreground";
  return (
    <motion.p variants={line} className={`break-words ${color}`}>
      {children}
    </motion.p>
  );
}
