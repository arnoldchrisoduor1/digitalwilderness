"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useReducedMotion, type Variants } from "framer-motion";
import { Check, Copy } from "lucide-react";
import Button from "@/components/Button";
import GrowLetters from "@/components/GrowLetters";
import OrbitRings from "@/components/OrbitRings";
import { siteConfig } from "@/lib/navigation";

const STEPS = [
  { key: "brief", text: "Tell us what you are building" },
  { key: "scope", text: "We come back with a plan and a scope" },
  { key: "build", text: "Design, ship, then keep growing" },
];

const EASE = [0.22, 1, 0.36, 1] as const;
const CHAMFER =
  "polygon(0 0, calc(100% - 36px) 0, 100% 36px, 100% 100%, 36px 100%, 0 calc(100% - 36px))";
const focusRing =
  "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring";

export default function Cta() {
  const reduce = useReducedMotion() ?? false;
  const [copied, setCopied] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(
    () => () => {
      if (timer.current) clearTimeout(timer.current);
    },
    []
  );

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(siteConfig.email);
      setCopied(true);
      if (timer.current) clearTimeout(timer.current);
      timer.current = setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard blocked: the address is still visible and the mailto button works.
    }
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

  const lines: Variants = {
    hidden: {},
    show: { transition: { staggerChildren: 0.18, delayChildren: 0.5 } },
  };
  const line: Variants = {
    hidden: reduce ? { opacity: 0 } : { opacity: 0, x: -12 },
    show: { opacity: 1, x: 0, transition: { duration: 0.5, ease: EASE } },
  };

  const viewport = { once: true, amount: 0.25 } as const;

  return (
    <section
      id="contact"
      aria-labelledby="cta-heading"
      className="relative isolate overflow-hidden border-t border-border px-6 py-24 sm:px-10 lg:px-16"
    >
      <motion.div
        className="group relative mx-auto w-full max-w-6xl"
        variants={reveal}
        initial="hidden"
        whileInView="show"
        viewport={viewport}
      >
        {/* Border layer with a light that circles the panel */}
        <div
          aria-hidden="true"
          className="absolute inset-0 overflow-hidden bg-border transition-colors duration-300 group-hover:bg-primary/50"
          style={{ clipPath: CHAMFER }}
        >
          {!reduce && (
            <motion.div
              className="absolute top-1/2 left-1/2 aspect-square w-[200%] -translate-x-1/2 -translate-y-1/2"
              style={{
                background:
                  "conic-gradient(from 0deg, transparent 0 70%, var(--color-primary) 92%, transparent 100%)",
              }}
              animate={{ rotate: 360 }}
              transition={{ duration: 9, ease: "linear", repeat: Infinity }}
            />
          )}
        </div>

        {/* Surface */}
        <div
          className="relative isolate m-px overflow-hidden bg-background px-8 py-14 sm:px-14 sm:py-20"
          style={{ clipPath: CHAMFER }}
        >
          {/* Backdrop: grid, rings, aurora */}
          <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
            <div
              className="absolute inset-0 opacity-30 [mask-image:radial-gradient(ellipse_at_70%_50%,black,transparent_70%)]"
              style={{
                backgroundImage:
                  "linear-gradient(var(--color-border) 1px, transparent 1px), linear-gradient(90deg, var(--color-border) 1px, transparent 1px)",
                backgroundSize: "40px 40px",
              }}
            />
            <OrbitRings className="absolute top-1/2 -right-40 h-[36rem] w-[36rem] -translate-y-1/2 text-border sm:-right-24 sm:h-[44rem] sm:w-[44rem]" />
            {!reduce && (
              <>
                <motion.div
                  className="absolute -top-20 -left-20 h-72 w-72 rounded-full bg-primary/20 blur-3xl"
                  animate={{ x: [0, 50, 0], y: [0, 30, 0] }}
                  transition={{ duration: 20, repeat: Infinity, ease: "easeInOut" }}
                />
                <motion.div
                  className="absolute -right-16 -bottom-24 h-80 w-80 rounded-full bg-primary/15 blur-3xl"
                  animate={{ x: [0, -40, 0], y: [0, -40, 0] }}
                  transition={{ duration: 26, repeat: Infinity, ease: "easeInOut" }}
                />
                <div className="absolute inset-x-0 top-0 h-10 bg-gradient-to-b from-transparent via-primary/10 to-transparent motion-safe:animate-[dw-scan_9s_linear_infinite]" />
              </>
            )}
          </div>

          {/* Corner brackets */}
          <span
            aria-hidden="true"
            className="absolute top-5 left-5 h-3 w-3 border-t border-l border-primary/70"
          />
          <span
            aria-hidden="true"
            className="absolute right-5 bottom-5 h-3 w-3 border-r border-b border-primary/70"
          />

          <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-16">
            {/* Copy */}
            <div className="lg:col-span-7">
              <p className="mb-6 inline-flex items-center gap-3 rounded-full border border-border bg-background/70 px-4 py-1.5 font-mono text-xs tracking-widest text-foreground uppercase backdrop-blur">
                <span
                  aria-hidden="true"
                  className="h-2 w-2 rounded-full bg-accent motion-safe:animate-pulse"
                />
                {siteConfig.status}
              </p>

              <h2
                id="cta-heading"
                className="font-serif text-4xl leading-[1.05] font-semibold tracking-tight text-balance sm:text-5xl lg:text-6xl"
              >
                Ready to{" "}
                <GrowLetters
                  text="grow"
                  className="font-sans text-accent"
                />{" "}
                your next idea?
              </h2>

              <p className="mt-6 max-w-xl text-lg leading-8 text-muted-foreground">
                Bring us the rough sketch, the stalled project or the problem
                nobody has solved yet. We will map the way from here.
              </p>

              <div className="mt-10 flex flex-wrap gap-4">
                <Button
                  href={`mailto:${siteConfig.email}`}
                  arrow
                  className="transition-shadow duration-300 hover:shadow-[0_0_32px_-4px_var(--color-primary)] focus-visible:shadow-[0_0_32px_-4px_var(--color-primary)]"
                >
                  Start a project
                </Button>
                <Button href={`tel:${siteConfig.phone}`} variant="secondary">
                  Call the studio
                </Button>
              </div>
            </div>

            {/* Terminal */}
            <div className="lg:col-span-5">
              <div className="overflow-hidden rounded-2xl border border-border bg-background/80 shadow-[0_20px_60px_-24px_var(--color-primary)] backdrop-blur-md">
                <div className="flex items-center gap-2 border-b border-border px-4 py-3">
                  <span aria-hidden="true" className="h-2.5 w-2.5 rounded-full bg-border" />
                  <span aria-hidden="true" className="h-2.5 w-2.5 rounded-full bg-border" />
                  <span aria-hidden="true" className="h-2.5 w-2.5 rounded-full bg-primary/70" />
                  <span className="ml-3 font-mono text-xs tracking-widest text-muted-foreground uppercase">
                    new-project
                  </span>
                </div>

                <div className="space-y-5 p-5 font-mono text-sm">
                  <motion.ol
                    variants={lines}
                    initial="hidden"
                    whileInView="show"
                    viewport={viewport}
                    className="space-y-3"
                  >
                    {STEPS.map((step, i) => (
                      <motion.li
                        key={step.key}
                        variants={line}
                        className="flex gap-3 leading-6"
                      >
                        <span aria-hidden="true" className="text-primary-strong">
                          0{i + 1}
                        </span>
                        <span>
                          <span className="font-semibold text-foreground">
                            {step.key}
                          </span>
                          <span className="text-muted-foreground"> / {step.text}</span>
                        </span>
                      </motion.li>
                    ))}
                  </motion.ol>

                  <div className="flex items-center justify-between gap-3 rounded-xl border border-border bg-border/20 py-2 pr-2 pl-4">
                    <p className="flex min-w-0 items-center text-foreground">
                      <span aria-hidden="true" className="mr-2 text-primary-strong">
                        &gt;
                      </span>
                      <a
                        href={`mailto:${siteConfig.email}`}
                        className={`truncate rounded transition-colors duration-200 hover:text-primary-strong ${focusRing}`}
                      >
                        {siteConfig.email}
                      </a>
                      <span
                        aria-hidden="true"
                        className="ml-1 inline-block h-4 w-2 bg-primary motion-safe:animate-[dw-blink_1.1s_steps(1)_infinite]"
                      />
                    </p>
                    <button
                      type="button"
                      onClick={copyEmail}
                      aria-label={copied ? "Email copied" : "Copy email address"}
                      className={`flex h-9 shrink-0 cursor-pointer items-center gap-2 rounded-lg border border-border px-3 text-xs tracking-widest text-foreground uppercase transition-colors duration-200 hover:border-primary hover:text-primary-strong ${focusRing}`}
                    >
                      {copied ? (
                        <Check className="h-3.5 w-3.5" aria-hidden="true" strokeWidth={2.25} />
                      ) : (
                        <Copy className="h-3.5 w-3.5" aria-hidden="true" strokeWidth={2} />
                      )}
                      {copied ? "Copied" : "Copy"}
                    </button>
                  </div>
                  <span role="status" className="sr-only">
                    {copied ? "Email address copied to clipboard" : ""}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </motion.div>
    </section>
  );
}
