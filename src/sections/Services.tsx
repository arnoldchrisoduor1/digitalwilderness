"use client";

import { useState } from "react";
import {
  AnimatePresence,
  motion,
  useReducedMotion,
  type Variants,
} from "framer-motion";
import {
  Check,
  CircuitBoard,
  CodeXml,
  Compass,
  PenTool,
  Plus,
  Smartphone,
  TrendingUp,
  type LucideIcon,
} from "lucide-react";
import Button from "@/components/Button";

type Service = {
  title: string;
  text: string;
  detail: string;
  deliverables: string[];
  icon: LucideIcon;
};

// Edit the copy here.
const SERVICES: Service[] = [
  {
    title: "Product strategy",
    text: "Roadmaps grounded in user research, business goals and what is actually feasible to build.",
    detail:
      "We start with discovery — talking to users, mapping constraints and defining what success looks like — so every later decision has a reason behind it.",
    deliverables: [
      "Discovery & user research",
      "Product roadmap & scoping",
      "Prototyping & validation",
    ],
    icon: Compass,
  },
  {
    title: "UX / UI design",
    text: "Interfaces people understand on first use, built into design systems that scale with the product.",
    detail:
      "From flows and wireframes to polished screens and tested prototypes, design stays close to real user behaviour — not just how things look in a deck.",
    deliverables: [
      "UX research & user flows",
      "UI design & design systems",
      "Prototypes & usability testing",
    ],
    icon: PenTool,
  },
  {
    title: "Web development",
    text: "Fast, accessible websites and web platforms that rank well and convert visitors into customers.",
    detail:
      "Marketing sites, client portals and web apps — built with performance and SEO in mind from the first commit, not bolted on at the end.",
    deliverables: [
      "Business & marketing sites",
      "Web apps & client portals",
      "CMS & e-commerce builds",
    ],
    icon: CodeXml,
  },
  {
    title: "Mobile & custom software",
    text: "Apps and internal tools that replace spreadsheets, queues and manual work with systems that just run.",
    detail:
      "Customer apps, staff dashboards and back-office systems — designed around how your team actually works day to day.",
    deliverables: [
      "iOS & Android apps",
      "Internal tools & dashboards",
      "APIs & third-party integrations",
    ],
    icon: Smartphone,
  },
  {
    title: "Hardware & IoT",
    text: "Devices, sensors and firmware that connect the physical side of your operation to the software.",
    detail:
      "Applied research in our lab: embedded systems and sensor setups wired into dashboards you can act on, not just data you collect.",
    deliverables: [
      "Embedded firmware",
      "Sensors & device setup",
      "Device-to-dashboard pipelines",
    ],
    icon: CircuitBoard,
  },
  {
    title: "SEO, support & growth",
    text: "Stay found, stay fast and stay running after launch — search visibility, monitoring and ongoing improvements.",
    detail:
      "Launch is the start. We keep products indexed, performant and supported, with reporting that shows what is working.",
    deliverables: [
      "Technical SEO & indexing",
      "Performance & analytics",
      "Maintenance & 24/7 support",
    ],
    icon: TrendingUp,
  },
];

const EASE = [0.22, 1, 0.36, 1] as const;
const focusRing =
  "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring";

