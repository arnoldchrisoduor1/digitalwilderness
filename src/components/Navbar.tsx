"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import Button from "@/components/Button";
import ThemeToggle from "@/components/ThemeToggle";
import { navItems, siteConfig } from "@/lib/navigation";

function LeafMark({ className }: { className?: string }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 48 48"
      className={className}
      fill="none"
    >
      <path
        d="M10 38C10 20 22 8 40 8c0 18-12 30-30 30Z"
        className="fill-primary"
      />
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

function Chevron({ className }: { className?: string }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 12 12"
      className={className}
      fill="none"
      stroke="currentColor"
      strokeWidth="1.75"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="m2.5 4.5 3.5 3.5 3.5-3.5" />
    </svg>
  );
}

const focusRing =
  "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring";

export default function Navbar() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [prevPathname, setPrevPathname] = useState(pathname);
  const [openMenu, setOpenMenu] = useState<string | null>(null);
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState<string | null>(null);
  const navRef = useRef<HTMLElement>(null);
  const toggleRef = useRef<HTMLButtonElement>(null);

  // Shadow + collapsing top strip on scroll
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Close everything on route change (adjust during render; no effect needed)
  if (prevPathname !== pathname) {
    setPrevPathname(pathname);
    setOpen(false);
    setOpenMenu(null);
  }

  // Escape closes menus; clicking outside closes dropdowns
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      if (open) toggleRef.current?.focus();
      setOpen(false);
      setOpenMenu(null);
    };
    const onPointerDown = (e: PointerEvent) => {
      if (!navRef.current?.contains(e.target as Node)) setOpenMenu(null);
    };
    window.addEventListener("keydown", onKey);
    window.addEventListener("pointerdown", onPointerDown);
    return () => {
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("pointerdown", onPointerDown);
    };
  }, [open]);

  // Lock page scroll while the mobile menu is open
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  // Reset mobile menu if the viewport grows to desktop
  useEffect(() => {
    const mq = window.matchMedia("(min-width: 1024px)");
    const onChange = () => mq.matches && setOpen(false);
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  // Home while already on the home page: glide to the very top
  const onHomeClick = (e: React.MouseEvent, href: string) => {
    if (href !== "/" || pathname !== "/") return;
    e.preventDefault();
    if (window.location.hash) history.pushState(null, "", "/");
    window.scrollTo({ top: 0, behavior: "smooth" });
    setOpen(false);
  };

  // Scroll-spy: which in-page section (from the nav's "/#id" links) we have scrolled past
  useEffect(() => {
    if (pathname !== "/") return;
    const ids = navItems.flatMap((item) =>
      item.href.startsWith("/#") ? [item.href.slice(2)] : []
    );
    const onScroll = () => {
      let current: string | null = null;
      for (const id of ids) {
        const el = document.getElementById(id);
        if (el && el.getBoundingClientRect().top <= window.innerHeight * 0.35) {
          current = id;
        }
      }
      setActiveSection(current);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [pathname]);

  const isActive = (href: string, children?: { href: string }[]) => {
    if (href.startsWith("/#")) {
      return pathname === "/" && activeSection === href.slice(2);
    }
    if (href === "/") return pathname === "/" && !activeSection;
    return pathname === href || !!children?.some((c) => pathname === c.href);
  };

  return (
    <header
      className={`sticky top-0 z-50 border-b border-border bg-background/90 backdrop-blur transition-shadow duration-200 ${
        scrolled ? "shadow-[0_8px_30px_rgba(0,0,0,0.08)]" : ""
      }`}
    >
      {/* Utility strip: collapses on scroll */}
      <div
        inert={scrolled}
        className={`hidden overflow-hidden bg-strip text-sm text-strip-foreground/80 motion-safe:transition-[height] motion-safe:duration-200 lg:block ${
          scrolled ? "h-0" : "h-[34px]"
        }`}
      >
        <div className="mx-auto flex h-[34px] max-w-7xl items-center justify-between px-6">
          <div className="flex items-center gap-6">
            <a
              href={`mailto:${siteConfig.email}`}
              className={`cursor-pointer transition-colors duration-200 hover:text-strip-foreground ${focusRing}`}
            >
              {siteConfig.email}
            </a>
            <a
              href={`tel:${siteConfig.phone}`}
              className={`cursor-pointer transition-colors duration-200 hover:text-strip-foreground ${focusRing}`}
            >
              {siteConfig.phone}
            </a>
          </div>
          <p className="flex items-center gap-2">
            <span
              aria-hidden="true"
              className="h-2 w-2 rounded-full bg-secondary motion-safe:animate-pulse"
            />
            {siteConfig.status}
          </p>
        </div>
      </div>

      {/* Main bar */}
      <div className="mx-auto flex h-16 max-w-7xl items-center gap-10 px-4 sm:px-6 lg:h-[72px]">
        <Link
          href="/"
          aria-label={`${siteConfig.name} home`}
          className={`flex shrink-0 items-center gap-2.5 rounded-lg ${focusRing}`}
        >
          <LeafMark className="h-9 w-9" />
          <span className="font-serif text-lg leading-none font-semibold text-foreground">
            Digital Wilderness
          </span>
        </Link>

        {/* Desktop nav */}
        <nav ref={navRef} aria-label="Primary" className="hidden lg:block">
          <ul className="flex items-center gap-8">
            {navItems.map((item) => {
              const active = isActive(item.href, item.children);
              const isOpen = openMenu === item.label;
              const hasChildren = !!item.children;

              return (
                <li
                  key={item.label}
                  className="relative"
                  onPointerEnter={(e) =>
                    hasChildren &&
                    e.pointerType === "mouse" &&
                    setOpenMenu(item.label)
                  }
                  onPointerLeave={(e) =>
                    hasChildren && e.pointerType === "mouse" && setOpenMenu(null)
                  }
                  onBlur={(e) => {
                    if (hasChildren && !e.currentTarget.contains(e.relatedTarget)) {
                      setOpenMenu(null);
                    }
                  }}
                >
                  <div className="flex items-center">
                    <Link
                      href={item.href}
                      onClick={(e) => onHomeClick(e, item.href)}
                      aria-current={active ? "page" : undefined}
                      className={`group relative py-2 text-base font-semibold transition-colors duration-200 hover:text-primary-strong ${
                        active ? "text-primary-strong" : "text-foreground"
                      } ${focusRing}`}
                    >
                      {item.label}
                      <span
                        aria-hidden="true"
                        className={`absolute inset-x-0 -bottom-0.5 h-0.5 origin-left rounded-full bg-primary-strong transition-transform duration-200 motion-reduce:transition-none ${
                          active
                            ? "scale-x-100"
                            : "scale-x-0 group-hover:scale-x-100"
                        }`}
                      />
                    </Link>

                    {hasChildren && (
                      <button
                        type="button"
                        aria-expanded={isOpen}
                        aria-haspopup="true"
                        aria-label={`${item.label} submenu`}
                        onClick={() => setOpenMenu(isOpen ? null : item.label)}
                        className={`ml-0.5 flex h-8 w-8 cursor-pointer items-center justify-center rounded-lg text-foreground transition-colors duration-200 hover:text-primary-strong ${focusRing}`}
                      >
                        <Chevron
                          className={`h-3 w-3 transition-transform duration-200 motion-reduce:transition-none ${
                            isOpen ? "rotate-180" : ""
                          }`}
                        />
                      </button>
                    )}
                  </div>

                  {hasChildren && (
                    <div
                      className={`absolute top-full left-0 z-10 pt-3 transition duration-200 motion-reduce:transition-none ${
                        isOpen
                          ? "visible translate-y-0 opacity-100"
                          : "invisible translate-y-1 opacity-0"
                      }`}
                    >
                      <ul className="min-w-56 rounded-2xl border border-border bg-background p-2 shadow-[0_16px_40px_rgba(0,0,0,0.12)]">
                        {item.children!.map((child) => (
                          <li key={child.href}>
                            <Link
                              href={child.href}
                              aria-current={
                                pathname === child.href ? "page" : undefined
                              }
                              className={`block cursor-pointer rounded-xl px-4 py-2.5 text-base transition-colors duration-200 hover:bg-border/40 hover:text-primary-strong ${
                                pathname === child.href
                                  ? "font-semibold text-primary-strong"
                                  : "text-foreground"
                              } ${focusRing}`}
                            >
                              {child.label}
                            </Link>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                </li>
              );
            })}
          </ul>
        </nav>

        <div className="ml-auto flex items-center gap-2">
        <ThemeToggle />

        {/* Desktop CTA */}
        <Button
          href={`mailto:${siteConfig.email}`}
          arrow
          className="ml-2 hidden lg:inline-flex"
        >
          Start a project
        </Button>

        {/* Mobile toggle */}
        <button
          ref={toggleRef}
          type="button"
          aria-expanded={open}
          aria-controls="mobile-menu"
          aria-label={open ? "Close menu" : "Open menu"}
          onClick={() => setOpen((v) => !v)}
          className={`flex h-11 w-11 cursor-pointer items-center justify-center rounded-xl text-foreground transition-colors duration-200 hover:bg-border/40 lg:hidden ${focusRing}`}
        >
          <svg
            aria-hidden="true"
            viewBox="0 0 24 24"
            className="h-6 w-6"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
          >
            {open ? (
              <path d="M6 6l12 12M18 6 6 18" />
            ) : (
              <path d="M4 7h16M4 12h16M4 17h16" />
            )}
          </svg>
        </button>
        </div>
      </div>

      {/* Mobile panel: overlays the page, animated height */}
      <div
        className={`absolute inset-x-0 top-full grid border-border bg-background shadow-lg transition-[grid-template-rows] duration-300 motion-reduce:transition-none lg:hidden ${
          open ? "grid-rows-[1fr] border-b" : "grid-rows-[0fr]"
        }`}
      >
        <div className="overflow-hidden">
          <nav
            id="mobile-menu"
            aria-label="Mobile"
            inert={!open}
            className="max-h-[calc(100dvh-4rem)] overflow-y-auto"
          >
            <ul className="mx-auto max-w-7xl px-6 py-3">
              {navItems.map((item) => (
                <li key={item.label}>
                  <Link
                    href={item.href}
                    onClick={(e) => {
                      setOpen(false);
                      onHomeClick(e, item.href);
                    }}
                    aria-current={isActive(item.href, item.children) ? "page" : undefined}
                    className={`flex min-h-11 cursor-pointer items-center text-base font-semibold ${
                      isActive(item.href, item.children)
                        ? "text-primary-strong"
                        : "text-foreground"
                    } ${focusRing}`}
                  >
                    {item.label}
                  </Link>
                  {item.children && (
                    <ul className="mb-1 ml-1 border-l-2 border-border pl-4">
                      {item.children.map((child) => (
                        <li key={child.href}>
                          <Link
                            href={child.href}
                            aria-current={
                              pathname === child.href ? "page" : undefined
                            }
                            className={`flex min-h-11 cursor-pointer items-center text-base hover:text-primary-strong ${
                              pathname === child.href
                                ? "font-semibold text-primary-strong"
                                : "text-muted-foreground"
                            } ${focusRing}`}
                          >
                            {child.label}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  )}
                </li>
              ))}
              <li className="pt-3 pb-2">
                <Button
                  href={`mailto:${siteConfig.email}`}
                  arrow
                  className="w-full"
                >
                  Start a project
                </Button>
              </li>
            </ul>
          </nav>
        </div>
      </div>
    </header>
  );
}