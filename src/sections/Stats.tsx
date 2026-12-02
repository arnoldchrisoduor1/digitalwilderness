"use client";

import { useEffect, useRef } from "react";
import { animate, motion, useInView, useReducedMotion } from "framer-motion";

type Stat = {
  value: number;
  suffix: string;
  label: string;
};

// Edit the numbers here.
const STATS: Stat[] = [
  { value: 5, suffix: "+", label: "Companies served" },
  { value: 5, suffix: "", label: "Products designed and built" },
  { value: 5, suffix: "", label: "Industries covered" },
  { value: 24, suffix: "/7", label: "Support and maintenance" },
];

function StatValue({ stat }: { stat: Stat }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.6 });
  const reduce = useReducedMotion();

  useEffect(() => {
    if (!inView || !ref.current) return;
    if (reduce) {
      ref.current.textContent = String(stat.value);
      return;
    }
    const controls = animate(0, stat.value, {
      duration: 1.6,
      ease: [0.22, 1, 0.36, 1],
      onUpdate: (v) => {
        if (ref.current) ref.current.textContent = String(Math.round(v));
      },
    });
    return () => controls.stop();
  }, [inView, reduce, stat.value]);

  return (
    <span ref={ref} className="tabular-nums">
      {reduce ? stat.value : 0}
    </span>
  );
}

export default function Stats() {
  const reduce = useReducedMotion();

  return (
    <section
      aria-label="Studio statistics"
      className="px-6 py-16 sm:px-10 sm:py-20 lg:px-16"
    >
      <dl className="mx-auto grid w-full max-w-6xl grid-cols-2 gap-x-6 gap-y-10 lg:grid-cols-4">
        {STATS.map((stat, i) => (
          <motion.div
            key={stat.label}
            className="relative border-l border-border pl-5 before:absolute before:top-0 before:-left-px before:h-6 before:w-0.5 before:bg-accent sm:pl-6"
            initial={reduce ? { opacity: 1 } : { opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 0.6, delay: i * 0.1, ease: [0.22, 1, 0.36, 1] }}
          >
            <dd className="font-serif text-5xl leading-none font-semibold text-foreground sm:text-6xl">
              <StatValue stat={stat} />
              <span className="text-accent">{stat.suffix}</span>
            </dd>
            <dt className="mt-3 font-mono text-xs tracking-widest text-muted-foreground uppercase">
              {stat.label}
            </dt>
          </motion.div>
        ))}
      </dl>
    </section>
  );
}
