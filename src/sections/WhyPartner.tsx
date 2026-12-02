"use client";

import { useEffect, useState, type PointerEvent } from "react";
import {
  motion,
  useMotionTemplate,
  useMotionValue,
  useReducedMotion,
  useSpring,
  type Variants,
} from "framer-motion";
import { Cpu, Gauge, Layers, LifeBuoy, type LucideIcon } from "lucide-react";
import Button from "@/components/Button";

type Reason = {
  title: string;
  text: string;
  icon: LucideIcon;
};

// Edit the copy here.
const REASONS: Reason[] = [
  {
    title: "One team, end to end",
    text: "Strategy, design, build and support under one roof. Nothing gets lost between vendors.",
    icon: Layers,
  },
  {
    title: "Software and hardware",
    text: "A studio and applied research lab in one — devices, dashboards and the systems behind them.",
    icon: Cpu,
  },
  {
    title: "Built for daily operations",
    text: "Products that hold up under real foot traffic, real users and real deadlines.",
    icon: Gauge,
  },
  {
    title: "Support that stays",
    text: "Launch is the start. We maintain, monitor and keep improving what we ship.",
    icon: LifeBuoy,
  },
];

const EASE = [0.22, 1, 0.36, 1] as const;
const CHAMFER =
  "polygon(0 0, calc(100% - 22px) 0, 100% 22px, 100% 100%, 22px 100%, 0 calc(100% - 22px))";

