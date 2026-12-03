"use client";

import * as React from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, ArrowUpRight, Mail, MapPin, Phone } from "lucide-react";
import { SITE_INFO } from "@/lib/data";
import { cn } from "@/lib/utils";

const MENU_LINKS = [
  { href: "/", label: "Home", number: "01" },
  { href: "/about", label: "About Us", number: "02" },
  { href: "/services", label: "Our Services", number: "03" },
  { href: "/work", label: "Our Work", number: "04" },
  { href: "/our-machinery", label: "Our Machinery", number: "05" },
  { href: "/process", label: "How We Work", number: "06" },
  { href: "/reach", label: "Our Reach", number: "07" },
  { href: "/contact", label: "Contact Us", number: "08" },
] as const;

export function SiteHeader() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = React.useState(false);
  const [isHovered, setIsHovered] = React.useState(false);
  const [openForPath, setOpenForPath] = React.useState<string | null>(null);
  const triggerRef = React.useRef<HTMLButtonElement>(null);

  const isOpen = openForPath === pathname;

  const setMenuOpen = React.useCallback(
    (next: boolean | ((prev: boolean) => boolean)) => {
      setOpenForPath((prevPath) => {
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
    if (!isOpen) return;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpenForPath(null);
        triggerRef.current?.focus();
      }
    };
    window.addEventListener("keydown", onKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [isOpen]);

  return (
    <>
      <header
        className={cn(
          "sticky top-0 z-50 w-full transition-all duration-300",
          isOpen
            ? "bg-transparent border-b border-transparent"
            : scrolled
            ? "bg-[#FFFAF0]/95 backdrop-blur-md border-b border-[#E8E0D4]"
            : "bg-[#FFFAF0]/85 backdrop-blur-sm border-b border-transparent"
        )}
      >
        <div
          className={cn(
            "mx-auto flex max-w-[1380px] items-center justify-between px-6 sm:px-10 lg:px-14 transition-all duration-300",
            scrolled && !isOpen ? "h-16" : "h-20"
          )}
        >
          {/* Brand Wordmark Logo (Scales subtly on scroll) */}
          <Link
            href="/"
            onClick={() => setMenuOpen(false)}
            className={cn(
              "group flex items-center origin-left transition-transform duration-300 focus-visible:outline-2 focus-visible:outline-[#D97732]",
              scrolled && !isOpen ? "scale-95" : "scale-100"
            )}
          >
            <span
              className={cn(
                "inline-flex items-center rounded-sm transition-colors duration-300",
                isOpen ? "bg-[#FFFAF0] px-2.5 py-1.5" : "bg-transparent"
              )}
            >
              <Image
                src="/images/aditya-outdoors-logo.png"
                alt="Aditya Outdoors"
                width={1024}
                height={237}
                priority
                className="h-8 w-auto sm:h-9"
              />
            </span>
          </Link>

          {/* Single-Slot Menu Trigger: SVG Icon by default (changes on scroll); Hover shows ONLY Italic Text */}
          <motion.button
            ref={triggerRef}
            type="button"
            aria-label={isOpen ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={isOpen}
            aria-controls="scaling-hamburger-menu"
            onClick={() => setMenuOpen((prev) => !prev)}
            onMouseEnter={() => setIsHovered(true)}
            onMouseLeave={() => setIsHovered(false)}
            onFocus={() => setIsHovered(true)}
            onBlur={() => setIsHovered(false)}
            animate={{
              scale: scrolled && !isOpen ? 0.94 : 1,
            }}
            whileHover={{ scale: scrolled && !isOpen ? 0.98 : 1.04 }}
            whileTap={{ scale: 0.92 }}
            transition={{ type: "spring", stiffness: 360, damping: 26 }}
            className={cn(
              "inline-flex min-w-[78px] h-10 items-center justify-center rounded-sm border px-3.5 text-xs uppercase transition-colors duration-300 cursor-pointer focus-visible:outline-2 focus-visible:outline-[#D97732]",
              isOpen
                ? "border-[#FFFFFF]/25 bg-[#2C2B26] text-[#FFFFFF] hover:border-[#D97732]"
                : "border-[#E8E0D4] bg-[#FFFFFF] text-[#20201D] hover:border-[#D97732]"
            )}
          >
            <AnimatePresence mode="wait" initial={false}>
              {isHovered ? (
                <motion.span
                  key={isOpen ? "close-text" : "menu-text"}
                  initial={{ opacity: 0, y: 4 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -4 }}
                  transition={{ duration: 0.16, ease: "easeOut" }}
                  className="font-heading italic font-bold text-[15px] tracking-[0.1em]"
                >
                  {isOpen ? "Close" : "Menu"}
                </motion.span>
              ) : isOpen ? (
                <motion.svg
                  key="close-icon"
                  viewBox="0 0 24 24"
                  aria-hidden="true"
                  initial={{ opacity: 0, rotate: -45, scale: 0.8 }}
                  animate={{ opacity: 1, rotate: 0, scale: 1 }}
                  exit={{ opacity: 0, rotate: 45, scale: 0.8 }}
                  transition={{ duration: 0.18 }}
                  className="h-5 w-5"
                  fill="none"
                >
                  <path
                    d="M6 6L18 18"
                    stroke="#D97732"
                    strokeWidth="2.2"
                    strokeLinecap="round"
                  />
                  <path
                    d="M18 6L6 18"
                    stroke="#FFFFFF"
                    strokeWidth="2.2"
                    strokeLinecap="round"
                  />
                </motion.svg>
              ) : scrolled ? (
                <motion.svg
                  key="scrolled-icon"
                  viewBox="0 0 24 24"
                  aria-hidden="true"
                  initial={{ opacity: 0, scale: 0.82 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.82 }}
                  transition={{ duration: 0.18 }}
                  className="h-5 w-5"
                  fill="none"
                >
                  <path
                    d="M4 7H20"
                    stroke="#D97732"
                    strokeWidth="2.2"
                    strokeLinecap="round"
                  />
                  <path
                    d="M7 12H20"
                    stroke="#20201D"
                    strokeWidth="2.2"
                    strokeLinecap="round"
                  />
                  <path
                    d="M10 17H20"
                    stroke="#D97732"
                    strokeWidth="2.2"
                    strokeLinecap="round"
                  />
                </motion.svg>
              ) : (
                <motion.svg
                  key="bullet-list-icon"
                  viewBox="0 0 24 24"
                  aria-hidden="true"
                  initial={{ opacity: 0, scale: 0.82 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.82 }}
                  transition={{ duration: 0.18 }}
                  className="h-5 w-5"
                  fill="none"
                >
                  <circle cx="4.5" cy="6.5" r="1.5" fill="#D97732" />
                  <path
                    d="M9 6.5H20"
                    stroke="#20201D"
                    strokeWidth="2"
                    strokeLinecap="round"
                  />
                  <circle cx="4.5" cy="12" r="1.5" fill="#D97732" />
                  <path
                    d="M9 12H20"
                    stroke="#20201D"
                    strokeWidth="2"
                    strokeLinecap="round"
                  />
                  <circle cx="4.5" cy="17.5" r="1.5" fill="#D97732" />
                  <path
                    d="M9 17.5H20"
                    stroke="#20201D"
                    strokeWidth="2"
                    strokeLinecap="round"
                  />
                </motion.svg>
              )}
            </AnimatePresence>
          </motion.button>
        </div>
      </header>

      {/* Scaling Fullscreen Architectural Navigation Overlay */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            id="scaling-hamburger-menu"
            role="dialog"
            aria-modal="true"
            aria-label="Site navigation"
            initial={{
              opacity: 0,
              scale: 0.9,
              clipPath: "circle(0% at calc(100% - 52px) 40px)",
            }}
            animate={{
              opacity: 1,
              scale: 1,
              clipPath: "circle(160% at calc(100% - 52px) 40px)",
            }}
            exit={{
              opacity: 0,
              scale: 0.94,
              clipPath: "circle(0% at calc(100% - 52px) 40px)",
            }}
            transition={{ duration: 0.52, ease: [0.22, 1, 0.36, 1] }}
            style={{ transformOrigin: "top right" }}
            className="fixed inset-0 z-40 overflow-y-auto bg-[#24231F] text-[#FFFFFF] pt-28 pb-12"
          >
            <div className="mx-auto max-w-[1380px] px-6 sm:px-10 lg:px-14 min-h-full flex flex-col justify-between gap-12">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
                {/* Primary Scaling Links */}
                <nav
                  aria-label="Primary Navigation"
                  className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-2 gap-x-10 gap-y-2"
                >
                  {MENU_LINKS.map((link, idx) => {
                    const isActive =
                      link.href === "/"
                        ? pathname === "/"
                        : pathname.startsWith(link.href);

                    return (
                      <motion.div
                        key={link.href}
                        initial={{ opacity: 0, scale: 0.94, y: 18 }}
                        animate={{ opacity: 1, scale: 1, y: 0 }}
                        exit={{ opacity: 0, scale: 0.96, y: 8 }}
                        transition={{
                          duration: 0.4,
                          delay: 0.08 + idx * 0.035,
                          ease: [0.22, 1, 0.36, 1],
                        }}
                      >
                        <Link
                          href={link.href}
                          onClick={() => {
                            document.body.style.overflow = "";
                            window.scrollTo({ top: 0, left: 0, behavior: "auto" });
                            setMenuOpen(false);
                          }}
                          className={cn(
                            "group flex items-center justify-between border-b border-[#FFFFFF]/12 py-4 sm:py-5 transition-all duration-300",
                            isActive
                              ? "border-[#D97732] text-[#D97732]"
                              : "text-[#FFFFFF] hover:border-[#D97732] hover:text-[#D97732]"
                          )}
                        >
                          <div className="flex items-baseline gap-4 origin-left transition-transform duration-300 group-hover:scale-[1.03] group-hover:translate-x-1">
                            <span className="text-xs font-bold tracking-[0.18em] text-[#D97732]">
                              {link.number}
                            </span>
                            <span className="font-heading italic text-2xl sm:text-3xl font-semibold tracking-tight">
                              {link.label}
                            </span>
                          </div>
                          <ArrowUpRight className="h-5 w-5 text-[#FFFFFF]/40 transition-all duration-300 group-hover:text-[#D97732] group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                        </Link>
                      </motion.div>
                    );
                  })}
                </nav>

                {/* Direct Contact & Studio Details */}
                <motion.div
                  initial={{ opacity: 0, scale: 0.96, y: 18 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  transition={{
                    duration: 0.45,
                    delay: 0.2,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className="lg:col-span-4 border border-[#FFFFFF]/12 bg-[#2C2B26] p-7 sm:p-8 space-y-6"
                >
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#D97732] mb-2">
                      Get In Touch
                    </p>
                    <p className="text-base font-medium text-[#FFFFFF] leading-relaxed">
                      Outdoor media, print, fabrication and brand experiences —
                      brought together under one roof.
                    </p>
                  </div>

                  <div className="space-y-3 border-t border-[#FFFFFF]/12 pt-5 text-sm text-[#FFFFFF]/80">
                    <a
                      href={`mailto:${SITE_INFO.email}`}
                      className="flex items-center gap-3 hover:text-[#D97732] transition-colors"
                    >
                      <Mail className="h-4 w-4 text-[#D97732] shrink-0" />
                      <span>{SITE_INFO.email}</span>
                    </a>
                    <div className="flex items-start gap-3">
                      <Phone className="h-4 w-4 text-[#D97732] shrink-0 mt-0.5" />
                      <div className="flex flex-col gap-1">
                        <a
                          href={`tel:${SITE_INFO.phone.replace(/\s+/g, "")}`}
                          className="hover:text-[#D97732] transition-colors"
                        >
                          {SITE_INFO.phone}
                        </a>
                        <a
                          href={`tel:${SITE_INFO.secondaryPhone.replace(/\s+/g, "")}`}
                          className="hover:text-[#D97732] transition-colors"
                        >
                          {SITE_INFO.secondaryPhone}
                        </a>
                      </div>
                    </div>
                    <div className="flex items-start gap-3">
                      <MapPin className="h-4 w-4 text-[#D97732] shrink-0 mt-0.5" />
                      <span className="text-xs text-[#FFFFFF]/70 leading-relaxed">
                        {SITE_INFO.hqAddress}
                      </span>
                    </div>
                  </div>

                  <Link
                    href="/contact"
                    onClick={() => setMenuOpen(false)}
                    className="group inline-flex w-full items-center justify-between rounded-sm bg-[#D97732] px-5 py-3.5 text-xs font-semibold uppercase tracking-[0.14em] text-[#FFFFFF] transition-colors duration-300 hover:bg-[#A64B27]"
                  >
                    <span>Start a Conversation</span>
                    <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
                  </Link>
                </motion.div>
              </div>

              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-t border-[#FFFFFF]/12 pt-6 text-xs text-[#FFFFFF]/50">
                <span>© 2026 Aditya Outdoors. All rights reserved.</span>
                <span>Karnataka · Tamil Nadu · Kerala · Andhra Pradesh · Telangana · Pan-India</span>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
