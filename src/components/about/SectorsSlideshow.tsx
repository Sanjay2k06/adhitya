"use client";

import * as React from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { CtaLink } from "@/components/common/CtaButton";
import { CLIENT_SECTORS } from "@/lib/data";
import { cn } from "@/lib/utils";

const SECTOR_SLIDES = [
  {
    sector: CLIENT_SECTORS[0],
    image: "/images/projects/renault/renault-branding-17.jpeg",
    imageAlt: "Automotive & EV Mobility outdoor and showroom installations for Renault",
  },
  {
    sector: CLIENT_SECTORS[1],
    image: "/images/projects/vehicle-branding/renault-bus-4.jpeg",
    imageAlt: "Transit & Fleet Mobility full-body branded vehicle wraps",
  },
  {
    sector: CLIENT_SECTORS[2],
    image: "/images/projects/3d-signages/tasva.png",
    imageAlt: "Luxury Retail & Flagship Fashion architectural storefront branding for Tasva",
  },
  {
    sector: CLIENT_SECTORS[3],
    image: "/images/projects/real-estate/whatsapp-image-2026-07-07-at-1-44-11-pm-1.jpeg",
    imageAlt: "Real Estate & Civic Districts large-format perimeter site branding",
  },
  {
    sector: CLIENT_SECTORS[4],
    image: "/images/projects/dnd/dnd.png",
    imageAlt: "Technology & Commercial District architectural facade wrap for DivyaSree DND",
  },
  {
    sector: CLIENT_SECTORS[5],
    image: "/images/projects/medplus-installation-pictures/04-project-completed.jpg",
    imageAlt: "Healthcare & Pharmacy Pan-India multi-branch signage rollout for MedPlus",
  },
  {
    sector: CLIENT_SECTORS[6],
    image: "/images/projects/corporate-events/corporate-events-12.jpeg",
    imageAlt: "Corporate & Cultural Venues thematic event corridor staging",
  },
  {
    sector: CLIENT_SECTORS[7],
    image: "/images/projects/car-mela/car-mela-1.jpeg",
    imageAlt: "Banking, Financial & MSME Carnival experiential trade pavilion",
  },
];

function SlideArrowSvg({ direction }: { direction: "left" | "right" }) {
  return (
    <svg
      viewBox="0 0 24 24"
      aria-hidden="true"
      className="h-4 w-4"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      {direction === "left" ? (
        <>
          <path d="M19 12H5" />
          <path d="M12 19l-7-7 7-7" />
        </>
      ) : (
        <>
          <path d="M5 12h14" />
          <path d="M12 5l7 7-7 7" />
        </>
      )}
    </svg>
  );
}

export function SectorsSlideshow() {
  const [activeIdx, setActiveIdx] = React.useState(0);

  // Immediately starts and slides continuously across all 8 verticals every 2.8 seconds
  React.useEffect(() => {
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReduced) return;

    const timer = window.setInterval(() => {
      setActiveIdx((prev) => (prev + 1) % SECTOR_SLIDES.length);
    }, 2800);

    return () => window.clearInterval(timer);
  }, []);

  const stepSlide = (delta: number) => {
    setActiveIdx(
      (prev) => (prev + delta + SECTOR_SLIDES.length) % SECTOR_SLIDES.length
    );
  };

  return (
    <section className="bg-[#FFFAF0] py-20 lg:py-24">
      <div className="mx-auto max-w-[1380px] px-6 sm:px-10 lg:px-14">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left Narrative & CTA Only */}
          <div className="lg:col-span-5 space-y-6">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#D97732]">
              Sectors We Partner With
            </p>
            <h2 className="editorial-h2 text-[#20201D]">
              Trusted by Enterprise Leaders Across Eight Verticals.
            </h2>
            <p className="text-base text-[#69665F] leading-relaxed">
              Whether launching a flagship mobility concept or standardizing
              wayfinding across a 30-acre corporate campus, our teams integrate
              seamlessly with brand, procurement, and architectural consultants.
            </p>
            <div className="pt-2">
              <CtaLink href="/contact">Discuss an Upcoming Brief</CtaLink>
            </div>
          </div>

          {/* Right Continuous Horizontal Auto-Sliding Image Track with Arrow SVG Controls */}
          <div className="lg:col-span-7">
            <div className="border border-[#E8E0D4] bg-[#FFFFFF] shadow-lg overflow-hidden">
              <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#24231F]">
                <motion.div
                  animate={{ x: `-${activeIdx * 100}%` }}
                  transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
                  className="flex h-full w-full"
                >
                  {SECTOR_SLIDES.map((slide) => (
                    <div
                      key={slide.sector}
                      className="relative h-full w-full shrink-0"
                    >
                      <Image
                        src={slide.image}
                        alt={slide.imageAlt}
                        fill
                        sizes="(max-width: 1024px) 100vw, 58vw"
                        priority
                        className="object-cover"
                      />
                    </div>
                  ))}
                </motion.div>
              </div>

              {/* Arrow SVG Icons + Progress Bars */}
              <div className="flex items-center justify-between gap-4 bg-[#FFFFFF] px-5 py-3.5 border-t border-[#E8E0D4]">
                <div className="flex items-center gap-2 shrink-0">
                  <button
                    type="button"
                    onClick={() => stepSlide(-1)}
                    aria-label="Previous slide"
                    className="inline-flex h-9 w-9 items-center justify-center rounded-sm border border-[#E8E0D4] bg-[#FFFAF0] text-[#20201D] transition-colors hover:border-[#D97732] hover:text-[#D97732] cursor-pointer"
                  >
                    <SlideArrowSvg direction="left" />
                  </button>
                  <button
                    type="button"
                    onClick={() => stepSlide(1)}
                    aria-label="Next slide"
                    className="inline-flex h-9 w-9 items-center justify-center rounded-sm border border-[#E8E0D4] bg-[#FFFAF0] text-[#20201D] transition-colors hover:border-[#D97732] hover:text-[#D97732] cursor-pointer"
                  >
                    <SlideArrowSvg direction="right" />
                  </button>
                </div>

                <div className="flex flex-1 items-center gap-2">
                  {SECTOR_SLIDES.map((item, idx) => (
                    <button
                      key={item.sector}
                      type="button"
                      aria-label={`Slide ${idx + 1}`}
                      onClick={() => setActiveIdx(idx)}
                      className={cn(
                        "h-1.5 rounded-full transition-all duration-300 cursor-pointer",
                        idx === activeIdx
                          ? "flex-1 bg-[#D97732]"
                          : "w-3 sm:w-4 bg-[#E8E0D4] hover:bg-[#D97732]/50"
                      )}
                    />
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
