"use client";

import * as React from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { ChevronLeft, ChevronRight, Layers, MoveHorizontal } from "lucide-react";
import { ALL_PROJECT_ASSETS } from "@/lib/project-images";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogTitle,
} from "@/components/ui/dialog";
import { Badge } from "@/components/ui/badge";

interface DomeWorkItem {
  src: string;
  tag: string;
  headline: string;
  discipline: string;
  width: number;
  height: number;
}

const SELECTED_DOME_SPECS: Array<{
  src: string;
  tag: string;
  headline: string;
  discipline: string;
}> = [
  {
    src: "/images/projects/3d-signages/tasva.png",
    tag: "Tasva Flagship",
    headline: "Illuminated 3D Storefront & Architectural Fascia",
    discipline: "Signage & Wayfinding",
  },
  {
    src: "/images/projects/dnd/dnd.png",
    tag: "DivyaSree DND",
    headline: "Multi-Bay Glass Facade Architectural Wrap",
    discipline: "Facade & Outdoor OOH",
  },
  {
    src: "/images/projects/renault/renault-branding-17.jpeg",
    tag: "Renault Duster Launch",
    headline: "Corporate Lounge Wall Mural & Acoustic Trim",
    discipline: "Automotive Environments",
  },
  {
    src: "/images/projects/vehicle-branding/renault-bus-4.jpeg",
    tag: "Renault Fleet",
    headline: "Full-Body Transit Coach Vinyl Wrap",
    discipline: "Transit Media",
  },
  {
    src: "/images/projects/corporate-events/corporate-events-12.jpeg",
    tag: "Corporate Events",
    headline: "Convention Promenade & Thematic Venue Staging",
    discipline: "Events & Exhibitions",
  },
  {
    src: "/images/projects/euro-grip/eurogrip-stall-1.png",
    tag: "Eurogrip Tyres",
    headline: "Modular Trade Exhibition Pavilion Build",
    discipline: "Exhibitions & Pavilions",
  },
  {
    src: "/images/projects/3d-signages/ramaiah-hospital-1.jpeg",
    tag: "Ramaiah Hospital",
    headline: "Rooftop Structural Steel Sky-Sign Rigging",
    discipline: "Architectural Rigging",
  },
  {
    src: "/images/projects/3d-signages/swiggy-insta-mart.jpeg",
    tag: "Swiggy Instamart",
    headline: "3D Acrylic Backlit Dark-Store Fascia",
    discipline: "Signage & Wayfinding",
  },
  {
    src: "/images/projects/medplus-installation-pictures/04-project-completed.jpg",
    tag: "MedPlus Pharmacy",
    headline: "Turnkey Branch Fascia Conversion & Handover",
    discipline: "Pan-India Store Rollout",
  },
  {
    src: "/images/projects/neelkanth-gold-diamonds/neelkanth-1.jpeg",
    tag: "Neelkanth Gold & Diamonds",
    headline: "BangleLure Flagship Showroom Entrance Arch",
    discipline: "Luxury Retail",
  },
  {
    src: "/images/projects/car-mela/car-mela-1.jpeg",
    tag: "Maruti Suzuki",
    headline: "MSME Car Mela Activation & Customer Lounge",
    discipline: "On-Ground Activation",
  },
  {
    src: "/images/projects/euro-grip/eurogrip-in-shop.png",
    tag: "Eurogrip Retail",
    headline: "Custom In-Shop Point-of-Sale Merchandising",
    discipline: "Retail & BTL Fabrication",
  },
  {
    src: "/images/projects/glow-sign-boards/eurogrip-gsb-6.jpeg",
    tag: "Dealer Network",
    headline: "Backlit Glow Sign Board Trade Deployment",
    discipline: "Dealer Trade Branding",
  },
  {
    src: "/images/projects/3d-signages/aativa-salon.jpeg",
    tag: "Aativa Salon",
    headline: "Dimensional Channel Lettering & Exterior Fascia",
    discipline: "Storefront Branding",
  },
  {
    src: "/images/projects/subway/subway2.jpeg",
    tag: "Subway QSR",
    headline: "Quick-Service Interior Branding & Fascia Rollout",
    discipline: "QSR & Hospitality",
  },
];

const ASSET_DIMENSIONS = new Map(
  ALL_PROJECT_ASSETS.map((a) => [a.src, { width: a.width, height: a.height }])
);

