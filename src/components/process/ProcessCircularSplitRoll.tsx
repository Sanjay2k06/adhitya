"use client";

import * as React from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { AnimatePresence, motion } from "framer-motion";
import {
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Minus,
  Plus,
} from "lucide-react";
import { HOW_WE_WORK_STEPS } from "@/lib/homepage-data";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogTitle,
} from "@/components/ui/dialog";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";

gsap.registerPlugin(ScrollTrigger);

const STEP_IMAGES = [
  {
    src: "/images/projects/medplus-installation-pictures/02-campaign-visibility.jpg",
    alt: "Discovery site audit and store visibility objective alignment",
  },
  {
    src: "/images/projects/real-estate/whatsapp-image-2026-07-07-at-1-50-35-pm-1.jpeg",
    alt: "Strategy and structural media planning across urban corridors",
  },
  {
    src: "/images/projects/dnd/whatsapp-image-2026-07-07-at-1-30-53-pm.jpeg",
    alt: "Creative spatial concepts and full-elevation architectural wraps",
  },
  {
    src: "/images/projects/renault/renault-branding-9.jpeg",
    alt: "In-house printing, CNC routing and custom fabrication",
  },
  {
    src: "/images/projects/3d-signages/whatsapp-image-2026-07-07-at-3-09-01-pm.jpeg",
    alt: "Disciplined logistics and on-ground illuminated signage mounting",
  },
  {
    src: "/images/projects/medplus-installation-pictures/1.jpeg",
    alt: "Quality verification, lighting checks and flagship handover",
  },
];

const TOTAL_STEPS = HOW_WE_WORK_STEPS.length;

function getWrappedArcOffset(index: number, activeIndex: number, total: number): number {
  let diff = index - activeIndex;
  if (diff > total / 2) diff -= total;
  if (diff < -total / 2) diff += total;
  return diff;
}

