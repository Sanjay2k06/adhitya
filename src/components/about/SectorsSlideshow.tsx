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
    image: "/images/hero-home.jpg",
    imageAlt: "Automotive & EV Mobility outdoor and showroom installations",
  },
  {
    sector: CLIENT_SECTORS[1],
    image: "/images/work-transit.jpg",
    imageAlt: "Aviation & Transit Hubs suspended branding canopy",
  },
  {
    sector: CLIENT_SECTORS[2],
    image: "/images/work-retail.jpg",
    imageAlt: "Luxury Retail & Horology stone and glass brand displays",
  },
  {
    sector: CLIENT_SECTORS[3],
    image: "/images/service-ooh.jpg",
    imageAlt: "Real Estate & Civic Districts large-format site branding",
  },
  {
    sector: CLIENT_SECTORS[4],
    image: "/images/service-signage.jpg",
    imageAlt: "Technology & Enterprise campus wayfinding monolith",
  },
  {
    sector: CLIENT_SECTORS[5],
    image: "/images/infra-print-rigging.jpg",
    imageAlt: "Consumer Electronics multi-city retail displays",
  },
  {
    sector: CLIENT_SECTORS[6],
    image: "/images/service-experiential.jpg",
    imageAlt: "Hospitality & Cultural Venues atrium pavilion",
  },
  {
    sector: CLIENT_SECTORS[7],
    image: "/images/work-pavilion.jpg",
    imageAlt: "Financial Institutions trade summit pavilion & branch network",
  },
];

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

          {/* Right Continuous Horizontal Auto-Sliding Image Track */}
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

              {/* Clean Progress Indicators */}
              <div className="flex items-center gap-2 bg-[#FFFFFF] px-6 py-4 border-t border-[#E8E0D4]">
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
                        : "w-4 bg-[#E8E0D4] hover:bg-[#D97732]/50"
                    )}
                  />
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
