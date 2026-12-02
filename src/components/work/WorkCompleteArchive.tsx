"use client";

import * as React from "react";
import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  Layers,
  Menu,
  Minus,
  Plus,
  X,
} from "lucide-react";
import { ALL_PROJECT_ASSETS } from "@/lib/project-images";
import { Dialog, DialogContent, DialogDescription, DialogTitle } from "@/components/ui/dialog";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";

interface DomeWorkItem {
  src: string;
  tag: string;
  headline: string;
  discipline: string;
  brief: string;
  width: number;
  height: number;
}

const SELECTED_DOME_SPECS: Array<{
  src: string;
  tag: string;
  headline: string;
  discipline: string;
  brief: string;
}> = [
  {
    src: "/images/projects/3d-signages/tasva.png",
    tag: "Tasva Flagship",
    headline: "Illuminated 3D Storefront & Architectural Fascia",
    discipline: "Signage & Wayfinding",
    brief: "Precision laser-cut dimensional bronze lettering paired with warm architectural facade lighting.",
  },
  {
    src: "/images/projects/dnd/dnd.png",
    tag: "DivyaSree DND",
    headline: "Multi-Bay Glass Facade Architectural Wrap",
    discipline: "Facade & Outdoor OOH",
    brief: "Full-elevation glazed commercial branding spanning multi-storey retail bays.",
  },
  {
    src: "/images/projects/renault/renault-branding-17.jpeg",
    tag: "Renault Duster Launch",
    headline: "Corporate Lounge Wall Mural & Acoustic Trim",
    discipline: "Automotive Environments",
    brief: "High-definition interior campaign graphics integrated seamlessly with acoustic millwork.",
  },
  {
    src: "/images/projects/vehicle-branding/renault-bus-4.jpeg",
    tag: "Renault Fleet",
    headline: "Full-Body Transit Coach Vinyl Wrap",
    discipline: "Transit Media",
    brief: "Weatherproof laminated cast vinyl fleet conversion built for daily highway mileage.",
  },
  {
    src: "/images/projects/corporate-events/corporate-events-12.jpeg",
    tag: "Corporate Events",
    headline: "Convention Promenade & Thematic Venue Staging",
    discipline: "Events & Exhibitions",
    brief: "Turnkey delegate entrance corridor, bespoke props, and illuminated staging installation.",
  },
  {
    src: "/images/projects/euro-grip/eurogrip-stall-1.png",
    tag: "Eurogrip Tyres",
    headline: "Modular Trade Exhibition Pavilion Build",
    discipline: "Exhibitions & Pavilions",
    brief: "Engineered steel-and-graphic trade booth with backlit hero walls and product plinths.",
  },
  {
    src: "/images/projects/3d-signages/ramaiah-hospital-1.jpeg",
    tag: "Ramaiah Hospital",
    headline: "Rooftop Structural Steel Sky-Sign Rigging",
    discipline: "Architectural Rigging",
    brief: "High-elevation structural steel framework and bilingual illuminated rooftop signage.",
  },
  {
    src: "/images/projects/3d-signages/swiggy-insta-mart.jpeg",
    tag: "Swiggy Instamart",
    headline: "3D Acrylic Backlit Dark-Store Fascia",
    discipline: "Signage & Wayfinding",
    brief: "Round-the-clock high-visibility LED acrylic storefront branding executed across hubs.",
  },
  {
    src: "/images/projects/medplus-installation-pictures/04-project-completed.jpg",
    tag: "MedPlus Pharmacy",
    headline: "Turnkey Branch Fascia Conversion & Handover",
    discipline: "Pan-India Store Rollout",
    brief: "End-to-end site survey, ACP cladding, 3D illuminated letters, and verified night handover.",
  },
  {
    src: "/images/projects/neelkanth-gold-diamonds/neelkanth-1.jpeg",
    tag: "Neelkanth Gold & Diamonds",
    headline: "BangleLure Flagship Showroom Entrance Arch",
    discipline: "Luxury Retail",
    brief: "Custom fabricated promotional portal gateway and matching campaign standees.",
  },
  {
    src: "/images/projects/car-mela/car-mela-1.jpeg",
    tag: "Maruti Suzuki",
    headline: "MSME Car Mela Activation & Customer Lounge",
    discipline: "On-Ground Activation",
    brief: "Regional dealership exhibition pavilion featuring entry arches and display canopies.",
  },
  {
    src: "/images/projects/euro-grip/eurogrip-in-shop.png",
    tag: "Eurogrip Retail",
    headline: "Custom In-Shop Point-of-Sale Merchandising",
    discipline: "Retail & BTL Fabrication",
    brief: "Modular point-of-sale tyre display units built for multi-city dealer showrooms.",
  },
  {
    src: "/images/projects/glow-sign-boards/eurogrip-gsb-6.jpeg",
    tag: "Dealer Network",
    headline: "Backlit Glow Sign Board Trade Deployment",
    discipline: "Dealer Trade Branding",
    brief: "Weather-sealed front-lit and backlit retail trade lightboxes installed on-site.",
  },
  {
    src: "/images/projects/3d-signages/aativa-salon.jpeg",
    tag: "Aativa Salon",
    headline: "Dimensional Channel Lettering & Exterior Fascia",
    discipline: "Storefront Branding",
    brief: "Crisp halo-lit bilingual typography mounted cleanly onto architectural aluminum fascia.",
  },
  {
    src: "/images/projects/subway/subway2.jpeg",
    tag: "Subway QSR",
    headline: "Quick-Service Interior Branding & Fascia Rollout",
    discipline: "QSR & Hospitality",
    brief: "Complete retail graphics package combining backlit menus, counter trims, and fascia.",
  },
  {
    src: "/images/projects/3d-signages/berkowits-1.jpeg",
    tag: "Berkowits Clinics",
    headline: "Backlit Acrylic Channel Fascia & Trim",
    discipline: "Signage & Wayfinding",
    brief: "Precision CNC-routed clinic storefront signage engineered for urban visibility.",
  },
  {
    src: "/images/projects/3d-signages/mohith-jewels-diamond.jpeg",
    tag: "Mohith Jewels",
    headline: "Luxury Jewelry Showroom Facade Signage",
    discipline: "Luxury Retail",
    brief: "Refined 3D metallic channel lettering and illuminated showroom crown.",
  },
  {
    src: "/images/projects/3d-signages/jhoomer-29.jpeg",
    tag: "Jhoomer",
    headline: "Bespoke Illuminated Exterior Fascia",
    discipline: "Storefront Branding",
    brief: "Custom-fabricated 3D signage panel mounted cleanly along high-street retail facade.",
  },
  {
    src: "/images/projects/real-estate/whatsapp-image-2026-07-07-at-1-44-11-pm-1.jpeg",
    tag: "Real Estate OOH",
    headline: "Large-Format Township Perimeter Site Hoarding",
    discipline: "OOH Media & Hoardings",
    brief: "Steel-framed highway corridor perimeter wrap built for wind-load durability.",
  },
  {
    src: "/images/projects/corporate-events/corporate-events-14.jpeg",
    tag: "Enterprise Summit",
    headline: "Stage & Environmental Brand Takeover",
    discipline: "Events & Exhibitions",
    brief: "Integrated keynote hall graphics, entrance portals, and architectural lighting.",
  },
  {
    src: "/images/projects/car-mela/car-mela-12.jpeg",
    tag: "Auto Roadshow",
    headline: "Outdoor Dealership Pavilion & Vehicle Display",
    discipline: "On-Ground Activation",
    brief: "High-footfall regional car carnival installation with branded customer lounges.",
  },
  {
    src: "/images/projects/renault/renault-branding-10.jpeg",
    tag: "Renault Facility",
    headline: "Plant Interior Wayfinding & Wall Graphics",
    discipline: "Automotive Environments",
    brief: "Seamless large-format printed wall wraps installed across facility corridors.",
  },
  {
    src: "/images/projects/vehicle-branding/whatsapp-image-2026-07-07-at-1-50-41-pm.jpeg",
    tag: "Mobile Roadshow",
    headline: "Campaign Van Full-Body Livery Conversion",
    discipline: "Transit Media",
    brief: "Turnkey fleet graphics engineered for direct street-level consumer engagement.",
  },
  {
    src: "/images/projects/glow-sign-boards/orientbell-2.jpeg",
    tag: "Orientbell Tiles",
    headline: "Illuminated Showroom Dealer Fascia",
    discipline: "Dealer Trade Branding",
    brief: "High-brightness backlit dealer board fabricated in-house for trade outlets.",
  },
];

