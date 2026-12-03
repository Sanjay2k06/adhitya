"use client";

import * as React from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import {
  ChevronLeft,
  ChevronRight,
  Expand,
  Minus,
  Plus,
} from "lucide-react";
import { HOW_WE_WORK_STEPS } from "@/lib/homepage-data";
import { GsapTextReveal } from "@/components/motion/GsapReveals";
import { CtaLink } from "@/components/common/CtaButton";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogTitle,
} from "@/components/ui/dialog";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";

interface GalleryStageAsset {
  src: string;
  alt: string;
}

const GALLERY_ASSETS: GalleryStageAsset[] = [
  {
    src: "/images/projects/medplus-installation-pictures/01-before-site-condition.jpg",
    alt: "Discovery — On-site signage survey and structural assessment",
  },
  {
    src: "/images/projects/real-estate/whatsapp-image-2026-07-07-at-1-50-27-pm.jpeg",
    alt: "Outdoor Branding & Large-Format Fabrication — Strategy & Rollout Planning",
  },
  {
    src: "/images/projects/dnd/whatsapp-image-2026-07-07-at-1-30-50-pm.jpeg",
    alt: "Outdoor Branding & Large-Format Fabrication — Creative Spatial Design",
  },
  {
    src: "/images/projects/renault/renault-branding-3.jpeg",
    alt: "Renault Duster — Corporate Office Launch: In-house Production",
  },
  {
    src: "/images/projects/glow-sign-boards/orientbell-2.jpeg",
    alt: "Signage Solutions — Illuminated Storefront Installation",
  },
  {
    src: "/images/projects/3d-signages/berkowits-2.jpeg",
    alt: "Signage Solutions — Quality & Final Illuminated Handover",
  },
];

const GALLERY_STEPS = HOW_WE_WORK_STEPS.map((step, idx) => ({
  ...step,
  ...(GALLERY_ASSETS[idx] ?? GALLERY_ASSETS[0]),
}));