function useFinePointer() {
  const [fine, setFine] = useState(false);
  useEffect(() => {
    const mq = window.matchMedia("(pointer: fine)");
    const update = () => setFine(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);
  return fine;
}

function ReasonCard({
  reason,
  index,
  variants,
  reduce,
  fine,
}: {
  reason: Reason;
  index: number;
  variants: Variants;
  reduce: boolean;
  fine: boolean;
}) {
  const Icon = reason.icon;
  const interactive = !reduce && fine;

  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const rx = useSpring(0, { stiffness: 160, damping: 18 });
  const ry = useSpring(0, { stiffness: 160, damping: 18 });
  const spotlight = useMotionTemplate`radial-gradient(260px circle at ${mx}px ${my}px, color-mix(in oklab, var(--color-primary) 22%, transparent), transparent 70%)`;

  const onMove = (e: PointerEvent<HTMLDivElement>) => {
    if (!interactive) return;
    const r = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - r.left;
    const y = e.clientY - r.top;
    mx.set(x);
    my.set(y);
    ry.set((x / r.width - 0.5) * 12);
    rx.set(-(y / r.height - 0.5) * 12);
  };
  const onLeave = () => {
    rx.set(0);
    ry.set(0);
  };

  return (
    <motion.li variants={variants} className="[perspective:1000px]">
      <motion.div
        onPointerMove={onMove}
        onPointerLeave={onLeave}
        style={
          interactive
            ? { rotateX: rx, rotateY: ry, transformPerspective: 1000 }
            : undefined
        }
        className="group relative h-full"
      >
        {/* Border layer: slightly larger than the card, clipped the same way */}
        <div
          aria-hidden="true"
          className="absolute inset-0 overflow-hidden bg-border transition-colors duration-300 group-hover:bg-primary/60"
          style={{ clipPath: CHAMFER }}
        >
          {!reduce && (
            <motion.div
              className="absolute top-1/2 left-1/2 aspect-square w-[160%] -translate-x-1/2 -translate-y-1/2 opacity-0 transition-opacity duration-500 group-hover:opacity-100"
              style={{
                background:
                  "conic-gradient(from 0deg, transparent 0 70%, var(--color-primary) 90%, transparent 100%)",
              }}
              animate={{ rotate: 360 }}
              transition={{ duration: 6, ease: "linear", repeat: Infinity }}
            />
          )}
        </div>

        {/* Card surface */}
        <div
          className="relative m-px h-[calc(100%-2px)] overflow-hidden bg-background/90 p-7 backdrop-blur-md"
          style={{ clipPath: CHAMFER }}
        >
          {/* Dot grid */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 opacity-[0.35] [mask-image:linear-gradient(to_bottom_right,black,transparent_70%)]"
            style={{
              backgroundImage:
                "radial-gradient(var(--color-border) 1px, transparent 1px)",
              backgroundSize: "16px 16px",
            }}
          />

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
            className="absolute top-3 left-3 h-2 w-2 border-t border-l border-primary/70 transition-all duration-300 group-hover:h-4 group-hover:w-4 group-hover:border-primary"
          />
          <span
            aria-hidden="true"
            className="absolute right-3 bottom-3 h-2 w-2 border-r border-b border-primary/70 transition-all duration-300 group-hover:h-4 group-hover:w-4 group-hover:border-primary"
          />

          <div className="relative flex flex-col gap-5">
            <div className="flex items-center justify-between">
              <span className="relative flex h-12 w-12 items-center justify-center rounded-xl bg-border/40 text-primary-strong transition-colors duration-200 group-hover:bg-primary group-hover:text-on-primary">
                <span
                  aria-hidden="true"
                  className="absolute -inset-1.5 rounded-2xl border border-dashed border-primary/40 opacity-0 transition-opacity duration-300 group-hover:opacity-100 motion-safe:group-hover:animate-[spin_8s_linear_infinite]"
                />
                <Icon className="h-6 w-6" aria-hidden="true" strokeWidth={1.75} />
              </span>

              <span className="flex items-center gap-2 font-mono text-xs tracking-widest text-muted-foreground">
                <motion.span
                  aria-hidden="true"
                  className="h-1.5 w-1.5 rounded-full bg-primary"
                  animate={
                    reduce
                      ? undefined
                      : { opacity: [1, 0.3, 1], scale: [1, 0.7, 1] }
                  }
                  transition={{
                    duration: 2,
                    repeat: Infinity,
                    ease: "easeInOut",
                    delay: index * 0.3,
                  }}
                />
                {String(index + 1).padStart(2, "0")}
              </span>
            </div>

            <h3 className="font-serif text-xl leading-snug font-semibold text-foreground">
              {reason.title}
            </h3>
            <p className="text-base leading-7 text-muted-foreground">
              {reason.text}
            </p>
          </div>
        </div>
      </motion.div>
    </motion.li>
  );
}

export default function WhyPartner() {
  const reduce = useReducedMotion() ?? false;
  const fine = useFinePointer();

  const reveal: Variants = {
    hidden: reduce
      ? { opacity: 0 }
      : { opacity: 0, y: 24, filter: "blur(8px)" },
    show: {
      opacity: 1,
      y: 0,
      filter: "blur(0px)",
      transition: { duration: 0.7, ease: EASE },
    },
  };

  const list: Variants = {
    hidden: {},
    show: { transition: { staggerChildren: 0.1, delayChildren: 0.15 } },
  };

  const viewport = { once: true, amount: 0.2 } as const;

  return (
    <section
      aria-labelledby="why-partner-heading"
      className="relative isolate overflow-hidden border-t border-border px-6 py-24 sm:px-10 lg:px-16"
    >
      {/* Background: faint grid + drifting orbs */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
        <div
          className="absolute inset-0 opacity-30 [mask-image:radial-gradient(ellipse_at_center,black,transparent_70%)]"
          style={{
            backgroundImage:
              "linear-gradient(var(--color-border) 1px, transparent 1px), linear-gradient(90deg, var(--color-border) 1px, transparent 1px)",
            backgroundSize: "48px 48px",
          }}
        />
        {!reduce && (
          <>
            <motion.div
              className="absolute top-10 -left-24 h-72 w-72 rounded-full bg-primary/15 blur-3xl"
              animate={{ x: [0, 60, 0], y: [0, 40, 0] }}
              transition={{ duration: 22, repeat: Infinity, ease: "easeInOut" }}
            />
            <motion.div
              className="absolute -right-24 bottom-0 h-80 w-80 rounded-full bg-primary/10 blur-3xl"
              animate={{ x: [0, -50, 0], y: [0, -50, 0] }}
              transition={{ duration: 28, repeat: Infinity, ease: "easeInOut" }}
            />
          </>
        )}
      </div>

      <div className="relative mx-auto grid w-full max-w-6xl gap-12 lg:grid-cols-12 lg:gap-8">
        {/* Connecting lines (desktop, motion only) */}
        {!reduce && (
          <svg
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 hidden h-full w-full sm:block"
            preserveAspectRatio="none"
            viewBox="0 0 100 100"
          >
            <motion.path
              d="M 12 12 L 88 88 M 88 12 L 12 88"
              fill="none"
              stroke="var(--color-primary)"
              strokeOpacity="0.35"
              strokeWidth="1"
              strokeDasharray="2 3"
              vectorEffect="non-scaling-stroke"
              initial={{ pathLength: 0 }}
              whileInView={{ pathLength: 1 }}
              viewport={viewport}
              transition={{ duration: 1.6, ease: EASE, delay: 0.5 }}
            />
            <motion.circle
              r="0.9"
              fill="var(--color-primary)"
              initial={{ cx: 50, cy: 50, opacity: 0 }}
              animate={{
                cx: [50, 88, 50, 12],
                cy: [50, 88, 50, 12],
                opacity: [0, 1, 1, 0],
              }}
              transition={{
                duration: 6,
                repeat: Infinity,
                ease: "linear",
                delay: 2,
              }}
            />
          </svg>
        )}

        {/* Heading */}
        <div className="order-1 flex lg:order-2 lg:col-span-4">
          <motion.div
            className="flex flex-1 flex-col items-center justify-center text-center"
            variants={reveal}
            initial="hidden"
            whileInView="show"
            viewport={viewport}
          >
            <p className="mb-6 flex items-center gap-4 text-sm font-semibold tracking-[0.18em] text-primary-strong uppercase">
              <motion.span
                aria-hidden="true"
                className="h-px bg-accent"
                initial={{ width: reduce ? 40 : 0 }}
                whileInView={{ width: 40 }}
                viewport={viewport}
                transition={{ duration: 0.8, ease: EASE, delay: 0.2 }}
              />
              The Digital Wilderness difference
              <span aria-hidden="true" className="h-px w-10 bg-accent" />
            </p>

            <motion.h2
              id="why-partner-heading"
              className="font-serif text-4xl leading-[1.05] font-semibold tracking-tight text-balance sm:text-5xl"
              style={
                reduce
                  ? undefined
                  : {
                      backgroundImage:
                        "linear-gradient(110deg, var(--color-foreground) 35%, var(--color-primary-strong) 50%, var(--color-foreground) 65%)",
                      backgroundSize: "250% 100%",
                      WebkitBackgroundClip: "text",
                      backgroundClip: "text",
                      color: "transparent",
                    }
              }
              animate={reduce ? undefined : { backgroundPosition: ["120% 0", "-20% 0"] }}
              transition={{
                duration: 5,
                repeat: Infinity,
                repeatDelay: 3,
                ease: "easeInOut",
              }}
            >
              Why partner with us
            </motion.h2>

            <p className="mt-6 max-w-sm text-lg leading-8 text-muted-foreground">
              One accountable team for the whole life of your product — from
              first sketch to shipped system.
            </p>

            <Button
              href="mailto:info@dwlabs2.com"
              arrow
              className="mt-8 transition-shadow duration-300 hover:shadow-[0_0_28px_-4px_var(--color-primary)] focus-visible:shadow-[0_0_28px_-4px_var(--color-primary)]"
            >
              Start a project
            </Button>
          </motion.div>
        </div>

        {/* Left corners */}
        <motion.ul
          variants={list}
          initial="hidden"
          whileInView="show"
          viewport={viewport}
          className="order-2 grid gap-6 lg:order-1 lg:col-span-4 lg:h-full lg:grid-rows-2 lg:py-6 lg:pr-4"
        >
          <ReasonCard
            key={REASONS[0].title}
            reason={REASONS[0]}
            index={0}
            variants={reveal}
            reduce={reduce}
            fine={fine}
          />
          <ReasonCard
            key={REASONS[3].title}
            reason={REASONS[3]}
            index={3}
            variants={reveal}
            reduce={reduce}
            fine={fine}
          />
        </motion.ul>

        {/* Right corners */}
        <motion.ul
          variants={list}
          initial="hidden"
          whileInView="show"
          viewport={viewport}
          className="order-3 grid gap-6 lg:col-span-4 lg:h-full lg:grid-rows-2 lg:py-6 lg:pl-4"
        >
          <ReasonCard
            key={REASONS[1].title}
            reason={REASONS[1]}
            index={1}
            variants={reveal}
            reduce={reduce}
            fine={fine}
          />
          <ReasonCard
            key={REASONS[2].title}
            reason={REASONS[2]}
            index={2}
            variants={reveal}
            reduce={reduce}
            fine={fine}
          />
        </motion.ul>
      </div>
    </section>
  );
}