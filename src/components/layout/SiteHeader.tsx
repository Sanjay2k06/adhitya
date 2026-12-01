"use client";

import * as React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { NAV_LINKS, SITE_INFO } from "@/lib/data";
import { cn } from "@/lib/utils";

export function SiteHeader() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = React.useState(false);
  const [mobileOpenPath, setMobileOpenPath] = React.useState<string | null>(null);

  const mobileOpen = mobileOpenPath === pathname;

  const setMobileOpen = React.useCallback(
    (next: boolean | ((prev: boolean) => boolean)) => {
      setMobileOpenPath((prevPath) => {
        const prev = prevPath === pathname;
        const resolved = typeof next === "function" ? next(prev) : next;
        return resolved ? pathname : null;
      });
    },
    [pathname]
  );

  React.useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 24);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  React.useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setMobileOpenPath(null);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  return (
    <header
      className={cn(
        "sticky top-0 z-40 w-full transition-all duration-300",
        scrolled
          ? "bg-[#FFFAF0]/95 backdrop-blur-md border-b border-[#E8E0D4]"
          : "bg-[#FFFAF0]/85 backdrop-blur-sm border-b border-transparent"
      )}
    >
      <div className="mx-auto flex h-20 max-w-[1380px] items-center justify-between px-6 sm:px-10 lg:px-14">
        {/* Brand Wordmark */}
        <Link
          href="/"
          className="group flex items-center gap-3 focus-visible:outline-2 focus-visible:outline-[#D97732]"
        >
          <span className="flex h-9 w-9 items-center justify-center bg-[#20201D] text-xs font-bold tracking-widest text-[#FFFAF0] transition-colors duration-300 group-hover:bg-[#D97732]">
            AO
          </span>
          <div className="leading-tight">
            <span className="block font-heading text-base font-bold tracking-tight text-[#20201D]">
              ADITYA OUTDOORS
            </span>
            <span className="block text-[10px] font-medium uppercase tracking-[0.18em] text-[#69665F]">
              Creative Production
            </span>
          </div>
        </Link>

        {/* Desktop Navigation */}
        <nav
          aria-label="Primary Navigation"
          className="hidden lg:flex items-center gap-7"
        >
          {NAV_LINKS.map((link) => {
            const isActive =
              link.href === "/"
                ? pathname === "/"
                : pathname.startsWith(link.href);

            return (
              <Link
                key={link.href}
                href={link.href}
                className={cn(
                  "relative py-2 text-[13px] font-medium tracking-wide transition-colors duration-200",
                  isActive
                    ? "text-[#20201D]"
                    : "text-[#69665F] hover:text-[#20201D]"
                )}
              >
                <span>{link.label}</span>
                {isActive && (
                  <motion.span
                    layoutId="active-nav-underline"
                    className="absolute bottom-0 left-0 right-0 h-[2px] bg-[#D97732]"
                    transition={{ type: "spring", stiffness: 380, damping: 32 }}
                  />
                )}
              </Link>
            );
          })}
        </nav>

        {/* Desktop CTA + Mobile Toggle */}
        <div className="flex items-center gap-3">
          <Link
            href="/contact"
            className="hidden lg:inline-flex group items-center gap-2 rounded-sm bg-[#D97732] px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.12em] text-[#FFFFFF] transition-colors duration-300 hover:bg-[#A64B27]"
          >
            <span>Start a Brief</span>
            <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </Link>

          <button
            type="button"
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            aria-expanded={mobileOpen}
            onClick={() => setMobileOpen((prev) => !prev)}
            className="inline-flex lg:hidden h-10 w-10 items-center justify-center rounded-sm border border-[#E8E0D4] bg-[#FFFFFF] text-[#20201D] transition-colors hover:border-[#D97732] cursor-pointer"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Animated Mobile Navigation Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            className="lg:hidden overflow-hidden border-t border-[#E8E0D4] bg-[#FFFAF0]"
          >
            <nav
              aria-label="Mobile Navigation"
              className="mx-auto max-w-[1380px] px-6 py-6 flex flex-col gap-1"
            >
              {NAV_LINKS.map((link, idx) => {
                const isActive =
                  link.href === "/"
                    ? pathname === "/"
                    : pathname.startsWith(link.href);

                return (
                  <motion.div
                    key={link.href}
                    initial={{ opacity: 0, x: -12 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: idx * 0.04, duration: 0.25 }}
                  >
                    <Link
                      href={link.href}
                      className={cn(
                        "flex items-center justify-between py-3.5 border-b border-[#E8E0D4]/70 text-base font-medium transition-colors",
                        isActive ? "text-[#D97732]" : "text-[#20201D]"
                      )}
                    >
                      <span>{link.label}</span>
                      <ArrowUpRight className="h-4 w-4 text-[#69665F]" />
                    </Link>
                  </motion.div>
                );
              })}

              <div className="pt-5 flex flex-col gap-3">
                <Link
                  href="/contact"
                  className="inline-flex items-center justify-center gap-2 rounded-sm bg-[#D97732] px-5 py-3 text-xs font-semibold uppercase tracking-[0.14em] text-[#FFFFFF]"
                >
                  <span>Start a Project Brief</span>
                  <ArrowUpRight className="h-4 w-4" />
                </Link>
                <p className="text-xs text-[#69665F] text-center">
                  {SITE_INFO.phone} • {SITE_INFO.email}
                </p>
              </div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
