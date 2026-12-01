"use client";

import Link from "next/link";
import { ArrowUp } from "lucide-react";
import { SITE_INFO } from "@/lib/data";

const FOOTER_NAV_LINKS = [
  { label: "Home", href: "/" },
  { label: "About Us", href: "/about" },
  { label: "Our Services", href: "/services" },
  { label: "Our Work", href: "/work" },
  { label: "How We Work", href: "/process" },
  { label: "Our Machinery", href: "/our-machinery" },
  { label: "Our Reach", href: "/reach" },
  { label: "Contact Us", href: "/contact" },
  { label: "Privacy Policy", href: "/privacy-policy" },
  { label: "Terms & Conditions", href: "/terms" },
] as const;

export function SiteFooter() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="relative overflow-hidden bg-[#24231F] text-[#FFFAF0]">
      {/* Giant Watermark Wordmark pushed subtly down near bottom */}
      <div
        aria-hidden="true"
        className="pointer-events-none select-none absolute inset-x-0 -bottom-3 sm:-bottom-5 flex justify-center overflow-hidden"
      >
        <span className="font-heading text-[clamp(3.25rem,12vw,11rem)] font-extrabold uppercase tracking-tighter leading-[0.86] text-[#FFFAF0]/[0.045] whitespace-nowrap">
          ADITYA OUTDOORS
        </span>
      </div>

      <div className="relative z-10 mx-auto max-w-[1380px] px-6 sm:px-10 lg:px-14 pt-20 pb-10 sm:pt-24 sm:pb-12">
        {/* Centered Ready to begin? Hero Block */}
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="font-heading text-4xl sm:text-5xl lg:text-[3.75rem] font-bold tracking-tight text-[#FFFAF0] leading-[1.05]">
            Ready to begin?
          </h2>

          {/* Primary Borderless Pill CTAs */}
          <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
            <Link
              href="/contact"
              className="inline-flex items-center justify-center rounded-full bg-[#D97732] px-7 py-3 text-sm font-semibold text-[#FFFFFF] transition-colors duration-300 hover:bg-[#A64B27] focus-visible:outline-2 focus-visible:outline-[#D97732]"
            >
              Start a Conversation
            </Link>
            <Link
              href="/work"
              className="inline-flex items-center justify-center rounded-full bg-[#2C2B26] px-7 py-3 text-sm font-semibold text-[#FFFAF0] transition-colors duration-300 hover:bg-[#383630] hover:text-[#D97732] focus-visible:outline-2 focus-visible:outline-[#D97732]"
            >
              Explore Our Work
            </Link>
          </div>
        </div>

        {/* Full-Width Split Navigation Row (Zero borders, spans entire container width) */}
        <nav
          aria-label="Footer navigation"
          className="mt-14 w-full flex flex-wrap items-center justify-between gap-x-6 gap-y-3"
        >
          {FOOTER_NAV_LINKS.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="text-xs sm:text-sm font-medium text-[#FFFAF0]/75 transition-colors duration-300 hover:text-[#D97732]"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        {/* Bottom Legal, Email & Back-to-Top Bar (Zero borders) */}
        <div className="mt-14 flex flex-col sm:flex-row items-center justify-between gap-4 pt-4">
          <p className="text-[11px] font-medium uppercase tracking-[0.14em] text-[#FFFAF0]/55 text-center sm:text-left">
            &copy; 2026 Aditya Outdoors. All rights reserved.
          </p>

          <a
            href={`mailto:${SITE_INFO.email}`}
            className="text-xs font-medium text-[#FFFAF0]/80 transition-colors duration-300 hover:text-[#D97732]"
          >
            {SITE_INFO.email}
          </a>

          <button
            type="button"
            onClick={scrollToTop}
            aria-label="Scroll back to top"
            className="inline-flex h-9 w-9 items-center justify-center text-[#FFFAF0]/80 transition-colors duration-300 hover:text-[#D97732] cursor-pointer"
          >
            <ArrowUp className="h-4 w-4" />
          </button>
        </div>
      </div>
    </footer>
  );
}