const ASSET_DIMENSIONS = new Map(
  ALL_PROJECT_ASSETS.map((a) => [a.src, { width: a.width, height: a.height }])
);

// Guarantees zero duplicate image sources even if expanded later
const DOME_ITEMS: DomeWorkItem[] = Array.from(
  new Map(SELECTED_DOME_SPECS.map((item) => [item.src, item])).values()
).map((spec) => {
  const dims = ASSET_DIMENSIONS.get(spec.src) ?? { width: 1600, height: 1200 };
  return {
    ...spec,
    width: dims.width,
    height: dims.height,
  };
});

// Spherical 3-ring distribution (8 unique tiles per ring = 24 tiles, zero intersect/pierce)
const RING_PITCHES_DESKTOP = [-18, 0, 18] as const;
const RING_PITCHES_MOBILE = [-21, 0, 21] as const;

export function WorkCompleteArchive() {
  const stageRef = React.useRef<HTMLDivElement>(null);
  const domeRef = React.useRef<HTMLDivElement>(null);
  const yawRef = React.useRef(0);
  const pitchRef = React.useRef(-2);
  const velYawRef = React.useRef(0);
  const draggingRef = React.useRef(false);
  const dragDistRef = React.useRef(0);
  const pointerStartRef = React.useRef({ x: 0, y: 0 });
  const hoveredRef = React.useRef(false);

  const [domeMetrics, setDomeMetrics] = React.useState({
    radius: 820,
    pushZ: 520,
    perspective: 1900,
    tileW: 330,
    tileH: 204,
    isMobile: false,
  });
  const [lightboxIdx, setLightboxIdx] = React.useState<number | null>(null);
  const [cardMenuOpen, setCardMenuOpen] = React.useState(false);
  const [zoomScale, setZoomScale] = React.useState(1);

  React.useEffect(() => {
    const updateMetrics = () => {
      const w = stageRef.current?.clientWidth ?? window.innerWidth;
      if (w < 640) {
        setDomeMetrics({
          radius: 390,
          pushZ: 245,
          perspective: 1150,
          tileW: 162,
          tileH: 102,
          isMobile: true,
        });
      } else if (w < 1024) {
        setDomeMetrics({
          radius: 600,
          pushZ: 380,
          perspective: 1550,
          tileW: 242,
          tileH: 150,
          isMobile: false,
        });
      } else {
        setDomeMetrics({
          radius: 820,
          pushZ: 520,
          perspective: 1900,
          tileW: 330,
          tileH: 204,
          isMobile: false,
        });
      }
    };

    updateMetrics();
    window.addEventListener("resize", updateMetrics);
    return () => window.removeEventListener("resize", updateMetrics);
  }, []);

  React.useEffect(() => {
    let rafId = 0;

    const tick = () => {
      if (!draggingRef.current) {
        if (!hoveredRef.current && lightboxIdx === null) {
          yawRef.current -= 0.14;
        }
        yawRef.current += velYawRef.current;
        velYawRef.current *= 0.93;
        pitchRef.current += (-2 - pitchRef.current) * 0.05;
      }

      if (domeRef.current) {
        domeRef.current.style.transform = `translateZ(-${domeMetrics.pushZ}px) rotateX(${pitchRef.current.toFixed(
          2
        )}deg) rotateY(${yawRef.current.toFixed(2)}deg)`;
      }

      rafId = window.requestAnimationFrame(tick);
    };

    rafId = window.requestAnimationFrame(tick);
    return () => window.cancelAnimationFrame(rafId);
  }, [domeMetrics.pushZ, lightboxIdx]);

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

    yawRef.current += dx * 0.22;
    velYawRef.current = dx * 0.14;
    pitchRef.current = Math.max(-14, Math.min(10, pitchRef.current - dy * 0.1));
  };

  const handlePointerUp = () => {
    draggingRef.current = false;
  };

  const nudgeDome = (deltaDeg: number) => {
    velYawRef.current += deltaDeg;
  };

  const openCardPopup = (idx: number) => {
    setLightboxIdx(idx);
    setCardMenuOpen(false);
    setZoomScale(1);
  };

  const closeCardPopup = () => {
    setLightboxIdx(null);
    setCardMenuOpen(false);
    setZoomScale(1);
  };

  const activeEntry =
    lightboxIdx !== null ? DOME_ITEMS[lightboxIdx] ?? null : null;

  const stepLightbox = React.useCallback((delta: number) => {
    setLightboxIdx((prev) => {
      if (prev === null || DOME_ITEMS.length === 0) return prev;
      return (prev + delta + DOME_ITEMS.length) % DOME_ITEMS.length;
    });
    setZoomScale(1);
    setCardMenuOpen(false);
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

  const activeRingPitches = domeMetrics.isMobile
    ? RING_PITCHES_MOBILE
    : RING_PITCHES_DESKTOP;

  return (
    <section
      id="project-archive"
      className="bg-[#FFFAF0] py-16 sm:py-20 lg:py-24 border-t border-b border-[#E8E0D4] overflow-hidden"
    >
      <div className="mx-auto max-w-[1440px] px-4 sm:px-8 lg:px-14">
        {/* Clean Header */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: "some" }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-8 lg:mb-10"
        >
          <div className="max-w-3xl">
            <p className="inline-flex items-center gap-2 text-xs sm:text-sm font-bold uppercase tracking-[0.2em] text-[#D97732] mb-3">
              <Layers className="h-4 w-4" aria-hidden="true" />
              Executed Environments
            </p>
            <h2 className="editorial-h2 text-[#20201D]">
              Across Facades, Fleet, Retail & Live Venues.
            </h2>
          </div>

          <div className="flex items-center gap-2.5 self-start lg:self-end">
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

      {/* Full-Width High-Occupancy 24-Image 3D Dome Gallery Stage (3 rings × 8 unique tiles) */}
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
        style={{ perspective: `${domeMetrics.perspective}px` }}
        className="relative w-full h-[540px] sm:h-[680px] lg:h-[820px] cursor-grab active:cursor-grabbing select-none overflow-hidden touch-pan-y"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 left-0 z-20 w-8 sm:w-20 bg-gradient-to-r from-[#FFFAF0] to-transparent"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 right-0 z-20 w-8 sm:w-20 bg-gradient-to-l from-[#FFFAF0] to-transparent"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 z-20 h-10 bg-gradient-to-b from-[#FFFAF0] to-transparent"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 z-20 h-10 bg-gradient-to-t from-[#FFFAF0] to-transparent"
        />

        <div className="relative h-full w-full flex items-center justify-center [transform-style:preserve-3d]">
          <div
            ref={domeRef}
            className="relative [transform-style:preserve-3d] will-change-transform"
          >
            {DOME_ITEMS.map((item, idx) => {
              const perRing = 8;
              const ringIdx = Math.floor(idx / perRing);
              const colIdx = idx % perRing;
              const ringOffsetAngle = ringIdx === 1 ? 22.5 : ringIdx === 2 ? 11.25 : 0;
              const yawDeg = colIdx * (360 / perRing) + ringOffsetAngle;
              const pitchDeg = activeRingPitches[ringIdx % 3] ?? 0;

              return (
                <button
                  key={item.src}
                  type="button"
                  onClick={() => {
                    if (dragDistRef.current > 8) return;
                    openCardPopup(idx);
                  }}
                  aria-label={`Open project card: ${item.headline}`}
                  style={{
                    width: `${domeMetrics.tileW}px`,
                    height: `${domeMetrics.tileH}px`,
                    marginLeft: `-${domeMetrics.tileW / 2}px`,
                    marginTop: `-${domeMetrics.tileH / 2}px`,
                    backfaceVisibility: "hidden",
                    WebkitBackfaceVisibility: "hidden",
                    transform: `rotateY(${yawDeg}deg) rotateX(${pitchDeg}deg) translateZ(${domeMetrics.radius}px)`,
                  }}
                  className="group absolute left-1/2 top-1/2 overflow-hidden border border-[#E8E0D4] bg-[#24231F] shadow-2xl transition-[border-color,box-shadow] duration-300 hover:border-[#D97732] cursor-pointer focus-visible:outline-2 focus-visible:outline-[#D97732]"
                >
                  <Image
                    src={item.src}
                    alt={item.headline}
                    fill
                    sizes="(max-width: 640px) 200px, (max-width: 1024px) 290px, 380px"
                    draggable={false}
                    className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                  />

                  <span className="pointer-events-none absolute top-2.5 left-2.5 bg-[#20201D]/85 backdrop-blur-xs border border-[#FFFFFF]/15 px-2.5 py-0.5 text-[9px] sm:text-[10px] font-semibold uppercase tracking-[0.14em] text-[#FFFAF0]">
                    {item.discipline}
                  </span>

                  <div className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#20201D]/92 via-[#20201D]/55 to-transparent p-3 sm:p-4 text-left">
                    <span className="block text-[10px] font-bold uppercase tracking-[0.14em] text-[#D97732] truncate">
                      {item.tag}
                    </span>
                    <span className="block text-xs sm:text-sm font-medium text-[#FFFAF0] line-clamp-1">
                      {item.headline}
                    </span>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </motion.div>

      {/* Rich Popup Project Card with Card Menu & Minus/Plus Zoom Controls */}
      <Dialog
        open={Boolean(activeEntry)}
        onOpenChange={(open) => {
          if (!open) closeCardPopup();
        }}
      >
        <DialogContent className="max-w-4xl p-0 overflow-hidden bg-[#FFFAF0]">
          {activeEntry && (
            <motion.div
              key={activeEntry.src}
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
              className="flex flex-col"
            >
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#E8E0D4] bg-[#FFFFFF] px-5 py-4 pr-14">
                <div className="flex flex-wrap items-center gap-2">
                  <Badge variant="accent">{activeEntry.tag}</Badge>
                  <Badge variant="outline">{activeEntry.discipline}</Badge>
                </div>

                <div className="flex items-center gap-2">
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

                  <button
                    type="button"
                    onClick={() => setCardMenuOpen((o) => !o)}
                    aria-expanded={cardMenuOpen}
                    className={cn(
                      "inline-flex items-center gap-1.5 border px-3 py-1.5 text-xs font-semibold uppercase tracking-[0.12em] transition-colors cursor-pointer",
                      cardMenuOpen
                        ? "border-[#D97732] bg-[#D97732] text-[#FFFFFF]"
                        : "border-[#E8E0D4] bg-[#FFFAF0] text-[#20201D] hover:border-[#D97732]"
                    )}
                  >
                    {cardMenuOpen ? (
                      <X className="h-3.5 w-3.5" />
                    ) : (
                      <Menu className="h-3.5 w-3.5" />
                    )}
                    <span>Menu</span>
                  </button>
                </div>
              </div>

              <div className="relative flex items-center justify-center bg-[#24231F] min-h-[260px] h-[46vh] sm:h-[52vh] overflow-hidden p-3">
                <div
                  className="relative w-full h-full flex items-center justify-center transition-transform duration-300 ease-out"
                  style={{ transform: `scale(${zoomScale})` }}
                >
                  <Image
                    src={activeEntry.src}
                    alt={activeEntry.headline}
                    width={activeEntry.width}
                    height={activeEntry.height}
                    sizes="(max-width: 900px) 92vw, 840px"
                    className="max-h-full w-auto max-w-full object-contain"
                  />
                </div>

                <AnimatePresence>
                  {cardMenuOpen && (
                    <motion.div
                      initial={{ opacity: 0, x: 24 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: 24 }}
                      transition={{ duration: 0.22 }}
                      className="absolute inset-y-0 right-0 z-20 w-72 sm:w-80 bg-[#FFFAF0] border-l border-[#E8E0D4] shadow-2xl flex flex-col"
                    >
                      <div className="px-4 py-3 border-b border-[#E8E0D4] flex items-center justify-between">
                        <span className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#D97732]">
                          Project Index ({DOME_ITEMS.length})
                        </span>
                        <button
                          type="button"
                          onClick={() => setCardMenuOpen(false)}
                          aria-label="Close card menu"
                          className="text-xs font-semibold text-[#69665F] hover:text-[#20201D] cursor-pointer"
                        >
                          Close
                        </button>
                      </div>
                      <div className="flex-1 overflow-y-auto divide-y divide-[#E8E0D4]/70">
                        {DOME_ITEMS.map((item, idx) => {
                          const isCurrent = idx === lightboxIdx;
                          return (
                            <button
                              key={item.src}
                              type="button"
                              onClick={() => openCardPopup(idx)}
                              className={cn(
                                "w-full px-4 py-3 text-left transition-colors cursor-pointer",
                                isCurrent
                                  ? "bg-[#FFFFFF] border-l-2 border-l-[#D97732]"
                                  : "hover:bg-[#FFFFFF]/70"
                              )}
                            >
                              <span className="block text-[10px] font-bold uppercase tracking-[0.14em] text-[#D97732]">
                                {String(idx + 1).padStart(2, "0")} • {item.tag}
                              </span>
                              <span className="block text-xs font-semibold text-[#20201D] mt-0.5 line-clamp-1">
                                {item.headline}
                              </span>
                            </button>
                          );
                        })}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              <div className="p-5 sm:p-6 space-y-4">
                <div>
                  <DialogTitle className="editorial-h3 text-[#20201D]">
                    {activeEntry.headline}
                  </DialogTitle>
                  <DialogDescription className="text-sm text-[#69665F] mt-1.5 leading-relaxed">
                    {activeEntry.brief}
                  </DialogDescription>
                </div>

                <div className="flex flex-wrap items-center justify-between gap-3 pt-3 border-t border-[#E8E0D4]">
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => stepLightbox(-1)}
                      className="inline-flex items-center gap-1.5 border border-[#E8E0D4] bg-[#FFFFFF] px-3.5 py-2 text-xs font-semibold uppercase tracking-[0.14em] text-[#20201D] hover:border-[#D97732] hover:text-[#D97732] transition-colors cursor-pointer"
                    >
                      <ChevronLeft className="h-4 w-4" />
                      Prev
                    </button>
                    <span className="text-xs font-semibold tabular-nums text-[#69665F] px-2">
                      {String((lightboxIdx ?? 0) + 1).padStart(2, "0")} /{" "}
                      {DOME_ITEMS.length}
                    </span>
                    <button
                      type="button"
                      onClick={() => stepLightbox(1)}
                      className="inline-flex items-center gap-1.5 border border-[#E8E0D4] bg-[#FFFFFF] px-3.5 py-2 text-xs font-semibold uppercase tracking-[0.14em] text-[#20201D] hover:border-[#D97732] hover:text-[#D97732] transition-colors cursor-pointer"
                    >
                      Next
                      <ChevronRight className="h-4 w-4" />
                    </button>
                  </div>

                  <Link
                    href="/contact"
                    className="group inline-flex items-center gap-2 bg-[#D97732] px-4 py-2 text-xs font-semibold uppercase tracking-[0.14em] text-[#FFFFFF] hover:bg-[#c56726] transition-colors"
                  >
                    <span>Discuss Similar Brief</span>
                    <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
                  </Link>
                </div>
              </div>
            </motion.div>
          )}
        </DialogContent>
      </Dialog>
    </section>
  );
}
