"use client";

import * as React from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { AnimatePresence, motion } from "framer-motion";
import { CheckCircle2 } from "lucide-react";
import { HOW_WE_WORK_STEPS } from "@/lib/homepage-data";

gsap.registerPlugin(ScrollTrigger);

const STEP_IMAGES = [
  {
    src: "/images/projects/3d-signages/swiggy-insta-mart.jpeg",
    alt: "Discovery site audit and illuminated fascia objective alignment",
  },
  {
    src: "/images/projects/real-estate/whatsapp-image-2026-07-07-at-1-44-11-pm-1.jpeg",
    alt: "Strategy and structural media planning across urban corridors",
  },
  {
    src: "/images/projects/dnd/dnd.png",
    alt: "Creative spatial concepts and full-elevation architectural wraps",
  },
  {
    src: "/images/projects/renault/renault-branding-1.jpeg",
    alt: "In-house printing, CNC routing and custom fabrication",
  },
  {
    src: "/images/projects/3d-signages/ramaiah-hospital-1.jpeg",
    alt: "Disciplined logistics and on-ground rooftop rigging execution",
  },
  {
    src: "/images/projects/3d-signages/tasva.png",
    alt: "Quality verification, lighting checks and flagship handover",
  },
];

const TOTAL_STEPS = HOW_WE_WORK_STEPS.length;