export function ProcessCircularSplitRoll() {
  const sectionRef = React.useRef<HTMLElement>(null);
  const arcStageRef = React.useRef<HTMLDivElement>(null);
  const progressBarRef = React.useRef<HTMLDivElement>(null);
  const scrollTriggerRef = React.useRef<ScrollTrigger | null>(null);
  const isPinnedRef = React.useRef(false);
  const lastActivityRef = React.useRef<number>(0);
  const dragStartXRef = React.useRef<number | null>(null);

  const [activeIndex, setActiveIndex] = React.useState(0);
  const [popupOpen, setPopupOpen] = React.useState(false);
  const [zoomScale, setZoomScale] = React.useState(1);
  const [arcMetrics, setArcMetrics] = React.useState({
    cardW: 320,
    cardH: 256,
    spreadX: 165,
    curveDrop: 36,
    tiltDeg: 13,
  });

  React.useEffect(() => {
    const updateMetrics = () => {
      const w = arcStageRef.current?.clientWidth ?? window.innerWidth;
      if (w < 460) {
        setArcMetrics({
          cardW: 205,
          cardH: 164,
          spreadX: 98,
          curveDrop: 24,
          tiltDeg: 11,
        });
      } else if (w < 680) {
        setArcMetrics({
          cardW: 260,
          cardH: 208,
          spreadX: 132,
          curveDrop: 30,
          tiltDeg: 12,
        });
      } else {
        setArcMetrics({
          cardW: 320,
          cardH: 256,
          spreadX: 165,
          curveDrop: 36,
          tiltDeg: 13,
        });
      }
    };

    updateMetrics();
    window.addEventListener("resize", updateMetrics);
    return () => window.removeEventListener("resize", updateMetrics);
  }, []);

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

    const handleWheel = (e: WheelEvent) => {
      const st = scrollTriggerRef.current;
      if (!st || !isPinnedRef.current) return;

      lastActivityRef.current = Date.now();
      const progress = st.progress;
      const scrollingDown = e.deltaY > 0;
      const scrollingUp = e.deltaY < 0;

      if ((scrollingDown && progress >= 0.985) || (scrollingUp && progress <= 0.015)) {
        return;
      }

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

  React.useEffect(() => {
    lastActivityRef.current = Date.now();
  }, [activeIndex]);

  const selectStep = React.useCallback((targetIdx: number) => {
    const normalized = ((targetIdx % TOTAL_STEPS) + TOTAL_STEPS) % TOTAL_STEPS;
    setActiveIndex(normalized);
    setZoomScale(1);

    if (progressBarRef.current) {
      progressBarRef.current.style.transform = `scaleX(${Math.max(
        1 / TOTAL_STEPS,
        (normalized + 1) / TOTAL_STEPS
      )})`;
    }

    const st = scrollTriggerRef.current;
    if (st && isPinnedRef.current) {
      const targetProgress = (normalized + 0.15) / TOTAL_STEPS;
      const targetY = st.start + targetProgress * (st.end - st.start);
      window.scrollTo({ top: targetY, behavior: "smooth" });
    }
  }, []);

  const currentStep = HOW_WE_WORK_STEPS[activeIndex] ?? HOW_WE_WORK_STEPS[0];
  const currentImage = STEP_IMAGES[activeIndex] ?? STEP_IMAGES[0];

  return (
    <section
      ref={sectionRef}
      className="bg-[#F5EFE3] min-h-[100dvh] w-full flex flex-col justify-center pt-16 pb-8 sm:pt-20 sm:pb-10 lg:pt-24 lg:pb-12 border-b border-[#E8E0D4] overflow-hidden"
    >
      <div className="mx-auto w-full max-w-[1440px] px-5 sm:px-10 lg:px-14 flex-1 flex flex-col justify-center">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-10 lg:gap-14 items-center">
          {/* Left: Curved Arc Image Carousel Animation */}
          <div className="lg:col-span-6 flex flex-col items-center justify-center">
            <div
              ref={arcStageRef}
              onPointerDown={(e) => {
                dragStartXRef.current = e.clientX;
              }}
              onPointerUp={(e) => {
                if (dragStartXRef.current === null) return;
                const dx = e.clientX - dragStartXRef.current;
                dragStartXRef.current = null;
                if (dx < -35) selectStep(activeIndex + 1);
                if (dx > 35) selectStep(activeIndex - 1);
              }}
              className="relative w-full h-[310px] sm:h-[390px] lg:h-[470px] flex items-center justify-center select-none touch-pan-y cursor-grab active:cursor-grabbing"
            >
              {/* Subtle Curved Arc Trajectory Guide */}
              <svg
                viewBox="0 0 680 220"
                aria-hidden="true"
                className="pointer-events-none absolute bottom-3 sm:bottom-5 left-1/2 -translate-x-1/2 w-[96%] max-w-[660px] opacity-70"
              >
                <path
                  d="M 20 190 Q 340 -20 660 190"
                  fill="none"
                  stroke="#D9CFC0"
                  strokeWidth="1.5"
                  strokeDasharray="6 6"
                />
              </svg>

              {STEP_IMAGES.map((img, idx) => {
                const offset = getWrappedArcOffset(idx, activeIndex, TOTAL_STEPS);
                const absOffset = Math.abs(offset);
                const isCenter = offset === 0;
                const isVisible = absOffset <= 2;

                // Circular convex curved arc positioning
                const x = offset * arcMetrics.spreadX;
                const y = offset * offset * arcMetrics.curveDrop - (isCenter ? 22 : 12);
                const rotateZ = offset * arcMetrics.tiltDeg;
                const scale = isCenter
                  ? 1
                  : Math.max(0.68, 1 - absOffset * 0.14);
                const opacity = !isVisible
                  ? 0
                  : isCenter
                  ? 1
                  : absOffset === 1
                  ? 0.88
                  : 0.62;
                const zIndex = 30 - absOffset * 8;

                return (
                  <motion.button
                    key={img.src}
                    type="button"
                    onClick={() => {
                      if (isCenter) {
                        setZoomScale(1);
                        setPopupOpen(true);
                      } else {
                        selectStep(idx);
                      }
                    }}
                    aria-label={`${HOW_WE_WORK_STEPS[idx]?.title ?? "Stage"} — ${
                      isCenter ? "Click to zoom stage visual" : "Focus stage in curved arc carousel"
                    }`}
                    initial={false}
                    animate={{
                      x,
                      y,
                      rotate: rotateZ,
                      scale,
                      opacity,
                    }}
                    transition={{
                      type: "spring",
                      stiffness: 230,
                      damping: 26,
                      mass: 0.9,
                    }}
                    style={{
                      width: `${arcMetrics.cardW}px`,
                      height: `${arcMetrics.cardH}px`,
                      zIndex,
                    }}
                    className={cn(
                      "group absolute overflow-hidden bg-[#24231F] shadow-2xl border transition-colors duration-300 cursor-pointer focus-visible:outline-2 focus-visible:outline-[#D97732]",
                      isCenter
                        ? "border-[#D97732] ring-1 ring-[#D97732]/30"
                        : "border-[#E8E0D4]/90 hover:border-[#D97732]/70",
                      !isVisible && "pointer-events-none"
                    )}
                  >
                    <Image
                      src={img.src}
                      alt={img.alt}
                      fill
                      sizes="(max-width: 640px) 260px, 340px"
                      draggable={false}
                      className={cn(
                        "object-cover transition-transform duration-700 ease-out",
                        isCenter
                          ? "scale-100 group-hover:scale-105"
                          : "brightness-[0.82] saturate-[0.8]"
                      )}
                    />
                  </motion.button>
                );
              })}
            </div>

            {/* Curved Arc Carousel Navigation Controls */}
            <div className="mt-3 flex items-center justify-center gap-3">
              <button
                type="button"
                onClick={() => selectStep(activeIndex - 1)}
                aria-label="Previous workflow stage in curved arc"
                className="inline-flex h-10 w-10 items-center justify-center border border-[#E8E0D4] bg-[#FFFFFF] text-[#20201D] hover:border-[#D97732] hover:text-[#D97732] transition-colors cursor-pointer"
              >
                <ChevronLeft className="h-4 w-4" />
              </button>

              <div className="flex items-center gap-1.5 px-2">
                {HOW_WE_WORK_STEPS.map((step, idx) => (
                  <button
                    key={step.number}
                    type="button"
                    onClick={() => selectStep(idx)}
                    aria-label={`Select stage ${step.number}: ${step.title}`}
                    className={cn(
                      "h-2 transition-all duration-300 cursor-pointer",
                      idx === activeIndex
                        ? "w-7 bg-[#D97732]"
                        : "w-2 bg-[#D9CFC0] hover:bg-[#D97732]/60"
                    )}
                  />
                ))}
              </div>

              <button
                type="button"
                onClick={() => selectStep(activeIndex + 1)}
                aria-label="Next workflow stage in curved arc"
                className="inline-flex h-10 w-10 items-center justify-center border border-[#E8E0D4] bg-[#FFFFFF] text-[#20201D] hover:border-[#D97732] hover:text-[#D97732] transition-colors cursor-pointer"
              >
                <ChevronRight className="h-4 w-4" />
              </button>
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

      {/* Full Image Popup Modal with Minus / Plus Zoom */}
      <Dialog
        open={popupOpen}
        onOpenChange={(open) => {
          setPopupOpen(open);
          if (!open) setZoomScale(1);
        }}
      >
        <DialogContent className="max-w-4xl p-0 overflow-hidden bg-[#FFFAF0]">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#E8E0D4] bg-[#FFFFFF] px-5 py-4 pr-14">
            <div className="flex flex-wrap items-center gap-2">
              <Badge variant="accent">Stage {currentStep.number} / 06</Badge>
              <Badge variant="outline">{currentStep.deliverable}</Badge>
            </div>

            <div className="inline-flex items-center border border-[#E8E0D4] bg-[#FFFAF0]">
              <button
                type="button"
                onClick={() =>
                  setZoomScale((z) => Math.max(0.75, Number((z - 0.25).toFixed(2))))
                }
                aria-label="Zoom out image (minus)"
                className="inline-flex h-8 w-8 items-center justify-center text-[#20201D] hover:text-[#D97732] transition-colors cursor-pointer"
              >
                <Minus className="h-3.5 w-3.5" />
              </button>
              <span className="px-2 text-[11px] font-semibold text-[#69665F] tabular-nums">
                {Math.round(zoomScale * 100)}%
              </span>
              <button
                type="button"
                onClick={() =>
                  setZoomScale((z) => Math.min(2, Number((z + 0.25).toFixed(2))))
                }
                aria-label="Zoom in image (plus)"
                className="inline-flex h-8 w-8 items-center justify-center text-[#20201D] hover:text-[#D97732] transition-colors cursor-pointer"
              >
                <Plus className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>

          <div className="relative flex items-center justify-center bg-[#24231F] min-h-[280px] h-[48vh] sm:h-[54vh] overflow-hidden p-3">
            <div
              className="relative w-full h-full flex items-center justify-center transition-transform duration-300 ease-out"
              style={{ transform: `scale(${zoomScale})` }}
            >
              <Image
                src={currentImage.src}
                alt={currentImage.alt}
                fill
                sizes="(max-width: 900px) 92vw, 840px"
                className="object-contain"
              />
            </div>
          </div>

          <div className="p-5 sm:p-6 space-y-4">
            <div>
              <DialogTitle className="editorial-h3 text-[#20201D]">
                {currentStep.title}
              </DialogTitle>
              <DialogDescription className="text-sm text-[#69665F] mt-1.5 leading-relaxed">
                {currentStep.detailedNote}
              </DialogDescription>
            </div>

            <div className="flex items-center justify-between gap-3 pt-3 border-t border-[#E8E0D4]">
              <button
                type="button"
                onClick={() => selectStep(activeIndex - 1)}
                className="inline-flex items-center gap-1.5 border border-[#E8E0D4] bg-[#FFFFFF] px-3.5 py-2 text-xs font-semibold uppercase tracking-[0.14em] text-[#20201D] hover:border-[#D97732] hover:text-[#D97732] transition-colors cursor-pointer"
              >
                <ChevronLeft className="h-4 w-4" />
                Prev Stage
              </button>
              <button
                type="button"
                onClick={() => selectStep(activeIndex + 1)}
                className="inline-flex items-center gap-1.5 border border-[#E8E0D4] bg-[#FFFFFF] px-3.5 py-2 text-xs font-semibold uppercase tracking-[0.14em] text-[#20201D] hover:border-[#D97732] hover:text-[#D97732] transition-colors cursor-pointer"
              >
                Next Stage
                <ChevronRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </section>
  );
}
