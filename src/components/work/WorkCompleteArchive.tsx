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
  filterGroup: "Signage & Retail" | "Corporate Events" | "Automotive & Fleet" | "Outdoor & Hoardings";
  width: number;
  height: number;
  orientation: "portrait" | "landscape";
}

const SELECTED_DOME_SPECS: Array<{
  src: string;
  tag: string;
  headline: string;
  discipline: string;
  brief: string;
}> = [
  {
    src: "/images/projects/3d-signages/whatsapp-image-2026-07-07-at-3-12-39-pm-2.jpeg",
    tag: "Signage Solutions",
    headline: "Signage Solutions — Illuminated 3D Channel Letters",
    discipline: "Portfolio · Signage",
    brief: "3D illuminated signage and storefront branding across retail, hospitality and F&B categories.",
  },
  {
    src: "/images/projects/3d-signages/whatsapp-image-2026-07-07-at-3-12-40-pm.jpeg",
    tag: "Signage Solutions",
    headline: "Signage Solutions — Exterior Fascia Build",
    discipline: "Portfolio · Signage",
    brief: "3D illuminated signage and storefront branding across retail, hospitality and F&B categories.",
  },
  {
    src: "/images/projects/car-mela/car-mela-15.jpeg",
    tag: "Maruti Suzuki — Car Mela",
    headline: "Maruti Suzuki — Car Mela Activation",
    discipline: "Automotive · Dealer Activation",
    brief: "Dealership-led on-ground activation — entrance branding, customer lounges and display zones.",
  },
  {
    src: "/images/projects/car-mela/car-mela-16.jpeg",
    tag: "Maruti Suzuki — Car Mela",
    headline: "Maruti Suzuki — Car Mela & Roadshow",
    discipline: "Automotive · Dealer Activation",
    brief: "Red-carpet vehicle display and branded booths driving footfall and test drives on-ground.",
  },
  {
    src: "/images/projects/car-mela/car-mela-17.jpeg",
    tag: "Maruti Suzuki — Car Mela",
    headline: "Maruti Suzuki — Customer Zone",
    discipline: "Automotive · Dealer Activation",
    brief: "Dealership-led on-ground activation — entrance branding, customer lounges and display zones.",
  },
  {
    src: "/images/projects/car-mela/car-mela-2.jpeg",
    tag: "Maruti Suzuki — Car Mela",
    headline: "Maruti Suzuki — Showfloor Branding",
    discipline: "Automotive · Dealer Activation",
    brief: "Dealership-led on-ground activation — entrance branding, customer lounges and display zones.",
  },
  {
    src: "/images/projects/corporate-events/corporate-events-10.jpeg",
    tag: "Corporate Events & Conferences I",
    headline: "Corporate Events & Conferences I",
    discipline: "Portfolio · Corporate",
    brief: "Stage production, LED experiences and premium décor for large-scale corporate gatherings.",
  },
  {
    src: "/images/projects/corporate-events/corporate-events-11.jpeg",
    tag: "Corporate Events & Conferences I",
    headline: "Corporate Events & Conferences I — Stage Panorama",
    discipline: "Portfolio · Corporate",
    brief: "Stage production, LED experiences and premium décor for large-scale corporate gatherings.",
  },
  {
    src: "/images/projects/corporate-events/corporate-events-7.jpeg",
    tag: "Corporate Events & Conferences II",
    headline: "Corporate Events & Conferences II",
    discipline: "Portfolio · Corporate",
    brief: "Traditional and contemporary décor elements crafted for award nights and delegate experiences.",
  },
  {
    src: "/images/projects/corporate-events/corporate-events-8.jpeg",
    tag: "Corporate Events & Conferences II",
    headline: "Corporate Events & Conferences II — Venue Staging",
    discipline: "Portfolio · Corporate",
    brief: "Traditional and contemporary décor elements crafted for award nights and delegate experiences.",
  },
  {
    src: "/images/projects/dnd/whatsapp-image-2026-07-07-at-1-30-49-pm-1.jpeg",
    tag: "Outdoor Branding & Large-Format Fabrication",
    headline: "Outdoor Branding & Large-Format Fabrication",
    discipline: "Portfolio · Outdoor",
    brief: "Site hoardings, façade wraps and architectural-scale branding for real estate and commercial projects.",
  },
  {
    src: "/images/projects/dnd/whatsapp-image-2026-07-07-at-1-30-50-pm-1.jpeg",
    tag: "Outdoor Branding & Large-Format Fabrication",
    headline: "Outdoor Branding & Large-Format Fabrication — Elevation",
    discipline: "Portfolio · Outdoor",
    brief: "Site hoardings, façade wraps and architectural-scale branding for real estate and commercial projects.",
  },
  {
    src: "/images/projects/dnd/whatsapp-image-2026-07-07-at-1-43-34-pm.jpeg",
    tag: "Outdoor Branding & Large-Format Fabrication",
    headline: "Outdoor Branding & Large-Format Fabrication — Campus",
    discipline: "Portfolio · Outdoor",
    brief: "Site hoardings, façade wraps and architectural-scale branding for real estate and commercial projects.",
  },
  {
    src: "/images/projects/glow-sign-boards/eurogrip-gsb-3.jpeg",
    tag: "Eurogrip — Tyre Brand Experience",
    headline: "Eurogrip — Illuminated Dealer GSB",
    discipline: "Automotive · Brand Experience Centre",
    brief: "In-office and in-shop brand environments built for a leading two-wheeler tyre specialist.",
  },
  {
    src: "/images/projects/glow-sign-boards/eurogrip-gsb-4.jpeg",
    tag: "Eurogrip — Tyre Brand Experience",
    headline: "Eurogrip — Storefront Glow Sign Board",
    discipline: "Automotive · Brand Experience Centre",
    brief: "In-office and in-shop brand environments built for a leading two-wheeler tyre specialist.",
  },
  {
    src: "/images/projects/glow-sign-boards/eurogrip-gsb-5.jpeg",
    tag: "Eurogrip — Tyre Brand Experience",
    headline: "Eurogrip — Retail Fascia Rollout",
    discipline: "Automotive · Brand Experience Centre",
    brief: "In-office and in-shop brand environments built for a leading two-wheeler tyre specialist.",
  },
  {
    src: "/images/projects/medplus-installation-pictures/3.jpeg",
    tag: "MedPlus — Store Signage’s",
    headline: "MedPlus — Store Signage’s",
    discipline: "Retail & Pharmacy · Signage",
    brief: "Illuminated 3D storefront signage with bilingual Kannada-English branding, designed and installed for round-the-clock shopfront visibility.",
  },
  {
    src: "/images/projects/medplus-installation-pictures/4.jpeg",
    tag: "MedPlus — Store Signage’s",
    headline: "MedPlus — Illuminated Branch Fascia",
    discipline: "Retail & Pharmacy · Signage",
    brief: "Illuminated 3D storefront signage with bilingual Kannada-English branding, designed and installed for round-the-clock shopfront visibility.",
  },
  {
    src: "/images/projects/neelkanth-gold-diamonds/neelkanth-6.jpeg",
    tag: "Exhibition, Fabrication & Retail Branding",
    headline: "Exhibition, Fabrication & Retail Branding — Neelkanth",
    discipline: "Portfolio · Exhibition & Retail",
    brief: "Entrance structures and storefront branding for premium retail environments.",
  },
  {
    src: "/images/projects/real-estate/whatsapp-image-2026-07-07-at-1-50-36-pm-1.jpeg",
    tag: "Outdoor Branding & Large-Format Fabrication",
    headline: "Outdoor Branding — Real Estate Corridor Hoarding",
    discipline: "Portfolio · Outdoor",
    brief: "Site hoardings, façade wraps and architectural-scale branding for real estate and commercial projects.",
  },
  {
    src: "/images/projects/renault/renault-brading-7.jpeg",
    tag: "Renault Duster — Corporate Office Launch",
    headline: "Renault Duster — Corporate Office Launch",
    discipline: "Automotive · Dealership Branding",
    brief: "Large-format wall murals, reception branding and workstation graphics for the Duster relaunch.",
  },
  {
    src: "/images/projects/renault/renault-brading-8.jpeg",
    tag: "Renault Duster — Corporate Office Launch",
    headline: "Renault Duster — Reception & Wall Branding",
    discipline: "Automotive · Dealership Branding",
    brief: "Large-format wall murals, reception branding and workstation graphics for the Duster relaunch.",
  },
  {
    src: "/images/projects/vehicle-branding/renault-bus-6.jpeg",
    tag: "Fleet & Vehicle Branding",
    headline: "Fleet & Vehicle Branding — Mobile Studio",
    discipline: "Automotive · Fleet Branding",
    brief: "Full vehicle wraps and mobile studio units — brand visibility that travels with the business.",
  },
  {
    src: "/images/projects/vehicle-branding/whatsapp-image-2026-07-07-at-1-51-08-pm-1.jpeg",
    tag: "Roadshows & Mobile Branding",
    headline: "Roadshows & Mobile Branding — Display Fleet",
    discipline: "Portfolio · On-Ground",
    brief: "Branded mobile units and custom-fabricated display vehicles taking brand experiences directly to consumers.",
  },
];

