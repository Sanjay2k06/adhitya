"use client";

import * as React from "react";
import Link from "next/link";
import Image from "next/image";
import {
  motion,
  useMotionTemplate,
  useScroll,
  useTransform,
} from "framer-motion";
import { HOME_CAPABILITIES } from "@/lib/homepage-data";

const PARALLAX_CARDS = [
  {
    src: HOME_CAPABILITIES[0].image,
    alt: HOME_CAPABILITIES[0].imageAlt,
    href: HOME_CAPABILITIES[0].href,
    start: -140,
    end: 180,
    layoutClass: "w-[62%] sm:w-[44%] ml-[2%]",
  },
  {
    src: HOME_CAPABILITIES[1].image,
    alt: HOME_CAPABILITIES[1].imageAlt,
    href: HOME_CAPABILITIES[1].href,
    start: 140,
    end: -200,
    layoutClass: "w-[66%] sm:w-[48%] mx-auto",
  },
  {
    src: HOME_CAPABILITIES[2].image,
    alt: HOME_CAPABILITIES[2].imageAlt,
    href: HOME_CAPABILITIES[2].href,
    start: -110,
    end: 150,
    layoutClass: "w-[60%] sm:w-[42%] ml-auto mr-[4%]",
  },
  {
    src: HOME_CAPABILITIES[3].image,
    alt: HOME_CAPABILITIES[3].imageAlt,
    href: HOME_CAPABILITIES[3].href,
    start: 40,
    end: -220,
    layoutClass: "w-[68%] sm:w-[46%] ml-[10%]",
  },
] as const;

function CenterParallaxImage() {
  const { scrollYProgress } = useScroll();
  const clip1 = useTransform(scrollYProgress, [0.05, 0.34], [20, 0]);
  const clip2 = useTransform(scrollYProgress, [0.05, 0.34], [80, 100]);
  const clipPath = useMotionTemplate`polygon(${clip1}% ${clip1}%, ${clip2}% ${clip1}%, ${clip2}% ${clip2}%, ${clip1}% ${clip2}%)`;
  const scale = useTransform(scrollYProgress, [0.05, 0.38], [1.16, 1]);

  return (
    <div className="sticky top-0 h-[58vh] sm:h-[72vh] lg:h-[86vh] w-full overflow-hidden">
      <motion.div
        style={{ clipPath, scale }}
        className="relative h-full w-full bg-[#24231F]"
      >
        <Image
          src="/images/projects/dnd/dnd.png"
          alt="Outdoor Branding & Large-Format Fabrication — Aditya Outdoors architectural execution"
          fill
          sizes="100vw"
          loading="eager"
          decoding="async"
          quality={75}
          className="object-cover"
        />
        <div className="absolute inset-0 bg-[#24231F]/28" />
      </motion.div>
    </div>
  );
}

function ParallaxFloatingCard({
  src,
  alt,
  href,
  start,
  end,
  layoutClass,
}: (typeof PARALLAX_CARDS)[number]) {
  const ref = React.useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });

  const y = useTransform(scrollYProgress, [0, 1], [start, end]);
  const opacity = useTransform(scrollYProgress, [0.1, 0.85, 1], [1, 1, 0.2]);

  return (
    <motion.div ref={ref} style={{ y, opacity }} className={layoutClass}>
      <Link
        href={href}
        aria-label={alt}
        className="group relative block aspect-[4/3] w-full overflow-hidden border border-[#E8E0D4] bg-[#24231F] shadow-2xl"
      >
        <Image
          src={src}
          alt={alt}
          fill
          sizes="(max-width: 768px) 68vw, 48vw"
          loading="eager"
          decoding="async"
          quality={75}
          className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
        />
      </Link>
    </motion.div>
  );
}

export function SmoothScrollCapabilitiesHero() {
  return (
    <section className="relative bg-[#F5EFE3] border-b border-[#E8E0D4] pb-24 lg:pb-32">
      {/* Section Header */}
      <div className="mx-auto max-w-[1380px] px-6 sm:px-10 lg:px-14 pt-20 pb-10 lg:pt-24 lg:pb-12">
        <p className="text-sm sm:text-base font-bold uppercase tracking-[0.2em] text-[#D97732] mb-3">
          OUR CAPABILITIES
        </p>
        <h2 className="editorial-h2 text-[#20201D]">
          ONE PARTNER. EVERY SURFACE.
        </h2>
      </div>

      {/* SmoothScrollHero Full-Space Parallax Stage */}
      <div
        style={{ minHeight: `min(85vh, 640px)` }}
        className="relative w-full pb-12 sm:pb-20 lg:pb-24"
      >
        <CenterParallaxImage />

        <div className="mx-auto max-w-[1380px] px-5 sm:px-10 lg:px-14 relative z-10 -mt-[28vh] sm:-mt-[38vh] space-y-16 sm:space-y-28 lg:space-y-32">
          {PARALLAX_CARDS.map((card, idx) => (
            <ParallaxFloatingCard key={`${card.src}-${idx}`} {...card} />
          ))}
        </div>
      </div>
    </section>
  );
}
