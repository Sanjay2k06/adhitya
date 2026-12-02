"use client";

import * as React from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { AnimatePresence, motion } from "framer-motion";
import { HOW_WE_WORK_STEPS } from "@/lib/homepage-data";
import { GsapTextReveal } from "@/components/motion/GsapReveals";
import { CtaLink } from "@/components/common/CtaButton";

gsap.registerPlugin(ScrollTrigger);

const ADVENTURE_PAIRS = [
  {
    left: {
      src: "/images/about-studio.jpg",
      alt: "Discovery brief alignment and creative production planning",
    },
    right: {
      src: "/images/service-ooh.jpg",
      alt: "Urban outdoor advertising sightlines and site audit",
    },
  },
  {
    left: {
      src: "/images/service-ooh.jpg",
      alt: "Strategic media format engineering and planning",
    },
    right: {
      src: "/images/service-experiential.jpg",
      alt: "3D spatial concepts and experiential environmental design",
    },
  },
  {
    left: {
      src: "/images/service-experiential.jpg",
      alt: "Spatial visualization and environmental lighting design",
    },
    right: {
      src: "/images/infra-workshop.jpg",
      alt: "CNC routing and heavy metal fabrication bays",
    },
  },
  {
    left: {
      src: "/images/infra-workshop.jpg",
      alt: "In-house printing, cutting and custom structural builds",
    },
    right: {
      src: "/images/infra-print-rigging.jpg",
      alt: "Grand-format UV print output and rigging preparation",
    },
  },
  {
    left: {
      src: "/images/infra-print-rigging.jpg",
      alt: "Logistics dispatch and on-ground site execution",
    },
    right: {
      src: "/images/work-pavilion.jpg",
      alt: "Custom exhibition pavilion and finished installation",
    },
  },
  {
    left: {
      src: "/images/work-pavilion.jpg",
      alt: "Completed brand environment after final inspection",
    },
    right: {
      src: "/images/work-retail.jpg",
      alt: "Flagship retail spatial quality verification handover",
    },
  },
] as const;

export function HowWeWorkSection() {
  const sectionRef = React.useRef<HTMLElement>(null);
  const progressBarRef = React.useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = React.useState(0);

  const totalSteps = HOW_WE_WORK_STEPS.length;

  // Full-Space Animated Two-Panel ScrollAdventure (Opposite vertical parallax transitions across 6 scroll phases)
  React.useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const mm = gsap.matchMedia();
    const ctx = gsap.context(() => {
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        ScrollTrigger.create({
          trigger: section,
          start: "top top",
          end: "+=2000",
          pin: true,
          scrub: 0.7,
          anticipatePin: 1,
          pinSpacing: true,
          invalidateOnRefresh: true,
          onUpdate: (self) => {
            const next = Math.min(
              totalSteps - 1,
              Math.floor(self.progress * totalSteps)
            );
            setActiveIndex(next);
            if (progressBarRef.current) {
              progressBarRef.current.style.transform = `scaleX(${Math.max(
                1 / totalSteps,
                (next + 1) / totalSteps
              )})`;
            }
          },
        });
      });
    }, section);

    return () => {
      mm.revert();
      ctx.revert();
    };
  }, [totalSteps]);

  const currentPair = ADVENTURE_PAIRS[activeIndex] ?? ADVENTURE_PAIRS[0];

  return (
    <section
      ref={sectionRef}
      className="bg-[#FFFAF0] min-h-[100dvh] flex flex-col justify-center py-14 sm:py-20 lg:py-24 border-b border-[#E8E0D4] overflow-hidden"
    >
      <div className="mx-auto w-full max-w-[1380px] px-5 sm:px-10 lg:px-14">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-8 sm:mb-10">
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

        {/* Full-Width Two-Panel Visual ScrollAdventure (Left-side step panel removed; images occupy full canvas) */}
        <div className="border border-[#E8E0D4] bg-[#24231F] overflow-hidden shadow-lg">
          {/* Adventure Progress Beam */}
          <div className="h-[3px] w-full bg-[#E8E0D4] overflow-hidden">
            <div
              ref={progressBarRef}
              className="h-full w-full origin-left bg-[#D97732] transition-transform duration-300"
              style={{ transform: `scaleX(${1 / totalSteps})` }}
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2">
            {/* LEFT COUNTER-SCROLLING PANEL */}
            <div className="relative h-[260px] sm:h-[380px] lg:h-[520px] overflow-hidden border-b md:border-b-0 md:border-r border-[#FFFFFF]/12">
              <AnimatePresence mode="wait">
                <motion.div
                  key={`left-${activeIndex}`}
                  initial={{ y: "-14%", opacity: 0, scale: 1.07 }}
                  animate={{ y: "0%", opacity: 1, scale: 1 }}
                  exit={{ y: "14%", opacity: 0 }}
                  transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
                  className="relative h-full w-full"
                >
                  <Image
                    src={currentPair.left.src}
                    alt={currentPair.left.alt}
                    fill
                    sizes="(max-width: 768px) 100vw, 48vw"
                    className="object-cover"
                  />
                </motion.div>
              </AnimatePresence>
            </div>

            {/* RIGHT COUNTER-SCROLLING PANEL */}
            <div className="relative h-[260px] sm:h-[380px] lg:h-[520px] overflow-hidden">
              <AnimatePresence mode="wait">
                <motion.div
                  key={`right-${activeIndex}`}
                  initial={{ y: "14%", opacity: 0, scale: 1.07 }}
                  animate={{ y: "0%", opacity: 1, scale: 1 }}
                  exit={{ y: "-14%", opacity: 0 }}
                  transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
                  className="relative h-full w-full"
                >
                  <Image
                    src={currentPair.right.src}
                    alt={currentPair.right.alt}
                    fill
                    sizes="(max-width: 768px) 100vw, 48vw"
                    className="object-cover"
                  />
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
