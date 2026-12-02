"use client";

import { useState, type PointerEvent } from "react";
import {
  AnimatePresence,
  motion,
  useMotionTemplate,
  useMotionValue,
  useReducedMotion,
  type Variants,
} from "framer-motion";
import { ArrowLeft, ArrowRight, Pause, Play, Quote } from "lucide-react";
import { useFinePointer } from "@/lib/useFinePointer";

type Testimonial = {
  quote: string;
  role: string;
  company: string;
  sector: string;
  delivered: string;
};

// PLACEHOLDER COPY: replace each quote and role with approved client words
// before launch. Company, sector and `delivered` mirror the Companies section.
const TESTIMONIALS: Testimonial[] = [
  {
    quote:
      "They treated our website like a real product, not a brochure. It is fast, it is found, and it finally works as hard as our team does.",
    role: "Operations lead",
    company: "Blaze Security",
    sector: "Security",
    delivered: "Website, SEO and search indexing",
  },
  {
    quote:
      "One team took us from a rough idea to software our people use every day. No hand-offs, no finger-pointing, just steady progress.",
    role: "Product owner",
    company: "Maison Haus of Tech",
    sector: "Technology",
    delivered: "Product design and custom software",
  },
  {
    quote:
      "Members can finally do online what used to need a branch visit. The platform is clear, dependable and easy to keep improving.",
    role: "Digital lead",
    company: "Unga Sacco",
    sector: "Finance",
    delivered: "Member-facing web platform",
  },
  {
    quote:
      "Orders, pickups and billing now live in one place. What used to take a stack of notebooks takes a few taps.",
    role: "Managing director",
    company: "Baitul Laundry",
    sector: "Services",
    delivered: "Orders, pickups and billing app",
  },
  {
    quote:
      "Our listings look the part and clients have a portal of their own. The team stayed with us well after launch.",
    role: "Sales director",
    company: "Villa Allegra",
    sector: "Real estate",
    delivered: "Property listings and client portal",
  },
];

const EASE = [0.22, 1, 0.36, 1] as const;
/** Time each testimonial stays on screen while autoplay runs. */
const DURATION_MS = 8000;
const CHAMFER =
  "polygon(0 0, calc(100% - 28px) 0, 100% 28px, 100% 100%, 28px 100%, 0 calc(100% - 28px))";
const focusRing =
  "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring";