const EXTENDED_ARCHIVE_SRCS: readonly string[] = [
  "/images/projects/3d-signages/whatsapp-image-2026-07-07-at-3-12-03-pm-1.jpeg",
  "/images/projects/3d-signages/whatsapp-image-2026-07-07-at-3-12-17-pm-2.jpeg",
  "/images/projects/3d-signages/whatsapp-image-2026-07-07-at-3-12-34-pm.jpeg",
  "/images/projects/3d-signages/whatsapp-image-2026-07-07-at-3-12-36-pm.jpeg",
  "/images/projects/3d-signages/whatsapp-image-2026-07-07-at-3-12-39-pm.jpeg",
  "/images/projects/3d-signages/whatsapp-image-2026-07-07-at-3-12-44-pm.jpeg",
  "/images/projects/car-mela/car-mela-18.jpeg",
  "/images/projects/car-mela/car-mela-19.jpeg",
  "/images/projects/car-mela/car-mela-20.jpeg",
  "/images/projects/car-mela/car-mela-21.jpeg",
  "/images/projects/car-mela/car-mela-22.jpeg",
  "/images/projects/car-mela/car-mela-23.jpeg",
  "/images/projects/car-mela/car-mela-24.jpeg",
  "/images/projects/car-mela/car-mela-25.jpeg",
  "/images/projects/car-mela/car-mela-26.jpeg",
  "/images/projects/car-mela/car-mela-27.jpeg",
  "/images/projects/car-mela/car-mela-28.jpeg",
  "/images/projects/car-mela/car-mela-29.jpeg",
  "/images/projects/car-mela/car-mela-3.jpeg",
  "/images/projects/car-mela/car-mela-30.jpeg",
  "/images/projects/car-mela/car-mela-31.jpeg",
  "/images/projects/car-mela/car-mela-32.jpeg",
  "/images/projects/car-mela/car-mela-33.jpeg",
  "/images/projects/car-mela/car-mela-5.jpeg",
  "/images/projects/car-mela/car-mela-6.jpeg",
  "/images/projects/car-mela/car-mela-7.jpeg",
  "/images/projects/car-mela/car-mela-8.jpeg",
  "/images/projects/car-mela/car-mela-9.jpeg",
  "/images/projects/corporate-events/corporate-events-16.jpeg",
  "/images/projects/corporate-events/corporate-events-17.jpeg",
  "/images/projects/corporate-events/corporate-events-18.jpeg",
  "/images/projects/corporate-events/corporate-events-2.jpeg",
  "/images/projects/corporate-events/corporate-events-22.jpeg",
  "/images/projects/corporate-events/corporate-events-23.jpeg",
  "/images/projects/corporate-events/corporate-events-24.jpeg",
  "/images/projects/corporate-events/corporate-events-4.jpeg",
  "/images/projects/corporate-events/corporate-events-5.jpeg",
  "/images/projects/corporate-events/corporate-events-9.jpeg",
  "/images/projects/dnd/whatsapp-image-2026-07-07-at-1-30-52-pm-1.jpeg",
  "/images/projects/dnd/whatsapp-image-2026-07-07-at-1-30-52-pm-2.jpeg",
  "/images/projects/dnd/whatsapp-image-2026-07-07-at-1-30-52-pm-3.jpeg",
  "/images/projects/dnd/whatsapp-image-2026-07-07-at-1-30-55-pm-1.jpeg",
  "/images/projects/dnd/whatsapp-image-2026-07-07-at-1-30-55-pm-2.jpeg",
  "/images/projects/dnd/whatsapp-image-2026-07-07-at-1-30-56-pm.jpeg",
  "/images/projects/dnd/whatsapp-image-2026-07-07-at-1-31-08-pm-1.jpeg",
  "/images/projects/dnd/whatsapp-image-2026-07-07-at-1-31-08-pm-2.jpeg",
  "/images/projects/dnd/whatsapp-image-2026-07-07-at-1-31-08-pm.jpeg",
  "/images/projects/dnd/whatsapp-image-2026-07-07-at-1-31-09-pm.jpeg",
  "/images/projects/dnd/whatsapp-image-2026-07-07-at-1-35-14-pm-1.jpeg",
  "/images/projects/dnd/whatsapp-image-2026-07-07-at-1-35-14-pm.jpeg",
  "/images/projects/dnd/whatsapp-image-2026-07-07-at-1-37-58-pm.jpeg",
  "/images/projects/dnd/whatsapp-image-2026-07-07-at-1-37-59-pm.jpeg",
  "/images/projects/dnd/whatsapp-image-2026-07-07-at-1-41-05-pm-2.jpeg",
  "/images/projects/dnd/whatsapp-image-2026-07-07-at-1-41-05-pm.jpeg",
  "/images/projects/dnd/whatsapp-image-2026-07-07-at-1-43-33-pm.jpeg",
  "/images/projects/glow-sign-boards/eurogrip-gsb-8.jpeg",
  "/images/projects/glow-sign-boards/eurogrip-gsb-9.jpeg",
  "/images/projects/medplus-installation-pictures/5.jpeg",
  "/images/projects/medplus-installation-pictures/6.jpeg",
  "/images/projects/real-estate/whatsapp-image-2026-07-07-at-1-50-36-pm-3.jpeg",
  "/images/projects/real-estate/whatsapp-image-2026-07-07-at-1-50-36-pm.jpeg",
  "/images/projects/real-estate/whatsapp-image-2026-07-07-at-1-50-40-pm.jpeg",
  "/images/projects/real-estate/whatsapp-image-2026-07-07-at-1-50-44-pm.jpeg",
  "/images/projects/real-estate/whatsapp-image-2026-07-07-at-1-50-45-pm.jpeg",
  "/images/projects/real-estate/whatsapp-image-2026-07-07-at-1-50-47-pm-1.jpeg",
  "/images/projects/real-estate/whatsapp-image-2026-07-07-at-1-50-47-pm.jpeg",
  "/images/projects/renault/renault-branding-15.jpeg",
  "/images/projects/vehicle-branding/renault-bus-3.jpeg",
  "/images/projects/vehicle-branding/whatsapp-image-2026-07-07-at-1-51-08-pm-2.jpeg",
  "/images/projects/vehicle-branding/whatsapp-image-2026-07-07-at-1-51-09-pm.jpeg",
];

