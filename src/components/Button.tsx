"use client";

import Link from "next/link";
import { motion, useReducedMotion, type Variants } from "framer-motion";
import { ArrowRight } from "lucide-react";
import {
  useState,
  type AnchorHTMLAttributes,
  type FocusEvent,
  type ReactNode,
} from "react";

const BLOBS = [
  { x: 4, y: 70, s: 44 },
  { x: 18, y: 25, s: 40 },
  { x: 32, y: 75, s: 46 },
  { x: 46, y: 20, s: 42 },
  { x: 60, y: 78, s: 44 },
  { x: 74, y: 25, s: 40 },
  { x: 88, y: 72, s: 46 },
  { x: 98, y: 30, s: 42 },
];

const blobVariants: Variants = {
  off: (i: number) => ({
    scale: 0,
    transition: { duration: 0.22, delay: (BLOBS.length - 1 - i) * 0.02 },
  }),
  on: (i: number) => ({
    scale: 1.7,
    transition: {
      type: "spring",
      stiffness: 190,
      damping: 14,
      delay: i * 0.04,
    },
  }),
};

type ButtonProps = {
  /** Omit `href` to render a real <button> that runs `onClick` (retry, reload). */
  href?: string;
  onClick?: () => void;
  variant?: "primary" | "secondary";
  arrow?: boolean;
  className?: string;
  children: ReactNode;
} & Omit<
  AnchorHTMLAttributes<HTMLAnchorElement>,
  "href" | "className" | "children" | "onClick"
>;

export default function Button({
  href,
  onClick,
  variant = "primary",
  arrow = false,
  className = "",
  children,
  ...rest
}: ButtonProps) {
  const reduce = useReducedMotion();
  const [active, setActive] = useState(false);

  // On hover the foreground-coloured goo fills the button, so the label flips to
  // the background colour. Pick one text colour per state: two competing text-*
  // utilities are resolved by stylesheet order, not class order.
  const resting = variant === "primary" ? "text-on-button" : "text-foreground";
  const base = `${
    variant === "primary" ? "bg-button" : "border border-border"
  } ${active ? "text-background" : resting}`;

  const shared = {
    ...rest,
    className: `relative isolate inline-flex min-h-11 cursor-pointer items-center justify-center gap-2.5 rounded-2xl px-6 py-3 text-base font-semibold transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring ${base} ${className}`,
    onPointerEnter: () => setActive(true),
    onPointerLeave: () => setActive(false),
    onFocus: (e: FocusEvent<HTMLElement>) => {
      if (e.currentTarget.matches(":focus-visible")) setActive(true);
    },
    onBlur: () => setActive(false),
  };

  const content = (
    <>
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 overflow-hidden rounded-2xl"
      >
        {reduce ? (
          <span
            className={`absolute inset-0 bg-foreground transition-opacity duration-150 ${
              active ? "opacity-100" : "opacity-0"
            }`}
          />
        ) : (
          <span
            className="absolute -inset-2"
            style={{ filter: "url(#goo)" }}
          >
            {BLOBS.map((b, i) => (
              <motion.span
                key={i}
                custom={i}
                variants={blobVariants}
                initial="off"
                animate={active ? "on" : "off"}
                className="absolute rounded-full bg-foreground"
                style={{
                  left: `${b.x}%`,
                  top: `${b.y}%`,
                  width: b.s,
                  height: b.s,
                  marginLeft: -b.s / 2,
                  marginTop: -b.s / 2,
                }}
              />
            ))}
          </span>
        )}
      </span>

      <span className="relative">{children}</span>
      {arrow && (
        <motion.span
          aria-hidden="true"
          className="relative flex"
          animate={{ x: active && !reduce ? 3 : 0 }}
          transition={{ duration: 0.2 }}
        >
          <ArrowRight className="h-4 w-4" strokeWidth={2.25} />
        </motion.span>
      )}
    </>
  );

  if (href === undefined) {
    return (
      <button
        type="button"
        onClick={onClick}
        className={shared.className}
        onPointerEnter={shared.onPointerEnter}
        onPointerLeave={shared.onPointerLeave}
        onFocus={shared.onFocus}
        onBlur={shared.onBlur}
      >
        {content}
      </button>
    );
  }

  return href.startsWith("/") ? (
    <Link href={href} onClick={onClick} {...shared}>
      {content}
    </Link>
  ) : (
    <a href={href} onClick={onClick} {...shared}>
      {content}
    </a>
  );
}