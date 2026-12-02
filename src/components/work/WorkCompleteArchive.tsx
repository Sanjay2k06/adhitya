"use client";

import * as React from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { ChevronLeft, ChevronRight, Layers } from "lucide-react";
import {
  ALL_PROJECT_ASSETS,
  type ProjectAsset,
} from "@/lib/project-images";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogTitle,
} from "@/components/ui/dialog";
import { Badge } from "@/components/ui/badge";

interface CuratedMeta {
  tag: string;
  headline: string;
  discipline: string;
}

const KNOWN_BRAND_MATCHES: Array<[RegExp, string]> = [
  [/aativa/i, "Aativa Salon — 3D Channel Lettering"],
  [/berkowits/i, "Berkowits — Illuminated Storefront Fascia"],
  [/jhoomer/i, "Jhoomer — Bespoke Exterior Signage"],
  [/mohith/i, "Mohith Jewels — Architectural Facade Crown"],
  [/chicken/i, "My Chicken & More — Retail Storefront Sign"],
  [/adiga/i, "Namma Adiga's — Illuminated 3D Signage"],
  [/nova life/i, "Nova Life Hospital — Medical Pylon & Fascia"],
  [/ramaiah/i, "Ramaiah Hospital — Rooftop Sky-Sign Rigging"],
  [/swiggy/i, "Swiggy Instamart — Dark-Store Illuminated Fascia"],
  [/tasva/i, "Tasva — Flagship Boutique 3D Elevation"],
  [/v-care|mediscon/i, "V-Care Hospital — Exterior Facade Signage"],
  [/orientbell/i, "Orientbell — Illuminated Dealer Lightbox"],
  [/eurogrip.*gsb/i, "Eurogrip — Dealer Network Glow Sign Board"],
  [/euro.*stall/i, "Eurogrip — Modular Trade Exhibition Stall"],
  [/euro.*shop/i, "Eurogrip — In-Shop Merchandising Rack"],
  [/before.*condition/i, "MedPlus — Pre-Conversion Site Survey"],
  [/work.*progress|during.*work/i, "MedPlus — On-Site Structural Mounting"],
  [/project.*completed/i, "MedPlus — Completed Illuminated Storefront"],
  [/branch.*activation/i, "MedPlus — Pharmacy Branch Facade Activation"],
  [/campaign.*visibility/i, "MedPlus — Night Illumination & Visibility Check"],
  [/subway/i, "Subway — Quick-Service Retail Fascia Rollout"],
  [/neelkanth/i, "Neelkanth Gold & Diamonds — Showroom Branding"],
  [/renault.*bus/i, "Renault — Full-Body Commercial Fleet Wrap"],
];

const FOLDER_DEFAULTS: Record<
  string,
  { tag: string; headlines: string[]; discipline: string }
