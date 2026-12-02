import Button from "@/components/Button";
import GrowLetters from "@/components/GrowLetters";
import OrbitRings from "@/components/OrbitRings";
import ProductOrbit from "@/components/ProductOrbit";

export default function Hero() {
  return (
    <section
      aria-labelledby="hero-heading"
      className="relative isolate flex min-h-[calc(100dvh-var(--header-h))] flex-col justify-center overflow-hidden px-6 py-24 sm:px-10 lg:px-16"
    >
      {/* Concentric rings turning in opposite directions */}
      <OrbitRings className="pointer-events-none absolute -top-[22rem] -left-[22rem] -z-10 h-[44rem] w-[44rem] text-border sm:-top-[28rem] sm:-left-[28rem] sm:h-[56rem] sm:w-[56rem]" />

      <div className="relative mx-auto grid w-full max-w-6xl items-center gap-12 lg:grid-cols-12">
        {/* Copy */}
        <div className="lg:col-span-7">
          <p
            className="mb-6 flex items-center gap-4 text-sm font-semibold tracking-[0.18em] text-primary-strong uppercase motion-safe:animate-[fade-up_600ms_ease-out_both]"
          >
            <span aria-hidden="true" className="h-px w-10 bg-primary" />
            Digital Wilderness
          </p>

          <h1
            id="hero-heading"
            className="font-serif text-5xl leading-[1.05] font-semibold tracking-tight text-balance sm:text-6xl lg:text-7xl motion-safe:animate-[fade-up_600ms_ease-out_both]"
            style={{ animationDelay: "80ms" }}
          >
            Software that{" "}
            <GrowLetters
              text="Grows"
              className="font-sans text-primary-strong"
            />{" "}
            with
            you.
          </h1>

          <p
            className="mt-6 max-w-xl text-lg leading-8 text-muted-foreground sm:text-xl motion-safe:animate-[fade-up_600ms_ease-out_both]"
            style={{ animationDelay: "160ms" }}
          >
            A software and hardware studio and applied research lab. We design,
            build and ship products where the map runs out.
          </p>

          <div
            className="mt-10 flex flex-wrap gap-4 motion-safe:animate-[fade-up_600ms_ease-out_both]"
            style={{ animationDelay: "240ms" }}
          >
            <Button
              href="mailto:info@dwlabs2.com"
              arrow
            >
              Start a project
            </Button>
            <Button href="#work" variant="secondary">
              See our work
            </Button>
          </div>

          <ul
            className="mt-12 flex flex-wrap items-center gap-y-2 text-sm text-muted-foreground motion-safe:animate-[fade-up_600ms_ease-out_both]"
            style={{ animationDelay: "320ms" }}
          >
            {["Full-stack web", "IoT + biometrics", "Applied ML"].map((item, i) => (
              <li
                key={item}
                className={i > 0 ? "ml-4 border-l border-border pl-4" : undefined}
              >
                {item}
              </li>
            ))}
          </ul>
        </div>

        <div
          className="w-full lg:col-span-5 lg:justify-self-end motion-safe:animate-[fade-up_600ms_ease-out_both]"
          style={{ animationDelay: "400ms" }}
        >
          <ProductOrbit />
        </div>
      </div>
    </section>
  );
}