export default function Testimonials() {
  const reduce = useReducedMotion() ?? false;
  const fine = useFinePointer();
  const interactive = !reduce && fine;

  const [index, setIndex] = useState(0);
  const [playing, setPlaying] = useState(true);
  const [hovered, setHovered] = useState(false);
  const [focused, setFocused] = useState(false);

  const total = TESTIMONIALS.length;
  const active = TESTIMONIALS[index];
  const go = (n: number) => setIndex(((n % total) + total) % total);
  // Autoplay never runs under reduced motion, and pauses while the user is engaged.
  const running = playing && !reduce && !hovered && !focused;

  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const spotlight = useMotionTemplate`radial-gradient(420px circle at ${mx}px ${my}px, color-mix(in oklab, var(--color-primary) 16%, transparent), transparent 70%)`;
  const onMove = (e: PointerEvent<HTMLDivElement>) => {
    if (!interactive) return;
    const r = e.currentTarget.getBoundingClientRect();
    mx.set(e.clientX - r.left);
    my.set(e.clientY - r.top);
  };

  const reveal: Variants = {
    hidden: reduce ? { opacity: 0 } : { opacity: 0, y: 24, filter: "blur(8px)" },
    show: {
      opacity: 1,
      y: 0,
      filter: "blur(0px)",
      transition: { duration: 0.7, ease: EASE },
    },
  };

  // Quote decodes in word by word.
  const quote: Variants = {
    hidden: {},
    show: { transition: { staggerChildren: reduce ? 0 : 0.03 } },
    exit: { opacity: 0, transition: { duration: 0.2 } },
  };
  const word: Variants = {
    hidden: reduce ? { opacity: 0 } : { opacity: 0, y: 10, filter: "blur(6px)" },
    show: {
      opacity: 1,
      y: 0,
      filter: "blur(0px)",
      transition: { duration: 0.45, ease: EASE },
    },
  };

  const viewport = { once: true, amount: 0.2 } as const;

  return (
    <section
      id="journal"
      aria-labelledby="testimonials-heading"
      className="relative isolate overflow-hidden border-t border-border px-6 py-24 sm:px-10 lg:px-16"
    >
      {/* Faint grid */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 opacity-25 [mask-image:radial-gradient(ellipse_at_center,black,transparent_70%)]"
        style={{
          backgroundImage:
            "linear-gradient(var(--color-border) 1px, transparent 1px), linear-gradient(90deg, var(--color-border) 1px, transparent 1px)",
          backgroundSize: "48px 48px",
        }}
      />

      <div className="mx-auto w-full max-w-6xl">
        {/* Heading row */}
        <motion.div
          className="flex flex-wrap items-end justify-between gap-8"
          variants={reveal}
          initial="hidden"
          whileInView="show"
          viewport={viewport}
        >
          <div>
            <p className="mb-6 flex items-center gap-4 text-sm font-semibold tracking-[0.18em] text-primary-strong uppercase">
              <span aria-hidden="true" className="h-px w-10 bg-accent" />
              Incoming transmissions
            </p>
            <h2
              id="testimonials-heading"
              className="font-serif text-4xl leading-[1.05] font-semibold tracking-tight text-balance sm:text-5xl"
            >
              What clients say
            </h2>
          </div>
          <p className="max-w-sm text-lg leading-8 text-muted-foreground">
            Straight from the teams who run on what we build.
          </p>
        </motion.div>

        {/* Transmission panel */}
        <motion.div
          className="mt-14"
          variants={reveal}
          initial="hidden"
          whileInView="show"
          viewport={viewport}
        >
          <div
            role="group"
            aria-roledescription="carousel"
            aria-label="Client testimonials"
            onPointerEnter={() => setHovered(true)}
            onPointerLeave={() => setHovered(false)}
            onPointerMove={onMove}
            onFocus={() => setFocused(true)}
            onBlur={(e) => {
              if (!e.currentTarget.contains(e.relatedTarget)) setFocused(false);
            }}
            className="group relative"
          >
            {/* Border layer */}
            <div
              aria-hidden="true"
              className="absolute inset-0 overflow-hidden bg-border transition-colors duration-300 group-hover:bg-primary/50"
              style={{ clipPath: CHAMFER }}
            >
              {!reduce && (
                <motion.div
                  className="absolute top-1/2 left-1/2 aspect-square w-[180%] -translate-x-1/2 -translate-y-1/2 opacity-60"
                  style={{
                    background:
                      "conic-gradient(from 0deg, transparent 0 75%, var(--color-primary) 92%, transparent 100%)",
                  }}
                  animate={{ rotate: 360 }}
                  transition={{ duration: 10, ease: "linear", repeat: Infinity }}
                />
              )}
            </div>

            {/* Surface */}
            <div
              className="relative m-px overflow-hidden bg-background/95 backdrop-blur-md"
              style={{ clipPath: CHAMFER }}
            >
              {/* Dot grid */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 opacity-40 [mask-image:linear-gradient(to_bottom_right,black,transparent_65%)]"
                style={{
                  backgroundImage:
                    "radial-gradient(var(--color-border) 1px, transparent 1px)",
                  backgroundSize: "18px 18px",
                }}
              />
              {/* Scanline */}
              {!reduce && (
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 top-0 h-8 bg-gradient-to-b from-transparent via-primary/10 to-transparent motion-safe:animate-[dw-scan_7s_linear_infinite]"
                />
              )}
              {/* Cursor spotlight */}
              {interactive && (
                <motion.div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                  style={{ background: spotlight }}
                />
              )}
              {/* Corner brackets */}
              <span
                aria-hidden="true"
                className="absolute top-4 left-4 h-3 w-3 border-t border-l border-primary/70"
              />
              <span
                aria-hidden="true"
                className="absolute right-4 bottom-4 h-3 w-3 border-r border-b border-primary/70"
              />

              <div className="relative grid gap-10 p-8 sm:p-12 lg:grid-cols-12 lg:gap-12">
                {/* Source */}
                <div className="flex flex-col gap-6 lg:col-span-3">
                  <p className="flex items-center gap-2 font-mono text-xs tracking-widest text-muted-foreground uppercase">
                    <motion.span
                      aria-hidden="true"
                      className="h-1.5 w-1.5 rounded-full bg-primary"
                      animate={
                        reduce ? undefined : { opacity: [1, 0.3, 1], scale: [1, 0.7, 1] }
                      }
                      transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
                    />
                    Signal {String(index + 1).padStart(2, "0")} /{" "}
                    {String(total).padStart(2, "0")}
                  </p>

                  <AnimatePresence mode="wait" initial={false}>
                    <motion.div
                      key={index}
                      className="flex flex-col gap-5"
                      initial={{ opacity: 0, x: reduce ? 0 : -12 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0 }}
                      transition={{ duration: 0.35, ease: EASE }}
                    >
                      <span className="relative flex h-16 w-16 items-center justify-center rounded-full bg-border/40 font-serif text-2xl font-semibold text-primary-strong">
                        <span
                          aria-hidden="true"
                          className="absolute -inset-2 rounded-full border border-dashed border-primary/50 motion-safe:animate-[ring-spin_14s_linear_infinite]"
                        />
                        {active.company.charAt(0)}
                      </span>
                      <div>
                        <p className="font-serif text-xl leading-snug font-semibold text-foreground">
                          {active.company}
                        </p>
                        <p className="mt-1 text-base text-muted-foreground">
                          {active.role}
                        </p>
                      </div>
                      <div className="space-y-2 font-mono text-xs tracking-wider text-muted-foreground uppercase">
                        <p className="inline-block rounded-full border border-border px-3 py-1 text-foreground">
                          {active.sector}
                        </p>
                        <p className="leading-5 normal-case tracking-normal">
                          {active.delivered}
                        </p>
                      </div>
                    </motion.div>
                  </AnimatePresence>
                </div>

                {/* Quote */}
                <div className="relative lg:col-span-9">
                  <Quote
                    aria-hidden="true"
                    strokeWidth={1.25}
                    className="pointer-events-none absolute -top-4 -left-2 h-16 w-16 text-primary/25 sm:-top-6 sm:h-24 sm:w-24"
                  />

                  <div
                    aria-live={running ? "off" : "polite"}
                    aria-atomic="true"
                    className="relative min-h-[15rem] pt-10 sm:min-h-[13rem] sm:pt-14 lg:min-h-[14rem]"
                  >
                    <AnimatePresence mode="wait" initial={false}>
                      <motion.blockquote
                        key={index}
                        variants={quote}
                        initial="hidden"
                        animate="show"
                        exit="exit"
                      >
                        <p className="sr-only">{active.quote}</p>
                        <p
                          aria-hidden="true"
                          className="font-serif text-2xl leading-snug font-medium text-balance text-foreground sm:text-3xl lg:text-4xl"
                        >
                          {active.quote.split(" ").map((w, i) => (
                            <motion.span
                              key={i}
                              variants={word}
                              className="mr-[0.25em] inline-block"
                            >
                              {w}
                            </motion.span>
                          ))}
                        </p>
                      </motion.blockquote>
                    </AnimatePresence>
                  </div>

                  {/* Controls */}
                  <div className="mt-8 flex items-center gap-3">
                    <button
                      type="button"
                      aria-label="Previous testimonial"
                      onClick={() => go(index - 1)}
                      className={`flex h-11 w-11 cursor-pointer items-center justify-center rounded-full border border-border text-foreground transition-colors duration-200 hover:border-primary hover:text-primary-strong ${focusRing}`}
                    >
                      <ArrowLeft className="h-4 w-4" aria-hidden="true" strokeWidth={2} />
                    </button>
                    <button
                      type="button"
                      aria-label="Next testimonial"
                      onClick={() => go(index + 1)}
                      className={`flex h-11 w-11 cursor-pointer items-center justify-center rounded-full border border-border text-foreground transition-colors duration-200 hover:border-primary hover:text-primary-strong ${focusRing}`}
                    >
                      <ArrowRight className="h-4 w-4" aria-hidden="true" strokeWidth={2} />
                    </button>
                    {!reduce && (
                      <button
                        type="button"
                        aria-label={playing ? "Pause autoplay" : "Start autoplay"}
                        aria-pressed={!playing}
                        onClick={() => setPlaying((p) => !p)}
                        className={`ml-1 flex h-11 cursor-pointer items-center gap-2 rounded-full px-4 font-mono text-xs tracking-widest text-muted-foreground uppercase transition-colors duration-200 hover:text-primary-strong ${focusRing}`}
                      >
                        {playing ? (
                          <Pause className="h-3.5 w-3.5" aria-hidden="true" strokeWidth={2} />
                        ) : (
                          <Play className="h-3.5 w-3.5" aria-hidden="true" strokeWidth={2} />
                        )}
                        {playing ? "Auto" : "Paused"}
                      </button>
                    )}
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Channel selector: each tab doubles as the autoplay timer */}
          <ul
            aria-label="Choose a testimonial"
            className="mt-6 flex gap-2 overflow-x-auto pb-1 sm:grid sm:grid-cols-5 sm:gap-3 sm:overflow-visible"
          >
            {TESTIMONIALS.map((t, i) => {
              const isActive = i === index;
              return (
                <li key={t.company} className="min-w-[9.5rem] shrink-0 sm:min-w-0">
                  <button
                    type="button"
                    aria-pressed={isActive}
                    onClick={() => go(i)}
                    className={`group/tab relative flex w-full cursor-pointer flex-col items-start gap-2 px-1 pt-4 pb-1 text-left ${focusRing}`}
                  >
                    <span
                      aria-hidden="true"
                      className="absolute inset-x-0 top-0 h-px overflow-hidden bg-border"
                    >
                      {isActive && (
                        <span
                          key={index}
                          onAnimationEnd={() => go(index + 1)}
                          className="block h-full w-full origin-left bg-primary"
                          style={
                            reduce
                              ? undefined
                              : {
                                  animation: `dw-progress ${DURATION_MS}ms linear forwards`,
                                  animationPlayState: running ? "running" : "paused",
                                }
                          }
                        />
                      )}
                    </span>
                    <span
                      className={`font-mono text-xs tracking-widest transition-colors duration-200 ${
                        isActive
                          ? "text-primary-strong"
                          : "text-muted-foreground group-hover/tab:text-foreground"
                      }`}
                    >
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <span
                      className={`text-sm font-semibold transition-colors duration-200 ${
                        isActive
                          ? "text-foreground"
                          : "text-muted-foreground group-hover/tab:text-foreground"
                      }`}
                    >
                      {t.company}
                    </span>
                  </button>
                </li>
              );
            })}
          </ul>
        </motion.div>
      </div>
    </section>
  );
}
