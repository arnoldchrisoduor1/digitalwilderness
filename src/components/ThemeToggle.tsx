"use client";

import { useLayoutEffect, useRef, useSyncExternalStore } from "react";
import { Moon, Sun } from "lucide-react";
import { runSymbioteTransition } from "@/lib/symbiote";
import {
  applyTheme,
  readTheme,
  subscribeTheme,
  syncTheme,
  type Theme,
} from "@/lib/theme";

export default function ThemeToggle({ className = "" }: { className?: string }) {
  const theme = useSyncExternalStore<Theme>(
    subscribeTheme,
    readTheme,
    () => "light"
  );
  const busy = useRef(false);

  // Re-apply after React clears <html> attributes on the dev Strict Mode remount.
  // No-op in production.
  useLayoutEffect(() => {
    syncTheme();
  }, []);

  const toggle = async () => {
    if (busy.current) return;
    const next: Theme = theme === "dark" ? "light" : "dark";

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) {
      applyTheme(next);
      return;
    }

    busy.current = true;
    try {
      await runSymbioteTransition(() => applyTheme(next), {
        target: next,
        origin: "top-right",
      });
    } finally {
      busy.current = false;
    }
  };

  const isDark = theme === "dark";

  return (
    <button
      type="button"
      onClick={toggle}
      aria-label={isDark ? "Switch to light mode" : "Switch to dark mode"}
      className={`flex h-11 w-11 cursor-pointer items-center justify-center rounded-xl text-foreground transition-colors duration-200 hover:bg-border/40 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring ${className}`}
    >
      {/* Keyed so the wiggle cycle restarts after each theme change */}
      {isDark ? (
        <Sun
          key="sun"
          className="h-5 w-5 motion-safe:animate-[icon-wiggle_6s_ease-in-out_infinite]"
          aria-hidden="true"
        />
      ) : (
        <Moon
          key="moon"
          className="h-5 w-5 motion-safe:animate-[icon-wiggle_6s_ease-in-out_infinite]"
          aria-hidden="true"
        />
      )}
    </button>
  );
}
