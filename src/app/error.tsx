"use client"; // Error boundaries must be Client Components

import { useEffect } from "react";
import Button from "@/components/Button";
import ErrorScreen, { ReadoutLine } from "@/components/ErrorScreen";
import { siteConfig } from "@/lib/navigation";

export default function ErrorPage({
  error,
  retry,
}: {
  error: unknown;
  retry: () => void;
}) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  // The digest matches this error to the server logs. Never show the message:
  // in production it can hold details we should not expose.
  const digest =
    error instanceof Error &&
    "digest" in error &&
    typeof error.digest === "string"
      ? error.digest
      : null;

  return (
    <ErrorScreen
      code="500"
      tone="fault"
      eyebrow="System fault"
      heading="Something broke on our side."
      text="A fault stopped this page from loading. It is not you. Try again, and if it keeps happening, let us know."
      readoutTitle="status"
      readout={
        <>
          <ReadoutLine tone="muted">
            <span className="text-primary-strong">$ </span>status
          </ReadoutLine>
          <ReadoutLine>
            <span aria-hidden="true">&#x2717; </span>500 internal fault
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
          <Button href="/" variant="secondary">
            Back to home
          </Button>
        </>
      }
    />
  );
}