export function HowWeWorkSection() {
  const [activeIdx, setActiveIdx] = React.useState(0);
  const [isPaused, setIsPaused] = React.useState(false);
  const [popupOpen, setPopupOpen] = React.useState(false);
  const [zoomScale, setZoomScale] = React.useState(1);

  React.useEffect(() => {
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReduced || isPaused || popupOpen) return;

    const timer = window.setInterval(() => {
      setActiveIdx((prev) => (prev + 1) % GALLERY_STEPS.length);
    }, 3600);

    return () => window.clearInterval(timer);
  }, [isPaused, popupOpen]);

  const stepGallery = (delta: number) => {
    setActiveIdx(
      (prev) => (prev + delta + GALLERY_STEPS.length) % GALLERY_STEPS.length
    );
    setZoomScale(1);
  };

  const openLightbox = (idx: number) => {
    setActiveIdx(idx);
    setZoomScale(1);
    setPopupOpen(true);
  };

  const activeStep = GALLERY_STEPS[activeIdx] ?? GALLERY_STEPS[0];

  return (
    <section className="bg-[#FFFAF0] py-20 sm:py-24 lg:py-32 border-b border-[#E8E0D4] overflow-hidden">
      <div className="mx-auto w-full max-w-[1380px] px-5 sm:px-10 lg:px-14">
        {/* Header + Process Tagline */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end mb-12 sm:mb-14 lg:mb-16">
          <div className="lg:col-span-7">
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

          <div className="lg:col-span-5 space-y-5">
            <p className="text-base text-[#69665F] leading-relaxed">
              Every outdoor campaign, retail rollout, and custom brand
              installation follows a transparent six-stage workflow managed
              under one roof.
            </p>
            <CtaLink href="/process" variant="outline">
              Explore Our Process
            </CtaLink>
          </div>
        </div>

        {/* Portfolio & Image Gallery Animation — Desktop & Tablet Expanding Accordion Panels */}
        <div
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
          className="hidden md:flex h-[460px] lg:h-[540px] w-full gap-2.5 lg:gap-3.5"
        >
          {GALLERY_STEPS.map((step, idx) => {
            const isActive = idx === activeIdx;
            return (
              <div
                key={step.number}
                onMouseEnter={() => setActiveIdx(idx)}
                onClick={() => {
                  if (isActive) {
                    openLightbox(idx);
                  } else {
                    setActiveIdx(idx);
                  }
                }}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    if (isActive) {
                      openLightbox(idx);
                    } else {
                      setActiveIdx(idx);
                    }
                  }
                }}
                aria-label={`${step.number} ${step.title} — ${
                  isActive ? "Click to enlarge gallery image" : "Activate portfolio panel"
                }`}
                className={cn(
                  "group relative h-full overflow-hidden border bg-[#24231F] transition-[flex-grow,border-color] duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] cursor-pointer select-none focus-visible:outline-2 focus-visible:outline-[#D97732]",
                  isActive
                    ? "flex-[4.2] border-[#D97732] shadow-2xl"
                    : "flex-[0.65] border-[#E8E0D4] hover:border-[#D97732]/65"
                )}
              >
                <Image
                  src={step.src}
                  alt={step.alt}
                  fill
                  sizes={
                    isActive
                      ? "(max-width: 1024px) 60vw, 52vw"
                      : "(max-width: 1024px) 12vw, 10vw"
                  }
                  className={cn(
                    "object-cover transition-all duration-700 ease-out",
                    isActive
                      ? "scale-[1.03] brightness-100 saturate-100"
                      : "scale-100 brightness-[0.58] saturate-[0.65] group-hover:brightness-75"
                  )}
                />

                {/* Smooth dark vignette */}
                <div
                  aria-hidden="true"
                  className={cn(
                    "pointer-events-none absolute inset-0 transition-opacity duration-500",
                    isActive
                      ? "bg-gradient-to-t from-[#20201D]/92 via-[#20201D]/30 to-[#20201D]/15"
                      : "bg-gradient-to-t from-[#20201D]/88 via-[#20201D]/35 to-[#20201D]/45"
                  )}
                />

                {/* Top bar on active slide */}
                {isActive && (
                  <motion.div
                    initial={{ opacity: 0, y: -8 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.35 }}
                    className="absolute inset-x-0 top-0 z-10 flex items-center justify-between p-5 lg:p-6"
                  >
                    <span className="inline-flex items-center gap-2 bg-[#20201D]/80 backdrop-blur-sm border border-[#FFFAF0]/20 px-3 py-1 text-[11px] font-bold uppercase tracking-[0.18em] text-[#FFFAF0]">
                      Stage {step.number} / 06
                    </span>
                    <span className="inline-flex items-center gap-1.5 bg-[#D97732] px-3 py-1.5 text-[11px] font-semibold uppercase tracking-[0.14em] text-[#FFFFFF]">
                      <Expand className="h-3.5 w-3.5" />
                      <span>View Gallery</span>
                    </span>
                  </motion.div>
                )}

                {/* Collapsed vertical spine label */}
                {!isActive && (
                  <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-between py-5 px-2">
                    <span className="text-xs font-bold tracking-[0.16em] text-[#D97732]">
                      {step.number}
                    </span>
                    <span
                      style={{ writingMode: "vertical-rl" }}
                      className="rotate-180 text-xs font-semibold uppercase tracking-[0.18em] text-[#FFFAF0]/90 whitespace-nowrap"
                    >
                      {step.title}
                    </span>
                  </div>
                )}

                {/* Expanded active caption block */}
                <AnimatePresence mode="wait">
                  {isActive && (
                    <motion.div
                      key={step.number}
                      initial={{ opacity: 0, y: 18 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: 10 }}
                      transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                      className="absolute inset-x-0 bottom-0 z-10 p-6 lg:p-8"
                    >
                      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
                        <div className="space-y-1.5 max-w-xl">
                          <span className="block text-xs font-bold uppercase tracking-[0.2em] text-[#D97732]">
                            {step.number} — {step.deliverable}
                          </span>
                          <h3 className="font-heading text-2xl lg:text-3xl font-bold tracking-tight text-[#FFFAF0]">
                            {step.title}
                          </h3>
                          <p className="text-sm text-[#FFFAF0]/85 leading-relaxed line-clamp-2">
                            {step.detailedNote}
                          </p>
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>

        {/* Mobile Portfolio & Image Gallery Carousel + Thumbnail Strip */}
        <div
          onTouchStart={() => setIsPaused(true)}
          onTouchEnd={() => setIsPaused(false)}
          className="md:hidden space-y-4"
        >
          <div className="relative aspect-[4/3] w-full overflow-hidden border border-[#D97732] bg-[#24231F] shadow-xl">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeStep.src}
                initial={{ opacity: 0.35, scale: 1.04 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0.35, scale: 0.98 }}
                transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                onClick={() => openLightbox(activeIdx)}
                className="relative h-full w-full cursor-pointer"
              >
                <Image
                  src={activeStep.src}
                  alt={activeStep.alt}
                  fill
                  sizes="100vw"
                  className="object-cover"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#20201D]/92 via-[#20201D]/30 to-transparent"
                />
                <div className="absolute top-3 left-3 bg-[#20201D]/80 px-2.5 py-1 text-[10px] font-bold uppercase tracking-[0.16em] text-[#FFFAF0]">
                  Stage {activeStep.number} / 06
                </div>
                <div className="absolute top-3 right-3 inline-flex items-center gap-1 bg-[#D97732] px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.12em] text-[#FFFFFF]">
                  <Expand className="h-3 w-3" />
                  <span>Zoom</span>
                </div>
                <div className="absolute inset-x-0 bottom-0 p-4">
                  <span className="block text-[11px] font-bold uppercase tracking-[0.18em] text-[#D97732]">
                    {activeStep.deliverable}
                  </span>
                  <h3 className="font-heading text-xl font-bold text-[#FFFAF0] mt-0.5">
                    {activeStep.title}
                  </h3>
                  <p className="text-xs text-[#FFFAF0]/85 mt-1 line-clamp-2">
                    {activeStep.shortNote}
                  </p>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>

        {/* Interactive Gallery Thumbnail Strip & Controls */}
        <div className="mt-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="grid grid-cols-3 sm:grid-cols-6 gap-2.5 flex-1">
            {GALLERY_STEPS.map((step, idx) => {
              const isCurrent = idx === activeIdx;
              return (
                <button
                  key={step.number}
                  type="button"
                  onClick={() => setActiveIdx(idx)}
                  className={cn(
                    "group relative flex items-center gap-2.5 border p-2 text-left transition-all duration-300 cursor-pointer",
                    isCurrent
                      ? "bg-[#FFFFFF] border-[#D97732] shadow-sm"
                      : "bg-[#F5EFE3]/60 border-[#E8E0D4] hover:border-[#D97732]/60"
                  )}
                >
                  <div className="relative h-10 w-12 shrink-0 overflow-hidden bg-[#24231F]">
                    <Image
                      src={step.src}
                      alt={step.title}
                      fill
                      sizes="64px"
                      className={cn(
                        "object-cover transition-transform duration-500",
                        isCurrent ? "scale-105" : "opacity-80 group-hover:opacity-100"
                      )}
                    />
                  </div>
                  <div className="min-w-0 hidden sm:block">
                    <span
                      className={cn(
                        "block text-[10px] font-bold uppercase tracking-[0.16em]",
                        isCurrent ? "text-[#D97732]" : "text-[#69665F]"
                      )}
                    >
                      {step.number}
                    </span>
                    <span className="block text-[11px] font-semibold text-[#20201D] truncate">
                      {step.title}
                    </span>
                  </div>
                </button>
              );
            })}
          </div>

          <div className="flex items-center justify-end gap-2 shrink-0">
            <button
              type="button"
              onClick={() => stepGallery(-1)}
              aria-label="Previous portfolio stage"
              className="inline-flex h-10 w-10 items-center justify-center border border-[#E8E0D4] bg-[#FFFFFF] text-[#20201D] hover:border-[#D97732] hover:text-[#D97732] transition-colors cursor-pointer"
            >
              <ChevronLeft className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={() => stepGallery(1)}
              aria-label="Next portfolio stage"
              className="inline-flex h-10 w-10 items-center justify-center border border-[#E8E0D4] bg-[#FFFFFF] text-[#20201D] hover:border-[#D97732] hover:text-[#D97732] transition-colors cursor-pointer"
            >
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      </div>

      {/* Portfolio Image Gallery Lightbox with Minus / Plus Zoom */}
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
              <Badge variant="accent">Stage {activeStep.number} / 06</Badge>
              <Badge variant="outline">{activeStep.deliverable}</Badge>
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
                src={activeStep.src}
                alt={activeStep.alt}
                fill
                sizes="(max-width: 900px) 92vw, 840px"
                className="object-contain"
              />
            </div>
          </div>

          <div className="p-5 sm:p-6 space-y-4">
            <div>
              <DialogTitle className="editorial-h3 text-[#20201D]">
                {activeStep.title}
              </DialogTitle>
              <DialogDescription className="text-sm text-[#69665F] mt-1.5 leading-relaxed">
                {activeStep.detailedNote}
              </DialogDescription>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3 pt-3 border-t border-[#E8E0D4]">
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => stepGallery(-1)}
                  className="inline-flex items-center gap-1.5 border border-[#E8E0D4] bg-[#FFFFFF] px-3.5 py-2 text-xs font-semibold uppercase tracking-[0.14em] text-[#20201D] hover:border-[#D97732] hover:text-[#D97732] transition-colors cursor-pointer"
                >
                  <ChevronLeft className="h-4 w-4" />
                  Prev Stage
                </button>
                <button
                  type="button"
                  onClick={() => stepGallery(1)}
                  className="inline-flex items-center gap-1.5 border border-[#E8E0D4] bg-[#FFFFFF] px-3.5 py-2 text-xs font-semibold uppercase tracking-[0.14em] text-[#20201D] hover:border-[#D97732] hover:text-[#D97732] transition-colors cursor-pointer"
                >
                  Next Stage
                  <ChevronRight className="h-4 w-4" />
                </button>
              </div>

              <CtaLink href="/process" variant="outline">
                Full 6-Stage Process
              </CtaLink>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </section>
  );
}
