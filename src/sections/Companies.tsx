"use client";

import { motion, useReducedMotion, type Variants } from "framer-motion";
import { ArrowUpRight } from "lucide-react";

type Company = {
  name: string;
  sector: string;
  work: string;
  href?: string;
};

// Edit the copy here. Add `href` to make a row a link.
const COMPANIES: Company[] = [
  {
    name: "Blaze Security",
    sector: "Security",
    work: "Website, SEO and search indexing.",
  },
  {
    name: "Maison Haus of Tech",
    sector: "Technology",
    work: "Product design and custom software.",
  },
  {
    name: "Unga Sacco",
    sector: "Finance",
    work: "Member-facing web platform.",
  },
  {
    name: "Baitul Laundry",
    sector: "Services",
    work: "Orders, pickups and billing app.",
  },
  {
    name: "Villa Allegra",
    sector: "Real estate",
    work: "Property listings and client portal.",
  },
];

const EASE = [0.22, 1, 0.36, 1] as const;

export default function Companies() {
  const reduce = useReducedMotion();

  const fadeUp: Variants = {
    hidden: reduce ? { opacity: 1 } : { opacity: 0, y: 16 },
    show: {
      opacity: 1,
      y: 0,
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
      id="work"
      aria-labelledby="companies-heading"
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
              Selected clients
            </p>

            <h2
              id="companies-heading"
              className="font-serif text-4xl leading-[1.05] font-semibold tracking-tight text-balance sm:text-5xl"
            >
              Companies we work with
            </h2>

            <p className="mt-6 max-w-sm text-lg leading-8 text-muted-foreground">
              From storefront sites to systems that run daily operations.
            </p>

            <p className="mt-8 font-mono text-xs tracking-widest text-muted-foreground uppercase">
              {String(COMPANIES.length).padStart(2, "0")} partners and counting
            </p>
          </motion.div>
        </div>

        {/* Index */}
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
            {COMPANIES.map((company, i) => {
              const inner = (
                <>
                  {/* hover wash */}
                  <span
                    aria-hidden="true"
                    className="absolute inset-0 -z-10 origin-left scale-x-0 bg-border/30 transition-transform duration-300 group-hover:scale-x-100 group-focus-visible:scale-x-100 motion-reduce:transition-none"
                  />

                  {/* tangerine tick on hover */}
                  <span
                    aria-hidden="true"
                    className="absolute top-7 left-0 h-6 w-0.5 origin-top scale-y-0 bg-accent transition-transform duration-300 group-hover:scale-y-100 group-focus-visible:scale-y-100 motion-reduce:transition-none"
                  />

                  <span className="pt-2 font-mono text-xs tracking-widest text-muted-foreground transition-colors duration-300 group-hover:text-accent group-focus-visible:text-accent">
                    {String(i + 1).padStart(2, "0")}
                  </span>

                  <span className="min-w-0">
                    <span className="block font-serif text-2xl leading-tight font-semibold text-foreground transition-transform duration-300 group-hover:translate-x-1 sm:text-3xl motion-reduce:transition-none">
                      {company.name}
                    </span>
                    <span className="mt-2 block text-base leading-7 text-muted-foreground">
                      {company.work}
                    </span>
                  </span>

                  <span className="flex flex-col items-end gap-3">
                    <span className="rounded-full border border-border px-3 py-1 font-mono text-xs text-foreground">
                      {company.sector}
                    </span>
                    {company.href && (
                      <ArrowUpRight
                        aria-hidden="true"
                        strokeWidth={1.75}
                        className="h-5 w-5 text-accent transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 motion-reduce:transition-none"
                      />
                    )}
                  </span>
                </>
              );

              const rowClass =
                "group relative isolate grid grid-cols-[2rem_1fr_auto] items-start gap-4 px-2 py-7 sm:grid-cols-[3rem_1fr_auto] sm:gap-6 sm:px-4";

              return (
                <motion.li
                  key={company.name}
                  variants={fadeUp}
                  className="relative"
                >
                  {company.href ? (
                    <a
                      href={company.href}
                      className={`${rowClass} cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring`}
                    >
                      {inner}
                    </a>
                  ) : (
                    <div className={rowClass}>{inner}</div>
                  )}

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