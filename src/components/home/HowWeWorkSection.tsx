"use client";

import * as React from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, useScroll, useTransform } from "framer-motion";
import { HOW_WE_WORK_STEPS } from "@/lib/homepage-data";
import { GsapTextReveal } from "@/components/motion/GsapReveals";
import { CtaLink } from "@/components/common/CtaButton";

interface FloatingWorkTile {
  src: string;
  alt: string;
  scrollStart: number;
  scrollEnd: number;
  floatDuration: number;
  offsetClass: string;
}

const FLOATING_TILES: FloatingWorkTile[] = [
  {
    src: "/images/projects/medplus-installation-pictures/01-before-site-condition.jpg",
    alt: "Discovery — On-site signage survey and structural assessment",
    scrollStart: 42,
    scrollEnd: -58,
    floatDuration: 4.8,
    offsetClass: "lg:mt-0",
  },
  {
    src: "/images/projects/real-estate/whatsapp-image-2026-07-07-at-1-50-27-pm.jpeg",
    alt: "Outdoor Branding & Large-Format Fabrication — Strategy & Rollout Planning",
    scrollStart: -28,
    scrollEnd: 64,
    floatDuration: 5.6,
    offsetClass: "lg:mt-14",
  },
  {
    src: "/images/projects/dnd/whatsapp-image-2026-07-07-at-1-30-50-pm.jpeg",
    alt: "Outdoor Branding & Large-Format Fabrication — Creative Spatial Design",
    scrollStart: 64,
    scrollEnd: -72,
    floatDuration: 5.1,
    offsetClass: "lg:mt-4",
  },
  {
    src: "/images/projects/renault/renault-branding-3.jpeg",
    alt: "Renault Duster — Corporate Office Launch: In-house Production",
    scrollStart: 36,
    scrollEnd: -52,
    floatDuration: 5.9,
    offsetClass: "lg:mt-2",
  },
  {
    src: "/images/projects/glow-sign-boards/orientbell-2.jpeg",
    alt: "Signage Solutions — Illuminated Storefront Installation",
    scrollStart: -24,
    scrollEnd: 58,
    floatDuration: 4.6,
    offsetClass: "lg:mt-16",
  },
  {
    src: "/images/projects/3d-signages/berkowits-2.jpeg",
    alt: "Signage Solutions — Quality & Final Illuminated Handover",
    scrollStart: 56,
    scrollEnd: -68,
    floatDuration: 5.4,
    offsetClass: "lg:mt-6",
  },
];

function ParallaxFloatingCard({
  tile,
  stepNumber,
  stepTitle,
}: {
  tile: FloatingWorkTile;
  stepNumber: string;
  stepTitle: string;
}) {
  const cardRef = React.useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: cardRef,
    offset: ["start end", "end start"],
  });

  const yParallax = useTransform(
    scrollYProgress,
    [0, 1],
    [tile.scrollStart, tile.scrollEnd]
  );

  return (
    <div ref={cardRef} className={tile.offsetClass}>
      <motion.div
        style={{ y: yParallax }}
        className="will-change-transform"
      >
        <motion.div
          animate={{ y: [0, -8, 0] }}
          transition={{
            repeat: Infinity,
            duration: tile.floatDuration,
            ease: "easeInOut",
          }}
        >
          <Link
            href="/process"
            aria-label={`${stepNumber} ${stepTitle}`}
            className="group relative block aspect-[4/3] w-full overflow-hidden border border-[#E8E0D4] bg-[#24231F] shadow-xl transition-colors duration-300 hover:border-[#D97732]"
          >
            <Image
              src={tile.src}
              alt={tile.alt}
              fill
              sizes="(max-width: 640px) 100vw, (max-width: 1024px) 48vw, 31vw"
              className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
            />
            <div className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#20201D]/90 via-[#20201D]/45 to-transparent p-4 sm:p-5">
              <span className="block text-[11px] font-bold uppercase tracking-[0.18em] text-[#D97732]">
                {stepNumber}
              </span>
              <span className="block font-heading text-base sm:text-lg font-semibold text-[#FFFAF0] mt-0.5">
                {stepTitle}
              </span>
            </div>
          </Link>
        </motion.div>
      </motion.div>
    </div>
  );
}

export function HowWeWorkSection() {
  return (
    <section className="bg-[#FFFAF0] py-20 sm:py-24 lg:py-32 border-b border-[#E8E0D4] overflow-hidden">
      <div className="mx-auto w-full max-w-[1380px] px-5 sm:px-10 lg:px-14">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-14 sm:mb-16 lg:mb-20">
          <div>
            <p className="text-xl sm:text-2xl lg:text-3xl font-bold uppercase tracking-[0.16em] text-[#D97732] mb-2">
              HOW WE WORK
            </p>
            <GsapTextReveal
              as="h2"
              mode="lines"
              text="Ideas to impact. In six thoughtful steps."
              lines={["Ideas to impact.", "In six thoughtful steps."]}
              className="editorial-h2 text-[#20201D]"
            />
          </div>

          <CtaLink href="/process" variant="outline">
            Explore Our Process
          </CtaLink>
        </div>

        {/* Multi-Speed Parallax Floating Visual Grid across Mobile, Tablet & Desktop */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-7 sm:gap-9 lg:gap-11 pb-8">
          {HOW_WE_WORK_STEPS.map((step, idx) => {
            const tile = FLOATING_TILES[idx] ?? FLOATING_TILES[0];
            return (
              <ParallaxFloatingCard
                key={step.number}
                tile={tile}
                stepNumber={step.number}
                stepTitle={step.title}
              />
            );
          })}
        </div>
      </div>
    </section>
  );
}
