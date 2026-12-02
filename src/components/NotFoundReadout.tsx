"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { ReadoutLine } from "@/components/ErrorScreen";
import { siteConfig } from "@/lib/navigation";

const focusRing =
  "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring";
const linkClass = `cursor-pointer rounded underline decoration-border underline-offset-4 transition-colors duration-200 hover:text-primary-strong hover:decoration-primary ${focusRing}`;

/** Terminal lines for the 404 screen: echoes the missing path and offers real routes. */
export default function NotFoundReadout() {
  const pathname = usePathname();

  return (
    <>
      <ReadoutLine tone="muted">
        <span className="text-primary-strong">$ </span>locate{" "}
        <span className="text-foreground">{pathname || "/"}</span>
      </ReadoutLine>
      <ReadoutLine>
        <span aria-hidden="true">&#x2717; </span>no signal: route not found
      </ReadoutLine>
      <ReadoutLine tone="muted">
        <span className="text-primary-strong">$ </span>suggest
      </ReadoutLine>
      <ReadoutLine>
        <span aria-hidden="true" className="text-primary-strong">
          &rarr;{" "}
        </span>
        <Link href="/" className={linkClass}>
          home
        </Link>
        <span aria-hidden="true" className="text-muted-foreground">
          {" "}
          /{" "}
        </span>
        <Link href="/#services" className={linkClass}>
          services
        </Link>
        <span aria-hidden="true" className="text-muted-foreground">
          {" "}
          /{" "}
        </span>
        <a href={`mailto:${siteConfig.email}`} className={linkClass}>
          email us
        </a>
      </ReadoutLine>
    </>
  );
}