export default function Services() {
  const reduce = useReducedMotion() ?? false;
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const fadeUp: Variants = {
    hidden: reduce ? { opacity: 0 } : { opacity: 0, y: 16, filter: "blur(6px)" },
    show: {
      opacity: 1,
      y: 0,
      filter: "blur(0px)",
      transition: { duration: 0.6, ease: EASE },
    },
  };

  const list: Variants = {
    hidden: {},
    show: { transition: { staggerChildren: 0.09, delayChildren: 0.15 } },
  };

  const line: Variants = {
    hidden: { scaleX: reduce ? 1 : 0 },
    show: { scaleX: 1, transition: { duration: 0.8, ease: EASE } },
  };

  const viewport = { once: true, amount: 0.2 } as const;

  return (
    <section
      id="services"
      aria-labelledby="services-heading"
      className="border-t border-border px-6 py-24 sm:px-10 lg:px-16"
    >
      <div className="mx-auto grid w-full max-w-6xl gap-12 lg:grid-cols-12 lg:gap-16">
        {/* Heading */}
        <div className="lg:col-span-5">
          <motion.div
            className="lg:sticky lg:top-[calc(var(--header-h)+2rem)]"
            variants={fadeUp}
            initial="hidden"
            whileInView="show"
            viewport={viewport}
          >
            <p className="mb-6 flex items-center gap-4 text-sm font-semibold tracking-[0.18em] text-primary-strong uppercase">
              <span aria-hidden="true" className="h-px w-10 bg-accent" />
              What we do
            </p>

            <h2
              id="services-heading"
              className="font-serif text-4xl leading-[1.05] font-semibold tracking-tight text-balance sm:text-5xl"
            >
              Services we offer
            </h2>

            <p className="mt-6 max-w-sm text-lg leading-8 text-muted-foreground">
              Pick one, combine them, or hand us the whole product — strategy
              through support, under one roof.
            </p>

            <Button
              href="mailto:info@dwlabs2.com"
              arrow
              variant="secondary"
              className="mt-8"
            >
              Talk through your idea
            </Button>

            <p className="mt-8 font-mono text-xs tracking-widest text-muted-foreground uppercase">
              {String(SERVICES.length).padStart(2, "0")} services · one team
            </p>
          </motion.div>
        </div>

        {/* Service index */}
        <div className="relative lg:col-span-7">
          <motion.span
            aria-hidden="true"
            className="absolute inset-x-0 top-0 h-px origin-left bg-border"
            variants={line}
            initial="hidden"
            whileInView="show"
            viewport={viewport}
          />

          <motion.ul
            variants={list}
            initial="hidden"
            whileInView="show"
            viewport={viewport}
          >
            {SERVICES.map((service, i) => {
              const Icon = service.icon;
              const open = openIndex === i;
              const panelId = `service-panel-${i}`;
              const buttonId = `service-button-${i}`;

              return (
                <motion.li key={service.title} variants={fadeUp} className="relative">
                  <div className="group relative isolate">
                    {/* hover wash */}
                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 -z-10 origin-left scale-x-0 bg-border/30 transition-transform duration-300 group-hover:scale-x-100 motion-reduce:transition-none"
                    />

                    {/* tangerine tick on hover or when open */}
                    <span
                      aria-hidden="true"
                      className={`pointer-events-none absolute top-7 left-0 h-6 w-0.5 origin-top bg-accent transition-transform duration-300 group-hover:scale-y-100 motion-reduce:transition-none ${
                        open ? "scale-y-100" : "scale-y-0"
                      }`}
                    />

                    <button
                      type="button"
                      id={buttonId}
                      aria-expanded={open}
                      aria-controls={panelId}
                      onClick={() => setOpenIndex(open ? null : i)}
                      className={`grid w-full cursor-pointer grid-cols-[2rem_1fr_auto] items-start gap-4 px-2 py-7 text-left sm:grid-cols-[3rem_1fr_auto] sm:gap-6 sm:px-4 ${focusRing}`}
                    >
                      <span className="pt-2 font-mono text-xs tracking-widest text-muted-foreground transition-colors duration-300 group-hover:text-accent">
                        {String(i + 1).padStart(2, "0")}
                      </span>

                      <span className="min-w-0">
                        <span className="flex items-center gap-3">
                          <Icon
                            aria-hidden="true"
                            strokeWidth={1.75}
                            className="h-5 w-5 shrink-0 text-accent"
                          />
                          <span
                            className={`font-serif text-2xl leading-tight font-semibold transition-transform duration-300 group-hover:translate-x-1 sm:text-3xl motion-reduce:transition-none ${
                              open ? "text-primary-strong" : "text-foreground"
                            }`}
                          >
                            {service.title}
                          </span>
                        </span>
                        <span className="mt-2 block text-base leading-7 text-muted-foreground">
                          {service.text}
                        </span>
                      </span>

                      <span
                        aria-hidden="true"
                        className={`mt-2 flex h-9 w-9 items-center justify-center rounded-full border transition-all duration-300 motion-reduce:transition-none ${
                          open
                            ? "rotate-45 border-primary bg-primary text-on-primary"
                            : "border-border text-foreground group-hover:border-primary group-hover:text-primary-strong"
                        }`}
                      >
                        <Plus className="h-4 w-4" strokeWidth={2.25} />
                      </span>
                    </button>

                    <AnimatePresence initial={false}>
                      {open && (
                        <motion.div
                          id={panelId}
                          role="region"
                          aria-labelledby={buttonId}
                          key="panel"
                          initial={reduce ? { opacity: 0 } : { height: 0, opacity: 0 }}
                          animate={reduce ? { opacity: 1 } : { height: "auto", opacity: 1 }}
                          exit={reduce ? { opacity: 0 } : { height: 0, opacity: 0 }}
                          transition={{ duration: 0.4, ease: EASE }}
                          className="overflow-hidden"
                        >
                          <div className="grid gap-6 px-2 pb-8 sm:grid-cols-[3rem_1fr] sm:px-4">
                            <span aria-hidden="true" className="hidden sm:block" />
                            <div>
                              <p className="max-w-md text-base leading-7 text-muted-foreground">
                                {service.detail}
                              </p>
                              <ul className="mt-5 flex flex-wrap gap-2">
                                {service.deliverables.map((item) => (
                                  <li
                                    key={item}
                                    className="flex items-center gap-2 rounded-full border border-border px-3 py-1.5 text-sm text-foreground"
                                  >
                                    <Check
                                      aria-hidden="true"
                                      strokeWidth={2.5}
                                      className="h-3.5 w-3.5 text-accent"
                                    />
                                    {item}
                                  </li>
                                ))}
                              </ul>
                            </div>
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>

                  {/* divider draws in */}
                  <motion.span
                    aria-hidden="true"
                    variants={line}
                    className="absolute inset-x-0 bottom-0 h-px origin-left bg-border"
                  />
                </motion.li>
              );
            })}
          </motion.ul>
        </div>
      </div>
    </section>
  );
}