function metaForFolderSlug(slug: string): Pick<
  DomeWorkItem,
  "tag" | "headline" | "discipline" | "brief" | "filterGroup"
> {
  switch (slug) {
    case "3d-signages":
      return {
        tag: "Signage Solutions",
        headline: "Signage Solutions — 3D Illuminated Storefront",
        discipline: "Portfolio · Signage",
        brief: "3D illuminated signage and storefront branding across retail, hospitality and F&B categories.",
        filterGroup: "Signage & Retail",
      };
    case "glow-sign-boards":
      return {
        tag: "Eurogrip — Tyre Brand Experience",
        headline: "Eurogrip — Illuminated Dealer Glow Sign",
        discipline: "Automotive · Brand Experience Centre",
        brief: "In-office and in-shop brand environments built for a leading two-wheeler tyre specialist.",
        filterGroup: "Signage & Retail",
      };
    case "medplus-installation-pictures":
      return {
        tag: "MedPlus — Store Signage’s",
        headline: "MedPlus — Store Signage’s",
        discipline: "Retail & Pharmacy · Signage",
        brief: "Illuminated 3D storefront signage with bilingual Kannada-English branding, designed and installed for round-the-clock shopfront visibility.",
        filterGroup: "Signage & Retail",
      };
    case "neelkanth-gold-diamonds":
      return {
        tag: "Exhibition, Fabrication & Retail Branding",
        headline: "Exhibition, Fabrication & Retail Branding",
        discipline: "Portfolio · Exhibition & Retail",
        brief: "Entrance structures and storefront branding for premium retail environments.",
        filterGroup: "Signage & Retail",
      };
    case "car-mela":
      return {
        tag: "Maruti Suzuki — Car Mela",
        headline: "Maruti Suzuki — Car Mela & Roadshow",
        discipline: "Automotive · Dealer Activation",
        brief: "Dealership-led on-ground activation — entrance branding, customer lounges and display zones.",
        filterGroup: "Automotive & Fleet",
      };
    case "renault":
      return {
        tag: "Renault Duster — Corporate Office Launch",
        headline: "Renault Duster — Corporate Office Launch",
        discipline: "Automotive · Dealership Branding",
        brief: "Large-format wall murals, reception branding and workstation graphics for the Duster relaunch.",
        filterGroup: "Automotive & Fleet",
      };
    case "vehicle-branding":
      return {
        tag: "Fleet & Vehicle Branding",
        headline: "Fleet & Vehicle Branding & Roadshows",
        discipline: "Automotive · Fleet Branding",
        brief: "Full vehicle wraps and mobile studio units — brand visibility that travels with the business.",
        filterGroup: "Automotive & Fleet",
      };
    case "corporate-events":
      return {
        tag: "Corporate Events & Conferences",
        headline: "Corporate Events & Conferences",
        discipline: "Portfolio · Corporate",
        brief: "Stage production, LED experiences and traditional or contemporary décor elements for large-scale gatherings.",
        filterGroup: "Corporate Events",
      };
    default:
      return {
        tag: "Outdoor Branding & Large-Format Fabrication",
        headline: "Outdoor Branding & Large-Format Fabrication",
        discipline: "Portfolio · Outdoor",
        brief: "Site hoardings, façade wraps and architectural-scale branding for real estate and commercial projects.",
        filterGroup: "Outdoor & Hoardings",
      };
  }
}

