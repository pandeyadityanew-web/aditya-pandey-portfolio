"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { siteConfig } from "@/content/site";
import { cn } from "@/lib/utils/cn";
import { MumbaiClock } from "@/components/ui/MumbaiClock";
import { SignalDot } from "@/components/ui/SignalDot";

export function Navbar() {
  const [hidden, setHidden] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [focusInside, setFocusInside] = useState(false);
  const lastScrollY = useRef(0);
  const headerRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const onScroll = () => {
      const currentY = window.scrollY;
      setScrolled(currentY > 24);

      if (currentY < 80) {
        setHidden(false);
      } else if (currentY > lastScrollY.current + 6) {
        setHidden(true);
      } else if (currentY < lastScrollY.current - 6) {
        setHidden(false);
      }

      lastScrollY.current = currentY;
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape" && mobileOpen) {
        setMobileOpen(false);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [mobileOpen]);

  const shouldHide = hidden && !mobileOpen && !focusInside;

  return (
    <header
      ref={headerRef}
      onFocusCapture={() => setFocusInside(true)}
      onBlurCapture={(event) => {
        if (
          headerRef.current &&
          !headerRef.current.contains(event.relatedTarget as Node | null)
        ) {
          setFocusInside(false);
        }
      }}
      className={cn(
        "fixed inset-x-0 top-0 z-50 transition-transform duration-300 ease-out",
        shouldHide ? "-translate-y-full" : "translate-y-0",
        scrolled || mobileOpen
          ? "border-b border-ink/15 bg-paper/95 backdrop-blur-md"
          : "border-b border-ink/10 bg-paper/85 backdrop-blur-sm"
      )}
    >
      <div className="mx-auto flex h-[var(--nav-height)] max-w-[var(--container-max)] items-center justify-between px-5 sm:px-8 lg:px-12">
        {/* Brand Mark */}
        <a
          href="#top"
          className="group inline-flex min-h-[44px] items-center gap-2.5 text-ink transition-colors hover:text-signal"
        >
          <SignalDot live size="sm" />
          <span className="font-mono text-xs font-semibold tracking-[0.16em] uppercase">
            {siteConfig.shortMark}
          </span>
        </a>

        {/* Desktop Numbered Navigation */}
        <nav
          aria-label="Primary navigation"
          className="hidden items-center gap-6 lg:flex"
        >
          {siteConfig.navItems.map((item, idx) => (
            <a
              key={item.sectionId}
              href={item.href}
              className="group inline-flex min-h-[44px] items-center gap-1.5 text-sm font-medium tracking-[-0.01em] text-ink/75 transition-colors hover:text-ink"
            >
              <span className="font-mono text-[10px] text-muted transition-colors group-hover:text-signal">
                0{idx + 1}
              </span>
              <span className="relative">
                {item.label}
                <span
                  aria-hidden="true"
                  className="absolute inset-x-0 -bottom-0.5 h-[1.5px] origin-left scale-x-0 bg-signal transition-transform duration-200 group-hover:scale-x-100"
                />
              </span>
            </a>
          ))}
        </nav>

        {/* Right Telemetry + Editorial CTA */}
        <div className="hidden items-center gap-5 lg:flex">
          <div className="border-l border-ink/15 pl-5">
            <MumbaiClock />
          </div>
          <a
            href="#contact"
            className="inline-flex min-h-[38px] items-center gap-1.5 border border-ink bg-pale-yellow px-4 py-1.5 font-mono text-xs font-medium tracking-[0.06em] text-ink editorial-shadow transition-transform hover:-translate-x-0.5 hover:-translate-y-0.5 hover:bg-signal hover:text-paper"
          >
            <span>Say hello</span>
            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
          </a>
        </div>

        {/* Mobile Compact Bar */}
        <div className="flex items-center gap-3 lg:hidden">
          <MumbaiClock className="hidden sm:inline-flex" />
          <button
            type="button"
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav-drawer"
            aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
            onClick={() => setMobileOpen((prev) => !prev)}
            className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center border border-ink bg-paper-warm text-ink transition-colors hover:border-signal hover:text-signal"
          >
            {mobileOpen ? (
              <X className="h-5 w-5" aria-hidden="true" />
            ) : (
              <Menu className="h-5 w-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <div
          id="mobile-nav-drawer"
          className="border-t border-ink/15 bg-paper px-5 pb-6 pt-4 lg:hidden"
        >
          <div className="mb-4 flex items-center justify-between border-b border-ink/10 pb-3 sm:hidden">
            <span className="font-mono text-[11px] tracking-[0.14em] uppercase text-muted">
              Local Node
            </span>
            <MumbaiClock />
          </div>
          <nav aria-label="Mobile navigation" className="flex flex-col gap-1">
            {siteConfig.navItems.map((item, idx) => (
              <a
                key={item.sectionId}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className="flex min-h-[44px] items-center justify-between border-b border-ink/10 py-2.5 text-base font-medium text-ink transition-colors hover:text-signal"
              >
                <span>{item.label}</span>
                <span className="font-mono text-[11px] text-muted">
                  0{idx + 1}
                </span>
              </a>
            ))}
          </nav>
          <div className="mt-5 flex items-center justify-between">
            <span className="inline-flex items-center gap-2 font-mono text-[11px] tracking-[0.12em] uppercase text-muted">
              <SignalDot live size="xs" />
              Mumbai, India
            </span>
            <a
              href="#contact"
              onClick={() => setMobileOpen(false)}
              className="inline-flex min-h-[44px] items-center gap-1.5 border border-ink bg-signal px-4 py-2 font-mono text-xs font-medium tracking-[0.06em] text-paper"
            >
              <span>Say hello</span>
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