export function ProcessCircularSplitRoll() {
  const sectionRef = React.useRef<HTMLElement>(null);
  const progressBarRef = React.useRef<HTMLDivElement>(null);
  const scrollTriggerRef = React.useRef<ScrollTrigger | null>(null);
  const isPinnedRef = React.useRef(false);
  const lastActivityRef = React.useRef<number>(0);
  const [activeIndex, setActiveIndex] = React.useState(0);

  React.useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    lastActivityRef.current = Date.now();
    const mm = gsap.matchMedia();

    const ctx = gsap.context(() => {
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const st = ScrollTrigger.create({
          trigger: section,
          start: "top top",
          end: "+=3000",
          pin: true,
          scrub: 0.75,
          anticipatePin: 1,
          pinSpacing: true,
          invalidateOnRefresh: true,
          onToggle: (self) => {
            isPinnedRef.current = self.isActive;
            lastActivityRef.current = Date.now();
          },
          onUpdate: (self) => {
            const idx = Math.min(
              TOTAL_STEPS - 1,
              Math.floor(self.progress * TOTAL_STEPS)
            );
            setActiveIndex(idx);
            if (progressBarRef.current) {
              progressBarRef.current.style.transform = `scaleX(${Math.max(
                1 / TOTAL_STEPS,
                (idx + 1) / TOTAL_STEPS
              )})`;
            }
          },
        });

        scrollTriggerRef.current = st;
      });
    }, section);

    // Clamp harsh wheel bursts while pinned so rapid scrolling still locks & reveals each step cleanly
    const handleWheel = (e: WheelEvent) => {
      const st = scrollTriggerRef.current;
      if (!st || !isPinnedRef.current) return;

      lastActivityRef.current = Date.now();
      const progress = st.progress;
      const scrollingDown = e.deltaY > 0;
      const scrollingUp = e.deltaY < 0;

      // Allow clean exit at the very top or bottom boundaries of the pin
      if ((scrollingDown && progress >= 0.985) || (scrollingUp && progress <= 0.015)) {
        return;
      }

      // Clamp harsh scroll deltas (> 120px) so steps 01..06 reveal sequentially instead of jumping past
      if (Math.abs(e.deltaY) > 120) {
        e.preventDefault();
        const clamped = Math.sign(e.deltaY) * 120;
        window.scrollBy({ top: clamped, behavior: "auto" });
      }
    };

    const handleUserActivity = () => {
      lastActivityRef.current = Date.now();
    };

    window.addEventListener("wheel", handleWheel, { passive: false });
    window.addEventListener("touchmove", handleUserActivity, { passive: true });
    window.addEventListener("keydown", handleUserActivity, { passive: true });

    // If user is not scrolling while inside the locked section, automatically scroll to next step after 5s
    const autoScrollInterval = window.setInterval(() => {
      const prefersReduced = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
      ).matches;
      if (prefersReduced) return;

      if (Date.now() - lastActivityRef.current < 5000) return;

      const st = scrollTriggerRef.current;
      if (st && isPinnedRef.current) {
        setActiveIndex((prev) => {
          const next = prev + 1;
          if (next < TOTAL_STEPS) {
            const targetProgress = (next + 0.15) / TOTAL_STEPS;
            const targetY = st.start + targetProgress * (st.end - st.start);
            lastActivityRef.current = Date.now();
            window.scrollTo({ top: targetY, behavior: "smooth" });
            return next;
          }
          return prev;
        });
      } else if (window.innerWidth < 1024) {
        // Mobile/tablet fallback: auto-cycle every 5s when in viewport
        const rect = section.getBoundingClientRect();
        const inView = rect.top < window.innerHeight * 0.75 && rect.bottom > 120;
        if (inView) {
          lastActivityRef.current = Date.now();
          setActiveIndex((prev) => (prev + 1) % TOTAL_STEPS);
        }
      }
    }, 1000);

    return () => {
      window.removeEventListener("wheel", handleWheel);
      window.removeEventListener("touchmove", handleUserActivity);
      window.removeEventListener("keydown", handleUserActivity);
      window.clearInterval(autoScrollInterval);
      scrollTriggerRef.current = null;
      isPinnedRef.current = false;
      mm.revert();
      ctx.revert();
    };
  }, []);

  const currentStep = HOW_WE_WORK_STEPS[activeIndex];
  const currentImage = STEP_IMAGES[activeIndex];
  const dialRotation = -activeIndex * 60;

  return (
    <section
      ref={sectionRef}
      className="bg-[#F5EFE3] min-h-[100dvh] w-full flex flex-col justify-center pt-16 pb-8 sm:pt-20 sm:pb-10 lg:pt-24 lg:pb-12 border-b border-[#E8E0D4] overflow-hidden"
    >
      <div className="mx-auto w-full max-w-[1440px] px-5 sm:px-10 lg:px-14 flex-1 flex flex-col justify-center">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-10 lg:gap-16 items-center">
          {/* Left: Enlarged Circular Split Roll Visual */}
          <div className="lg:col-span-6 flex items-center justify-center">
            <div className="relative h-[240px] w-[240px] sm:h-[380px] sm:w-[380px] lg:h-[560px] lg:w-[560px] flex items-center justify-center">
              {/* Rotating Outer Precision SVG Dial */}
              <svg
                viewBox="0 0 400 400"
                aria-hidden="true"
                style={{ transform: `rotate(${dialRotation}deg)` }}
                className="absolute inset-0 h-full w-full transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)]"
              >
                <circle
                  cx="200"
                  cy="200"
                  r="190"
                  fill="none"
                  stroke="#D9CFC0"
                  strokeWidth="1.5"
                  strokeDasharray="6 6"
                />
                <circle
                  cx="200"
                  cy="200"
                  r="190"
                  fill="none"
                  stroke="#D97732"
                  strokeWidth="3.5"
                  strokeDasharray="199 1000"
                  strokeLinecap="round"
                />
              </svg>

              {/* Circular Split Roll Image Container */}
              <div className="relative h-[210px] w-[210px] sm:h-[340px] sm:w-[340px] lg:h-[500px] lg:w-[500px] rounded-full overflow-hidden bg-[#24231F] shadow-2xl">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={currentStep.number}
                    initial={{ rotate: -14, scale: 0.94, filter: "grayscale(85%)" }}
                    animate={{ rotate: 0, scale: 1, filter: "grayscale(0%)" }}
                    exit={{ rotate: 14, scale: 0.94 }}
                    transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
                    className="relative h-full w-full"
                  >
                    {/* Left Split Semicircle Roll */}
                    <motion.div
                      initial={{ y: "-100%" }}
                      animate={{ y: "0%" }}
                      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                      style={{ clipPath: "inset(0 50% 0 0)" }}
                      className="absolute inset-0"
                    >
                      <Image
                        src={currentImage.src}
                        alt={currentImage.alt}
                        fill
                        sizes="(max-width: 640px) 280px, (max-width: 1024px) 390px, 500px"
                        className="object-cover"
                      />
                    </motion.div>

                    {/* Right Split Semicircle Roll (Opposite Direction) */}
                    <motion.div
                      initial={{ y: "100%" }}
                      animate={{ y: "0%" }}
                      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                      style={{ clipPath: "inset(0 0 0 50%)" }}
                      className="absolute inset-0"
                    >
                      <Image
                        src={currentImage.src}
                        alt={currentImage.alt}
                        fill
                        sizes="(max-width: 640px) 280px, (max-width: 1024px) 390px, 500px"
                        className="object-cover"
                      />
                    </motion.div>

                    {/* Hairline Center Split Seam */}
                    <div
                      aria-hidden="true"
                      className="absolute inset-y-0 left-1/2 w-[1.5px] -translate-x-1/2 bg-[#FFFAF0]/60"
                    />
                  </motion.div>
                </AnimatePresence>

                <div className="absolute bottom-6 left-1/2 -translate-x-1/2 rounded-full bg-[#24231F]/90 px-4 py-1.5 text-xs font-bold tracking-[0.18em] text-[#D97732]">
                  {currentStep.number} / 06
                </div>
              </div>
            </div>
          </div>

          {/* Right: Spacious Editorial Step Details */}
          <div className="lg:col-span-6 space-y-8">
            <div className="h-[2px] w-full bg-[#E8E0D4] overflow-hidden">
              <div
                ref={progressBarRef}
                className="h-full w-full origin-left bg-[#D97732] transition-transform duration-500"
                style={{
                  transform: `scaleX(${(activeIndex + 1) / TOTAL_STEPS})`,
                }}
              />
            </div>

            <div className="overflow-hidden min-h-[300px] sm:min-h-[340px] flex flex-col justify-center">
              <AnimatePresence mode="wait">
                <motion.div
                  key={currentStep.number}
                  initial={{ opacity: 0, y: 24 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -18 }}
                  transition={{ duration: 0.48, ease: [0.22, 1, 0.36, 1] }}
                  className="space-y-6"
                >
                  <div className="space-y-3">
                    <span className="block font-heading text-3xl sm:text-4xl font-bold text-[#D97732]">
                      {currentStep.number}
                    </span>
                    <h2 className="font-heading text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-[#20201D] leading-tight">
                      {currentStep.title}
                    </h2>
                  </div>

                  <p className="text-lg sm:text-xl font-medium text-[#20201D] leading-snug">
                    {currentStep.shortNote}
                  </p>

                  <p className="text-base sm:text-lg text-[#69665F] leading-relaxed max-w-xl">
                    {currentStep.detailedNote}
                  </p>

                  <div className="border-t border-[#E8E0D4] pt-6">
                    <span className="block text-[11px] font-semibold uppercase tracking-[0.18em] text-[#69665F] mb-2">
                      Key Output
                    </span>
                    <div className="inline-flex items-center gap-2.5 text-base font-semibold text-[#20201D]">
                      <CheckCircle2 className="h-5 w-5 text-[#D97732] shrink-0" />
                      <span>{currentStep.deliverable}</span>
                    </div>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