const ASSET_BY_SRC = new Map(ALL_PROJECT_ASSETS.map((a) => [a.src, a]));

const DOME_ITEMS: DomeWorkItem[] = Array.from(
  new Map(SELECTED_DOME_SPECS.map((item) => [item.src, item])).values()
).map((spec) => {
  const asset = ASSET_BY_SRC.get(spec.src);
  const meta = metaForFolderSlug(asset?.folderSlug ?? "3d-signages");
  return {
    ...spec,
    filterGroup: meta.filterGroup,
    width: asset?.width ?? 1600,
    height: asset?.height ?? 1200,
    orientation: asset?.orientation ?? "landscape",
  };
});

const EXTENDED_ARCHIVE_ITEMS: DomeWorkItem[] = EXTENDED_ARCHIVE_SRCS.map((src) => {
  const asset = ASSET_BY_SRC.get(src);
  const meta = metaForFolderSlug(asset?.folderSlug ?? "outdoor");
  return {
    src,
    tag: meta.tag,
    headline: meta.headline,
    discipline: meta.discipline,
    brief: meta.brief,
    filterGroup: meta.filterGroup,
    width: asset?.width ?? 1600,
    height: asset?.height ?? 1200,
    orientation: asset?.orientation ?? "landscape",
  };
});

const ALL_SHOWCASE_ITEMS: DomeWorkItem[] = [...DOME_ITEMS, ...EXTENDED_ARCHIVE_ITEMS];