> = {
  "3d-signages": {
    tag: "3D Illuminated Signage",
    headlines: [
      "Precision CNC Channel Lettering",
      "Backlit Acrylic & Metal Facade",
      "Custom Exterior Wayfinding Crown",
      "Commercial Storefront Elevation",
    ],
    discipline: "Signage & Wayfinding",
  },
  "car-mela": {
    tag: "Maruti Suzuki • Car Mela",
    headlines: [
      "On-Ground Automotive Pavilion",
      "Customer Activation Canopy & Lounge",
      "Dealership Display Zone & Entry Arch",
      "Regional Auto Roadshow Environment",
    ],
    discipline: "On-Ground Activation",
  },
  "corporate-events": {
    tag: "Corporate Events",
    headlines: [
      "Convention Stage & Audio-Visual Setup",
      "Delegate Corridor & Thematic Staging",
      "Enterprise Leadership Summit Production",
      "Custom Event Décor & Spatial Illumination",
    ],
    discipline: "Events & Exhibitions",
  },
  dnd: {
    tag: "DivyaSree DND • Architectural Wrap",
    headlines: [
      "Multi-Bay Glass Facade Branding",
      "Commercial District Exterior Hoarding",
      "Retail Promenade Graphics & Wayfinding",
      "Structural Perimeter Elevation Wrap",
    ],
    discipline: "Facade & Outdoor OOH",
  },
  "euro-grip": {
    tag: "Eurogrip • Retail & Expo",
    headlines: [
      "In-Shop Tyre Merchandising Display",
      "Custom Trade Exhibition Pavilion",
      "Point-of-Sale Display Fabrication",
    ],
    discipline: "Retail & BTL Fabrication",
  },
  "glow-sign-boards": {
    tag: "Glow Sign Boards",
    headlines: [
      "Backlit Dealer Network Fascia",
      "High-Luminance Trade Outlet Lightbox",
      "Weatherproof Retail GSB Installation",
    ],
    discipline: "Dealer Trade Branding",
  },
  "medplus-installation-pictures": {
    tag: "MedPlus • Retail Rollout",
    headlines: [
      "3D Illuminated Pharmacy Storefront",
      "Multi-City Branch Fascia Conversion",
      "Steel Frame & Backlit Box Mounting",
      "Turnkey Retail Elevation Handover",
    ],
    discipline: "Pan-India Store Rollout",
  },
  "neelkanth-gold-diamonds": {
    tag: "Neelkanth Gold & Diamonds",
    headlines: [
      "BangleLure Flagship Entrance Archway",
      "Showroom Exterior Campaign Branding",
      "Premium Retail Welcome Totem",
    ],
    discipline: "Jewelry & Luxury Retail",
  },
  "real-estate": {
    tag: "Real Estate Outdoor Media",
    headlines: [
      "Large-Format Perimeter Site Hoarding",
      "Township Gateway & Project Branding",
      "Highway Corridor Outdoor Display",
      "Structural Steel Project Boundary Wrap",
    ],
    discipline: "OOH Media & Hoardings",
  },
  renault: {
    tag: "Renault • Facility & Launch",
    headlines: [
      "Duster Launch Corporate Wall Mural",
      "Workbay & Cafeteria Interior Branding",
      "Acoustic Lounge Graphic Installation",
      "Full-Elevation Showroom Wall Vinyl",
    ],
    discipline: "Automotive Environments",
  },
  subway: {
    tag: "Subway • QSR Storefront",
    headlines: [
      "Quick-Service Illuminated Fascia",
      "In-Store Menu Board & Counter Trim",
      "Storefront Glazing & Entrance Branding",
    ],
    discipline: "QSR & Hospitality",
  },
  "vehicle-branding": {
    tag: "Fleet & Transit Branding",
    headlines: [
      "Full-Body Coach & Bus Vinyl Wrap",
      "Mobile Roadshow Campaign Vehicle",
      "Commercial Utility Fleet Livery",
      "High-Durability Cast Vinyl Application",
    ],
    discipline: "Transit Media",
  },
};

function getProperMeta(asset: ProjectAsset, index: number): CuratedMeta {
  const folderMeta = FOLDER_DEFAULTS[asset.folderSlug] ?? {
    tag: "Executed Campaign",
    headlines: ["Architectural Brand Environment"],
    discipline: "Outdoor & BTL Production",
  };

  for (const [pattern, customHeadline] of KNOWN_BRAND_MATCHES) {
    if (pattern.test(asset.title) || pattern.test(asset.src)) {
      return {
        tag: folderMeta.tag,
        headline: customHeadline,
        discipline: folderMeta.discipline,
      };
    }
  }

  const headlines = folderMeta.headlines;
  return {
    tag: folderMeta.tag,
    headline: headlines[index % headlines.length],
    discipline: folderMeta.discipline,
  };
}

const ENRICHED_ASSETS = ALL_PROJECT_ASSETS.map((asset, index) => ({
  asset,
  meta: getProperMeta(asset, index),
}));

