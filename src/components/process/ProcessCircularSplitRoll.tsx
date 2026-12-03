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
  Expand,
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

export function ProcessCircularSplitRoll() {
  const sectionRef = React.useRef<HTMLElement>(null);
  const progressBarRef = React.useRef<HTMLDivElement>(null);
  const scrollTriggerRef = React.useRef<ScrollTrigger | null>(null);
  const isPinnedRef = React.useRef(false);
  const lastActivityRef = React.useRef<number>(0);

  const [activeIndex, setActiveIndex] = React.useState(0);
  const [direction, setDirection] = React.useState(1);
  const [popupOpen, setPopupOpen] = React.useState(false);
  const [zoomScale, setZoomScale] = React.useState(1);

  React.useEffect(() => {
    lastActivityRef.current = Date.now();
  }, [activeIndex]);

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
            setActiveIndex((prev) => {
              if (idx !== prev) {
                setDirection(idx > prev ? 1 : -1);
              }
              return idx;
            });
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

      if (
        (scrollingDown && progress >= 0.985) ||
        (scrollingUp && progress <= 0.015)
      ) {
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
            setDirection(1);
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
          setDirection(1);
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

  const selectStep = React.useCallback((targetIdx: number) => {
    const normalized = ((targetIdx % TOTAL_STEPS) + TOTAL_STEPS) % TOTAL_STEPS;
    setActiveIndex((prev) => {
      setDirection(normalized >= prev ? 1 : -1);
      return normalized;
    });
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
      className="bg-[#F5EFE3] min-h-[100dvh] w-full flex flex-col justify-center pt-16 pb-10 sm:pt-20 sm:pb-12 lg:pt-24 lg:pb-14 border-b border-[#E8E0D4] overflow-hidden"
    >
      <div className="mx-auto w-full max-w-[1440px] px-5 sm:px-10 lg:px-14 flex-1 flex flex-col justify-center">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          {/* Left: Portfolio & Image Gallery Showcase */}
          <div className="lg:col-span-6 space-y-4">
            {/* Main Active Portfolio Frame */}
            <div className="relative group aspect-[16/11] w-full overflow-hidden border border-[#E8E0D4] bg-[#24231F] shadow-2xl">
              <AnimatePresence mode="wait" custom={direction}>
                <motion.div
                  key={currentImage.src}
                  custom={direction}
                  initial={{
                    opacity: 0,
                    x: direction > 0 ? 48 : -48,
                    scale: 1.05,
                  }}
                  animate={{
                    opacity: 1,
                    x: 0,
                    scale: 1,
                  }}
                  exit={{
                    opacity: 0,
                    x: direction > 0 ? -48 : 48,
                    scale: 0.97,
                  }}
                  transition={{
                    duration: 0.55,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  onClick={() => {
                    setZoomScale(1);
                    setPopupOpen(true);
                  }}
                  className="relative h-full w-full cursor-pointer"
                >
                  <Image
                    src={currentImage.src}
                    alt={currentImage.alt}
                    fill
                    sizes="(max-width: 1024px) 100vw, 48vw"
                    className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                  />

                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#20201D]/65 via-transparent to-transparent"
                  />

                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      setZoomScale(1);
                      setPopupOpen(true);
                    }}
                    aria-label="Open full image gallery preview"
                    className="absolute bottom-4 right-4 z-10 inline-flex items-center gap-1.5 bg-[#D97732] px-3.5 py-2 text-xs font-semibold uppercase tracking-[0.14em] text-[#FFFFFF] shadow-lg hover:bg-[#c56726] transition-colors cursor-pointer"
                  >
                    <Expand className="h-3.5 w-3.5" />
                    <span>Zoom</span>
                  </button>
                </motion.div>
              </AnimatePresence>
            </div>

            {/* Interactive Portfolio Thumbnail Gallery Strip */}
            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={() => selectStep(activeIndex - 1)}
                aria-label="Previous workflow stage"
                className="inline-flex h-12 w-10 shrink-0 items-center justify-center border border-[#E8E0D4] bg-[#FFFFFF] text-[#20201D] hover:border-[#D97732] hover:text-[#D97732] transition-colors cursor-pointer"
              >
                <ChevronLeft className="h-4 w-4" />
              </button>

              <div className="grid grid-cols-6 gap-2 flex-1">
                {STEP_IMAGES.map((img, idx) => {
                  const isActive = idx === activeIndex;
                  const stepMeta = HOW_WE_WORK_STEPS[idx];
                  return (
                    <motion.button
                      key={img.src}
                      type="button"
                      onClick={() => selectStep(idx)}
                      whileHover={{ y: -3 }}
                      whileTap={{ scale: 0.96 }}
                      aria-label={`View gallery image for ${stepMeta?.title ?? "stage"}`}
                      className={cn(
                        "relative aspect-[4/3] w-full overflow-hidden border bg-[#24231F] transition-all duration-300 cursor-pointer focus-visible:outline-2 focus-visible:outline-[#D97732]",
                        isActive
                          ? "border-[#D97732] ring-2 ring-[#D97732]/40 scale-[1.03]"
                          : "border-[#E8E0D4] opacity-70 hover:opacity-100 hover:border-[#D97732]/60"
                      )}
                    >
                      <Image
                        src={img.src}
                        alt={img.alt}
                        fill
                        sizes="(max-width: 640px) 16vw, 90px"
                        className="object-cover"
                      />
                    </motion.button>
                  );
                })}
              </div>

              <button
                type="button"
                onClick={() => selectStep(activeIndex + 1)}
                aria-label="Next workflow stage"
                className="inline-flex h-12 w-10 shrink-0 items-center justify-center border border-[#E8E0D4] bg-[#FFFFFF] text-[#20201D] hover:border-[#D97732] hover:text-[#D97732] transition-colors cursor-pointer"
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

      {/* Portfolio Image Gallery Lightbox Modal with Minus / Plus Zoom */}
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
