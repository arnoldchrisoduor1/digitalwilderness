import Link from "next/link";
import { Mail, Phone } from "lucide-react";
import BackToTop from "@/components/BackToTop";
import { navItems, siteConfig } from "@/lib/navigation";

// Fixed rather than `new Date()`: reading the clock in a server component can
// break prerendering. Bump yearly.
const COPYRIGHT_YEAR = 2026;

const TICKER = [
  "Product strategy",
  "UX / UI design",
  "Web development",
  "Mobile and custom software",
  "Hardware and IoT",
  "SEO, support and growth",
];

// Flatten the nav so every page is one click from the footer.
const PAGES = navItems.flatMap((item) =>
  item.children ? item.children : [{ label: item.label, href: item.href }]
);

const focusRing =
  "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring";
// Reads as a link at rest (full-strength text, underline), then a tangerine
// dash slides in and the underline turns tangerine on hover.
const linkClass = `inline-flex min-h-9 cursor-pointer items-center rounded text-base font-medium text-foreground underline decoration-border decoration-1 underline-offset-[6px] transition-colors duration-200 before:mr-0 before:inline-block before:h-0.5 before:w-0 before:bg-accent before:transition-all before:duration-200 hover:text-primary-strong hover:decoration-accent hover:before:mr-2 hover:before:w-3 focus-visible:before:mr-2 focus-visible:before:w-3 motion-reduce:before:transition-none ${focusRing}`;

function LeafMark({ className }: { className?: string }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 48 48" className={className} fill="none">
      <path d="M10 38C10 20 22 8 40 8c0 18-12 30-30 30Z" className="fill-primary" />
      <path
        d="M10 38c6-10 14-18 24-24"
        className="text-on-primary"
        stroke="currentColor"
        strokeWidth="2.5"
        strokeLinecap="round"
      />
    </svg>
  );
}

export default function Footer() {
  return (
    <footer className="relative isolate mt-auto overflow-hidden border-t border-border">
      {/* Ticker (decorative: the same services are listed in the Services column) */}
      <div
        aria-hidden="true"
        className="group/ticker overflow-hidden border-b border-border py-4 [mask-image:linear-gradient(to_right,transparent,black_8%,black_92%,transparent)]"
      >
        <div className="flex w-max motion-safe:animate-[dw-marquee_48s_linear_infinite] motion-safe:group-hover/ticker:[animation-play-state:paused]">
          {[0, 1].map((copy) => (
            <ul key={copy} className="flex shrink-0 items-center">
              {TICKER.map((item) => (
                <li
                  key={item}
                  className="flex items-center font-mono text-xs tracking-[0.2em] whitespace-nowrap text-muted-foreground uppercase"
                >
                  <span>{item}</span>
                  <span className="mx-8 h-1.5 w-1.5 rotate-45 border border-accent/80" />
                </li>
              ))}
            </ul>
          ))}
        </div>
      </div>

      <div className="px-6 pt-16 sm:px-10 lg:px-16">
        <div className="mx-auto grid w-full max-w-6xl gap-12 lg:grid-cols-12 lg:gap-8">
          {/* Brand */}
          <div className="lg:col-span-5">
            <Link
              href="/"
              aria-label={`${siteConfig.name} home`}
              className={`inline-flex items-center gap-2.5 rounded-lg ${focusRing}`}
            >
              <LeafMark className="h-9 w-9" />
              <span className="font-serif text-xl leading-none font-semibold text-foreground">
                {siteConfig.name}
              </span>
            </Link>
            <p className="mt-6 max-w-sm text-base leading-7 text-muted-foreground">
              A software and hardware studio and applied research lab. Products
              grown where the map runs out.
            </p>
            <p className="mt-6 inline-flex items-center gap-3 rounded-full border border-border px-4 py-1.5 font-mono text-xs tracking-widest text-foreground uppercase">
              <span
                aria-hidden="true"
                className="h-2 w-2 rounded-full bg-accent motion-safe:animate-pulse"
              />
              {siteConfig.status}
            </p>
          </div>

          {/* Link columns */}
          <nav
            aria-label="Footer"
            className="grid grid-cols-2 gap-10 sm:grid-cols-3 lg:col-span-7 lg:pl-8"
          >
            <div>
              <h2 className="mb-4 flex items-center gap-3 font-mono text-xs tracking-widest text-primary-strong uppercase before:h-px before:w-4 before:bg-accent">
                Navigate
              </h2>
              <ul className="space-y-1">
                {PAGES.map((page) => (
                  <li key={page.href}>
                    <Link href={page.href} className={linkClass}>
                      {page.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h2 className="mb-4 flex items-center gap-3 font-mono text-xs tracking-widest text-primary-strong uppercase before:h-px before:w-4 before:bg-accent">
                Services
              </h2>
              <ul className="space-y-1">
                {TICKER.map((service) => (
                  <li key={service}>
                    <Link href="/#services" className={linkClass}>
                      {service}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div className="col-span-2 sm:col-span-1">
              <h2 className="mb-4 flex items-center gap-3 font-mono text-xs tracking-widest text-primary-strong uppercase before:h-px before:w-4 before:bg-accent">
                Contact
              </h2>
              <ul className="space-y-1">
                <li>
                  <a href={`mailto:${siteConfig.email}`} className={linkClass}>
                    <Mail className="mr-2 h-4 w-4 shrink-0 text-accent" aria-hidden="true" strokeWidth={1.75} />
                    {siteConfig.email}
                  </a>
                </li>
                <li>
                  <a href={`tel:${siteConfig.phone}`} className={linkClass}>
                    <Phone className="mr-2 h-4 w-4 shrink-0 text-accent" aria-hidden="true" strokeWidth={1.75} />
                    {siteConfig.phone}
                  </a>
                </li>
              </ul>
            </div>
          </nav>
        </div>

        {/* Bottom bar */}
        <div className="mx-auto mt-16 flex w-full max-w-6xl flex-wrap items-center justify-between gap-4 border-t border-border py-6">
          <p className="font-mono text-xs tracking-widest text-muted-foreground uppercase">
            &copy; {COPYRIGHT_YEAR} {siteConfig.name}
          </p>
          <BackToTop />
        </div>

        {/* Giant wordmark: outlined, fades into the page */}
        <div
          aria-hidden="true"
          className="pointer-events-none -mb-[1.6vw] text-center font-serif text-[8vw] leading-[0.85] font-semibold tracking-tight whitespace-nowrap uppercase select-none [mask-image:linear-gradient(to_bottom,black_30%,transparent_95%)]"
          style={{
            color: "transparent",
            WebkitTextStroke: "1px var(--color-border)",
            backgroundImage:
              "linear-gradient(to bottom, color-mix(in oklab, var(--color-primary) 30%, transparent), transparent 85%)",
            backgroundClip: "text",
            WebkitBackgroundClip: "text",
          }}
        >
          Digital Wilderness
        </div>
      </div>
    </footer>
  );
}
