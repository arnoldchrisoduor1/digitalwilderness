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
];

export default function Companies() {
  return (
    <section
      aria-labelledby="companies-heading"
      className="border-t border-border px-6 py-24 sm:px-10 lg:px-16"
    >
      <div className="mx-auto grid w-full max-w-6xl gap-12 lg:grid-cols-12 lg:gap-16">
        {/* Heading */}
        <div className="lg:col-span-5">
          <div className="lg:sticky lg:top-[calc(var(--header-h)+2rem)]">
            <p className="mb-6 flex items-center gap-4 text-sm font-semibold tracking-[0.18em] text-primary-strong uppercase">
              <span aria-hidden="true" className="h-px w-10 bg-primary" />
              Selected clients
            </p>

            <h2
              id="companies-heading"
              className="font-serif text-4xl leading-[1.05] font-semibold tracking-tight text-balance sm:text-5xl"
            >
              Companies we&rsquo;ve built for
            </h2>

            <p className="mt-6 max-w-sm text-lg leading-8 text-muted-foreground">
              From storefront sites to systems that run daily operations.
            </p>

            <p className="mt-8 font-mono text-xs tracking-widest text-muted-foreground uppercase">
              {String(COMPANIES.length).padStart(2, "0")} partners and counting
            </p>
          </div>
        </div>

        {/* Index */}
        <ul className="border-t border-border lg:col-span-7">
          {COMPANIES.map((company, i) => {
            const inner = (
              <>
                {/* hover wash */}
                <span
                  aria-hidden="true"
                  className="absolute inset-0 -z-10 origin-left scale-x-0 bg-border/30 transition-transform duration-300 group-hover:scale-x-100 group-focus-visible:scale-x-100 motion-reduce:transition-none"
                />

                <span className="pt-2 font-mono text-xs tracking-widest text-muted-foreground">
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
                      className="h-5 w-5 text-primary-strong transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 motion-reduce:transition-none"
                    />
                  )}
                </span>
              </>
            );

            const rowClass =
              "group relative isolate grid grid-cols-[2rem_1fr_auto] items-start gap-4 border-b border-border px-2 py-7 sm:grid-cols-[3rem_1fr_auto] sm:gap-6 sm:px-4";

            return (
              <li key={company.name}>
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
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}