const ARCHIVE_FILTERS = [
  "All",
  "Signage & Retail",
  "Corporate Events",
  "Automotive & Fleet",
  "Outdoor & Hoardings",
] as const;

type ArchiveFilter = (typeof ARCHIVE_FILTERS)[number];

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
  const [archiveFilter, setArchiveFilter] = React.useState<ArchiveFilter>("All");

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
    lightboxIdx !== null ? ALL_SHOWCASE_ITEMS[lightboxIdx] ?? null : null;

  const stepLightbox = React.useCallback((delta: number) => {
    setLightboxIdx((prev) => {
      if (prev === null || ALL_SHOWCASE_ITEMS.length === 0) return prev;
      return (prev + delta + ALL_SHOWCASE_ITEMS.length) % ALL_SHOWCASE_ITEMS.length;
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
                    priority={idx < 12}
                    loading="eager"
                    decoding="async"
                    quality={75}
                    sizes="(max-width: 640px) 160px, 320px"
                    draggable={false}
                    className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                  />

                  {/* Single necessary borderless tagline */}
                  <div className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#20201D]/88 via-[#20201D]/40 to-transparent p-3 sm:p-4 text-left">
                    <span className="block text-[11px] sm:text-xs font-semibold tracking-[0.06em] text-[#FFFAF0] truncate">
                      {item.tag}
                    </span>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </motion.div>

      {/* Extended Executed Builds Masonry Gallery — Remaining Unique Project Photos */}
      <div className="mx-auto max-w-[1440px] px-4 sm:px-8 lg:px-14 mt-14 sm:mt-20 pt-12 border-t border-[#E8E0D4]">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#D97732] mb-2">
              COMPLETE EXECUTION ARCHIVE
            </p>
            <h3 className="editorial-h3 text-[#20201D]">
              Additional Pan-India Installs &amp; Site Documentation
            </h3>
          </div>

          <div className="flex flex-wrap gap-2">
            {ARCHIVE_FILTERS.map((group) => {
              const active = archiveFilter === group;
              return (
                <button
                  key={group}
                  type="button"
                  onClick={() => setArchiveFilter(group)}
                  className={cn(
                    "px-3.5 py-2 text-xs font-semibold uppercase tracking-[0.12em] border transition-colors cursor-pointer",
                    active
                      ? "bg-[#D97732] text-[#FFFFFF] border-[#D97732]"
                      : "bg-[#FFFFFF] text-[#20201D] border-[#E8E0D4] hover:border-[#D97732]"
                  )}
                >
                  {group}
                </button>
              );
            })}
          </div>
        </div>

        <div className="columns-2 sm:columns-3 lg:columns-4 xl:columns-5 gap-4 space-y-4">
          {EXTENDED_ARCHIVE_ITEMS.map((item, extIdx) => {
            if (archiveFilter !== "All" && item.filterGroup !== archiveFilter) {
              return null;
            }
            const globalIdx = DOME_ITEMS.length + extIdx;
            return (
              <button
                key={item.src}
                type="button"
                onClick={() => openCardPopup(globalIdx)}
                aria-label={`View photo: ${item.headline}`}
                style={{ aspectRatio: `${item.width} / ${item.height}` }}
                className="group relative block w-full break-inside-avoid overflow-hidden border border-[#E8E0D4] bg-[#24231F] text-left transition-colors duration-300 hover:border-[#D97732] cursor-pointer focus-visible:outline-2 focus-visible:outline-[#D97732]"
              >
                <Image
                  src={item.src}
                  alt={item.headline}
                  fill
                  loading="eager"
                  decoding="async"
                  quality={75}
                  sizes="(max-width: 640px) 160px, 320px"
                  className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                />
                <div className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#20201D]/85 via-[#20201D]/30 to-transparent p-2.5 sm:p-3 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <span className="block text-[10px] sm:text-[11px] font-semibold tracking-[0.06em] text-[#FFFAF0] truncate">
                    {item.tag}
                  </span>
                </div>
              </button>
            );
          })}
        </div>
      </div>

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
                          Project Index ({ALL_SHOWCASE_ITEMS.length})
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
                        {ALL_SHOWCASE_ITEMS.map((item, idx) => {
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
                      {ALL_SHOWCASE_ITEMS.length}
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