export function WorkCompleteArchive() {
  const [lightboxIdx, setLightboxIdx] = React.useState<number | null>(null);

  const activeEntry =
    lightboxIdx !== null ? ENRICHED_ASSETS[lightboxIdx] ?? null : null;

  const stepLightbox = React.useCallback((delta: number) => {
    setLightboxIdx((prev) => {
      if (prev === null || ENRICHED_ASSETS.length === 0) return prev;
      return (prev + delta + ENRICHED_ASSETS.length) % ENRICHED_ASSETS.length;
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
      className="bg-[#FFFAF0] py-20 lg:py-28 border-t border-b border-[#E8E0D4]"
    >
      <div className="mx-auto max-w-[1380px] px-4 sm:px-8 lg:px-14">
        {/* Clean Editorial Header (No filter count clutter) */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: "some" }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="max-w-3xl mb-12 lg:mb-14"
        >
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
        </motion.div>

        {/* Animated Native-Ratio Masonry Showcase with Proper Discipline Tags */}
        <div className="columns-2 sm:columns-3 lg:columns-4 gap-3.5 sm:gap-5 space-y-3.5 sm:space-y-5">
          {ENRICHED_ASSETS.map(({ asset, meta }, idx) => (
            <motion.button
              key={asset.src}
              type="button"
              initial={{ opacity: 0, y: 22, scale: 0.98 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={{ once: true, amount: "some" }}
              transition={{
                duration: 0.45,
                delay: (idx % 4) * 0.04,
                ease: [0.22, 1, 0.36, 1],
              }}
              onClick={() => setLightboxIdx(idx)}
              aria-label={`${meta.headline} (${meta.tag})`}
              className="group relative block w-full break-inside-avoid overflow-hidden border border-[#E8E0D4] bg-[#24231F] text-left cursor-pointer focus-visible:outline-2 focus-visible:outline-[#D97732] transition-colors duration-300 hover:border-[#D97732]"
            >
              {/* Top discipline pill */}
              <span className="pointer-events-none absolute top-2.5 left-2.5 z-10 inline-flex items-center bg-[#20201D]/85 backdrop-blur-xs border border-[#FFFFFF]/15 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.14em] text-[#FFFAF0] transition-transform duration-300 group-hover:translate-y-0.5">
                {meta.discipline}
              </span>

              <Image
                src={asset.src}
                alt={meta.headline}
                width={asset.width}
                height={asset.height}
                sizes="(max-width: 640px) 48vw, (max-width: 1024px) 31vw, 24vw"
                loading="lazy"
                className="w-full h-auto block transition-transform duration-700 ease-out group-hover:scale-[1.04]"
              />

              {/* Proper clean tag footer overlay */}
              <div className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#20201D]/92 via-[#20201D]/55 to-transparent p-3 sm:p-3.5 translate-y-1 opacity-90 sm:opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-300">
                <span className="block text-[10px] font-bold uppercase tracking-[0.14em] text-[#D97732] truncate">
                  {meta.tag}
                </span>
                <span className="block text-xs font-medium text-[#FFFAF0] line-clamp-1 mt-0.5">
                  {meta.headline}
                </span>
              </div>
            </motion.button>
          ))}
        </div>
      </div>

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
                  <Badge variant="accent">{activeEntry.meta.tag}</Badge>
                  <Badge variant="outline">{activeEntry.meta.discipline}</Badge>
                </div>
                <DialogTitle className="editorial-h3 text-[#20201D]">
                  {activeEntry.meta.headline}
                </DialogTitle>
                <DialogDescription className="text-xs text-[#69665F] mt-1">
                  Executed Build • Aditya Outdoors Portfolio
                </DialogDescription>
              </div>

              <div className="relative flex items-center justify-center bg-[#24231F] border border-[#E8E0D4] min-h-[260px] max-h-[70vh] overflow-hidden p-2">
                <Image
                  src={activeEntry.asset.src}
                  alt={activeEntry.meta.headline}
                  width={activeEntry.asset.width}
                  height={activeEntry.asset.height}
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