const DOME_ITEMS: DomeWorkItem[] = SELECTED_DOME_SPECS.map((spec) => {
  const dims = ASSET_DIMENSIONS.get(spec.src) ?? { width: 1600, height: 1200 };
  return {
    ...spec,
    width: dims.width,
    height: dims.height,
  };
});

// Distribute 15 tiles symmetrically across 3 spherical dome rings (5 per ring)
const RING_PITCHES = [-22, 0, 22] as const;

export function WorkCompleteArchive() {
  const stageRef = React.useRef<HTMLDivElement>(null);
  const domeRef = React.useRef<HTMLDivElement>(null);
  const yawRef = React.useRef(0);
  const pitchRef = React.useRef(-4);
  const velYawRef = React.useRef(0);
  const draggingRef = React.useRef(false);
  const dragDistRef = React.useRef(0);
  const pointerStartRef = React.useRef({ x: 0, y: 0 });
  const hoveredRef = React.useRef(false);

  const [domeMetrics, setDomeMetrics] = React.useState({
    radius: 500,
    tileW: 250,
    tileH: 184,
    ringStep: 195,
  });
  const [lightboxIdx, setLightboxIdx] = React.useState<number | null>(null);

  // Measure container width cleanly for responsive 3D Dome scaling across Mobile / Tablet / Desktop
  React.useEffect(() => {
    const updateMetrics = () => {
      const w = stageRef.current?.clientWidth ?? window.innerWidth;
      if (w < 640) {
        setDomeMetrics({ radius: 240, tileW: 156, tileH: 116, ringStep: 122 });
      } else if (w < 1024) {
        setDomeMetrics({ radius: 390, tileW: 210, tileH: 156, ringStep: 162 });
      } else {
        setDomeMetrics({ radius: 520, tileW: 256, tileH: 190, ringStep: 196 });
      }
    };

    updateMetrics();
    window.addEventListener("resize", updateMetrics);
    return () => window.removeEventListener("resize", updateMetrics);
  }, []);

  // Smooth GPU-composited Dome Gallery rotation loop
  React.useEffect(() => {
    let rafId = 0;

    const tick = () => {
      if (!draggingRef.current) {
        if (!hoveredRef.current && lightboxIdx === null) {
          yawRef.current -= 0.14;
        }
        yawRef.current += velYawRef.current;
        velYawRef.current *= 0.93;
        pitchRef.current += (-4 - pitchRef.current) * 0.04;
      }

      if (domeRef.current) {
        domeRef.current.style.transform = `translateZ(-${domeMetrics.radius * 0.35}px) rotateX(${pitchRef.current.toFixed(
          2
        )}deg) rotateY(${yawRef.current.toFixed(2)}deg)`;
      }

      rafId = window.requestAnimationFrame(tick);
    };

    rafId = window.requestAnimationFrame(tick);
    return () => window.cancelAnimationFrame(rafId);
  }, [domeMetrics.radius, lightboxIdx]);

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    draggingRef.current = true;
    dragDistRef.current = 0;
    pointerStartRef.current = { x: e.clientX, y: e.clientY };
    velYawRef.current = 0;
    e.currentTarget.setPointerCapture(e.pointerId);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!draggingRef.current) return;
    const dx = e.clientX - pointerStartRef.current.x;
    const dy = e.clientY - pointerStartRef.current.y;
    pointerStartRef.current = { x: e.clientX, y: e.clientY };
    dragDistRef.current += Math.abs(dx) + Math.abs(dy);

    yawRef.current += dx * 0.24;
    velYawRef.current = dx * 0.14;
    pitchRef.current = Math.max(-16, Math.min(12, pitchRef.current - dy * 0.12));
  };

  const handlePointerUp = () => {
    draggingRef.current = false;
  };

  const nudgeDome = (deltaDeg: number) => {
    velYawRef.current += deltaDeg;
  };

  const activeEntry =
    lightboxIdx !== null ? DOME_ITEMS[lightboxIdx] ?? null : null;

  const stepLightbox = React.useCallback((delta: number) => {
    setLightboxIdx((prev) => {
      if (prev === null || DOME_ITEMS.length === 0) return prev;
      return (prev + delta + DOME_ITEMS.length) % DOME_ITEMS.length;
    });
  }, []);

  React.useEffect(() => {
    if (lightboxIdx === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "ArrowRight") stepLightbox(1);
      if (e.key === "ArrowLeft") stepLightbox(-1);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [lightboxIdx, stepLightbox]);

  return (
    <section
      id="project-archive"
      className="bg-[#FFFAF0] py-20 lg:py-28 border-t border-b border-[#E8E0D4] overflow-hidden"
    >
      <div className="mx-auto max-w-[1380px] px-4 sm:px-8 lg:px-14">
        {/* Clean Editorial Header */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: "some" }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10 lg:mb-14"
        >
          <div className="max-w-3xl">
            <p className="inline-flex items-center gap-2 text-xs sm:text-sm font-bold uppercase tracking-[0.2em] text-[#D97732] mb-3">
              <Layers className="h-4 w-4" aria-hidden="true" />
              Executed Environments
            </p>
            <h2 className="editorial-h2 text-[#20201D]">
              Across Facades, Fleet, Retail & Live Venues.
            </h2>
            <p className="mt-3 text-sm sm:text-base text-[#69665F] leading-relaxed">
              Every build photographed on-site—from 3D illuminated signage and corporate summits to full transit wraps and turnkey pharmacy rollouts.
            </p>
          </div>

          {/* Dome Orbit Controls */}
          <div className="flex items-center gap-2.5 self-start lg:self-end">
            <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.14em] text-[#69665F] mr-1">
              <MoveHorizontal className="h-3.5 w-3.5 text-[#D97732]" />
              Drag to explore dome
            </span>
            <button
              type="button"
              onClick={() => nudgeDome(-3.6)}
              aria-label="Rotate dome left"
              className="inline-flex h-10 w-10 items-center justify-center border border-[#E8E0D4] bg-[#FFFFFF] text-[#20201D] hover:border-[#D97732] hover:text-[#D97732] transition-colors cursor-pointer"
            >
              <ChevronLeft className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={() => nudgeDome(3.6)}
              aria-label="Rotate dome right"
              className="inline-flex h-10 w-10 items-center justify-center border border-[#E8E0D4] bg-[#FFFFFF] text-[#20201D] hover:border-[#D97732] hover:text-[#D97732] transition-colors cursor-pointer"
            >
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>
        </motion.div>
      </div>

      {/* 3D Interactive 15-Image Dome Gallery Stage */}
      <motion.div
        ref={stageRef}
        initial={{ opacity: 0, scale: 0.96 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true, amount: "some" }}
        transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onPointerCancel={handlePointerUp}
        onMouseEnter={() => {
          hoveredRef.current = true;
        }}
        onMouseLeave={() => {
          hoveredRef.current = false;
        }}
        style={{ perspective: "1350px" }}
        className="relative mx-auto h-[460px] sm:h-[580px] lg:h-[680px] w-full max-w-[1440px] cursor-grab active:cursor-grabbing select-none overflow-hidden touch-pan-y"
      >
        {/* Soft vignette edge fades blending smoothly into #FFFAF0 */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 left-0 z-20 w-12 sm:w-28 bg-gradient-to-r from-[#FFFAF0] via-[#FFFAF0]/60 to-transparent"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 right-0 z-20 w-12 sm:w-28 bg-gradient-to-l from-[#FFFAF0] via-[#FFFAF0]/60 to-transparent"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 z-20 h-14 bg-gradient-to-b from-[#FFFAF0] to-transparent"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 z-20 h-14 bg-gradient-to-t from-[#FFFAF0] to-transparent"
        />

        {/* Subtle Dome Horizon Glow */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 h-[340px] w-[340px] sm:h-[520px] sm:w-[520px] rounded-full bg-[radial-gradient(circle,rgba(217,119,50,0.09)_0%,transparent_70%)]"
        />

        {/* Rotating 3D Spherical Dome Container (3 rings × 5 tiles = 15 tiles) */}
        <div className="relative h-full w-full flex items-center justify-center [transform-style:preserve-3d]">
          <div
            ref={domeRef}
            className="relative [transform-style:preserve-3d] will-change-transform"
          >
            {DOME_ITEMS.map((item, idx) => {
              const ringIdx = Math.floor(idx / 5);
              const colIdx = idx % 5;
              const ringOffsetAngle = ringIdx === 1 ? 36 : ringIdx === 2 ? 18 : 0;
              const yawDeg = colIdx * 72 + ringOffsetAngle;
              const pitchDeg = RING_PITCHES[ringIdx] ?? 0;
              const yOffset = (ringIdx - 1) * domeMetrics.ringStep;

              return (
                <button
                  key={item.src}
                  type="button"
                  onClick={() => {
                    if (dragDistRef.current > 8) return;
                    setLightboxIdx(idx);
                  }}
                  aria-label={`${item.headline} (${item.tag})`}
                  style={{
                    width: `${domeMetrics.tileW}px`,
                    height: `${domeMetrics.tileH}px`,
                    marginLeft: `-${domeMetrics.tileW / 2}px`,
                    marginTop: `-${domeMetrics.tileH / 2}px`,
                    transform: `translateY(${yOffset}px) rotateY(${yawDeg}deg) rotateX(${pitchDeg}deg) translateZ(${domeMetrics.radius}px)`,
                  }}
                  className="group absolute left-1/2 top-1/2 overflow-hidden border border-[#E8E0D4] bg-[#24231F] shadow-xl transition-[border-color,box-shadow] duration-300 hover:border-[#D97732] hover:shadow-2xl cursor-pointer focus-visible:outline-2 focus-visible:outline-[#D97732]"
                >
                  <Image
                    src={item.src}
                    alt={item.headline}
                    fill
                    sizes="(max-width: 640px) 160px, (max-width: 1024px) 220px, 260px"
                    draggable={false}
                    className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                  />

                  {/* Discipline tag pill */}
                  <span className="pointer-events-none absolute top-2 left-2 bg-[#20201D]/85 backdrop-blur-xs border border-[#FFFFFF]/15 px-2 py-0.5 text-[9px] font-semibold uppercase tracking-[0.14em] text-[#FFFAF0]">
                    {item.discipline}
                  </span>

                  {/* Clean tag overlay */}
                  <div className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#20201D]/92 via-[#20201D]/55 to-transparent p-2.5 sm:p-3 text-left">
                    <span className="block text-[9px] sm:text-[10px] font-bold uppercase tracking-[0.14em] text-[#D97732] truncate">
                      {item.tag}
                    </span>
                    <span className="block text-[11px] sm:text-xs font-medium text-[#FFFAF0] line-clamp-1">
                      {item.headline}
                    </span>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </motion.div>

      {/* Fullscreen Orientation-Safe Lightbox */}
      <Dialog
        open={Boolean(activeEntry)}
        onOpenChange={(open) => {
          if (!open) setLightboxIdx(null);
        }}
      >
        <DialogContent className="max-w-4xl">
          {activeEntry && (
            <div className="space-y-4">
              <div className="pr-8">
                <div className="flex flex-wrap items-center gap-2 mb-2">
                  <Badge variant="accent">{activeEntry.tag}</Badge>
                  <Badge variant="outline">{activeEntry.discipline}</Badge>
                </div>
                <DialogTitle className="editorial-h3 text-[#20201D]">
                  {activeEntry.headline}
                </DialogTitle>
                <DialogDescription className="text-xs text-[#69665F] mt-1">
                  Executed Build • Aditya Outdoors Portfolio
                </DialogDescription>
              </div>

              <div className="relative flex items-center justify-center bg-[#24231F] border border-[#E8E0D4] min-h-[260px] max-h-[70vh] overflow-hidden p-2">
                <Image
                  src={activeEntry.src}
                  alt={activeEntry.headline}
                  width={activeEntry.width}
                  height={activeEntry.height}
                  sizes="(max-width: 900px) 92vw, 840px"
                  className="max-h-[66vh] w-auto max-w-full object-contain"
                />
              </div>

              <div className="flex items-center justify-between pt-2 border-t border-[#E8E0D4]">
                <button
                  type="button"
                  onClick={() => stepLightbox(-1)}
                  className="inline-flex items-center gap-2 border border-[#E8E0D4] bg-[#FFFFFF] px-4 py-2 text-xs font-semibold uppercase tracking-[0.14em] text-[#20201D] hover:border-[#D97732] hover:text-[#D97732] transition-colors cursor-pointer"
                >
                  <ChevronLeft className="h-4 w-4" />
                  Previous
                </button>
                <button
                  type="button"
                  onClick={() => stepLightbox(1)}
                  className="inline-flex items-center gap-2 border border-[#E8E0D4] bg-[#FFFFFF] px-4 py-2 text-xs font-semibold uppercase tracking-[0.14em] text-[#20201D] hover:border-[#D97732] hover:text-[#D97732] transition-colors cursor-pointer"
                >
                  Next
                  <ChevronRight className="h-4 w-4" />
                </button>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </section>
  );
}
