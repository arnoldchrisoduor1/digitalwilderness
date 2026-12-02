"use client"; // Error boundaries must be Client Components

import { useEffect } from "react";
import Button from "@/components/Button";
import ErrorScreen, { ReadoutLine } from "@/components/ErrorScreen";
import GooFilter from "@/components/GooFilter";
import { lora, raleway } from "@/lib/fonts";
import { siteConfig } from "@/lib/navigation";
import { themeInitScript } from "@/lib/theme";
import "./globals.css";

/**
 * Last resort: renders when the root layout itself fails, so it replaces the
 * layout and must bring its own <html>, fonts, styles and theme. No navbar or
 * router-dependent links here; the app may be in a broken state.
 */
export default function GlobalError({
  error,
  retry,
}: {
  error: unknown;
  retry: () => void;
}) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  const digest =
    error instanceof Error &&
    "digest" in error &&
    typeof error.digest === "string"
      ? error.digest
      : null;

  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${lora.variable} ${raleway.variable} h-full antialiased`}
    >
      <head>
        <title>Something went wrong | Digital Wilderness</title>
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
      </head>
      <body className="flex min-h-full flex-col font-sans">
        <GooFilter />
        <ErrorScreen
          standalone
          code="500"
          tone="fault"
          eyebrow="System fault"
          heading="Something broke on our side."
          text="The whole page failed to load. It is not you. Try again, and if it keeps happening, let us know."
          readoutTitle="status"
          readout={
            <>
              <ReadoutLine tone="muted">
                <span className="text-primary-strong">$ </span>status
              </ReadoutLine>
              <ReadoutLine>
                <span aria-hidden="true">&#x2717; </span>500 critical fault
              </ReadoutLine>
              {digest && (
                <ReadoutLine tone="muted">
                  ref <span className="text-foreground select-all">{digest}</span>
                </ReadoutLine>
              )}
              <ReadoutLine tone="accent">
                <span aria-hidden="true">&rarr; </span>
                persists? email{" "}
                <a
                  href={`mailto:${siteConfig.email}`}
                  className="rounded underline decoration-border underline-offset-4 transition-colors duration-200 hover:text-foreground hover:decoration-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
                >
                  {siteConfig.email}
                </a>
              </ReadoutLine>
            </>
          }
          actions={
            <>
              <Button onClick={() => retry()} arrow>
                Try again
              </Button>
              {/* Full reload: the router may be what broke */}
              <Button
                onClick={() => window.location.assign(window.location.origin)}
                variant="secondary"
              >
                Reload home
              </Button>
            </>
          }
        />
      </body>
    </html>
  );
}
