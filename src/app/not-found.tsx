import type { Metadata } from "next";
import Button from "@/components/Button";
import ErrorScreen from "@/components/ErrorScreen";
import NotFoundReadout from "@/components/NotFoundReadout";
import { siteConfig } from "@/lib/navigation";

export const metadata: Metadata = {
  title: "Page not found | Digital Wilderness",
};

export default function NotFound() {
  return (
    <ErrorScreen
      code="404"
      tone="lost"
      eyebrow="Signal lost"
      heading="You have wandered off the map."
      text="This page is not here. It may have moved, or the link may be wrong. Head back and we will point you the right way."
      readoutTitle="locate"
      readout={<NotFoundReadout />}
      actions={
        <>
          <Button href="/" arrow>
            Back to home
          </Button>
          <Button href={`mailto:${siteConfig.email}`} variant="secondary">
            Tell us what broke
          </Button>
        </>
      }
    />
  );
}
