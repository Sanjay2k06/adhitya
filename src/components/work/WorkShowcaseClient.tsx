"use client";

import * as React from "react";
import Image from "next/image";
import { motion, useScroll, useTransform, type MotionValue } from "framer-motion";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogTitle,
} from "@/components/ui/dialog";
import { Badge } from "@/components/ui/badge";
import { CtaLink } from "@/components/common/CtaButton";
import { getFolderAssets } from "@/lib/project-images";
import { cn } from "@/lib/utils";

export interface WorkPortfolioItem {
  id: string;
  category: string;
  folderSlug: string;
  title: string;
  description: string;
  image: string;
  imageAlt: string;
  positionClass: string;
  isCenter?: boolean;
}

const ZOOM_PICTURES: WorkPortfolioItem[] = [
  {
    id: "tasva-flagship",
    category: "Retail & 3D Signage",
    folderSlug: "3d-signages",
    title: "Tasva — Flagship Illuminated Storefront",
    description:
      "Warm architectural facade cladding paired with precision-illuminated 3D dimensional channel lettering.",
    image: "/images/projects/3d-signages/tasva.png",
    imageAlt: "Tasva flagship luxury storefront illuminated signage",
    positionClass:
      "relative w-[54vw] h-[34vw] sm:w-[34vw] sm:h-[22vw] lg:w-[26vw] lg:h-[17vw]",
    isCenter: true,
  },
  {
    id: "renault-duster-launch",
    category: "Automotive",
    folderSlug: "renault",
    title: "Renault Duster — Corporate Office Launch",
    description:
      "Large-format wall murals, reception branding and acoustic lounge graphics for the Duster relaunch.",
    image: "/images/projects/renault/renault-branding-17.jpeg",
    imageAlt: "Renault Duster corporate lounge wall graphic installation",
    positionClass:
      "relative -top-[27vh] sm:-top-[29vh] left-[6vw] sm:left-[5vw] w-[42vw] h-[27vw] sm:w-[34vw] sm:h-[23vw] lg:w-[32vw] lg:h-[20vw]",
  },
  {
    id: "namma-adigas-signage",
    category: "3D Illuminated Signage",
    folderSlug: "3d-signages",
    title: "Namma Adiga's — Facade Lettering",
    description:
      "Custom routed and weather-sealed exterior brand elevation crafted in-house.",
    image: "/images/projects/3d-signages/namma-adigas-1.jpeg",
    imageAlt: "Namma Adiga's vertical 3D illuminated facade signage",
    positionClass:
      "relative -top-[8vh] sm:-top-[10vh] -left-[34vw] sm:-left-[27vw] lg:-left-[24vw] w-[26vw] h-[35vw] sm:w-[20vw] sm:h-[27vw] lg:w-[17vw] lg:h-[23vw]",
  },
  {
    id: "dnd-facade-wrap",
    category: "Signage & Outdoor",
    folderSlug: "dnd",
    title: "DND — Full Facade & Architectural Wraps",
    description:
      "Site hoardings, glass facade wraps and architectural branding for DivyaSree Neighbourhood District.",
    image: "/images/projects/dnd/dnd.png",
    imageAlt: "DivyaSree Neighbourhood District multi-bay glass facade wrap",
    positionClass:
      "relative left-[35vw] sm:left-[29vw] lg:left-[26vw] w-[32vw] h-[24vw] sm:w-[25vw] sm:h-[18vw] lg:w-[23vw] lg:h-[17vw]",
  },
  {
    id: "maruti-suzuki-car-mela",
    category: "Automotive Activation",
    folderSlug: "car-mela",
    title: "Maruti Suzuki — MSME Car Mela",
    description:
      "Dealership-led on-ground activation with entrance branding, customer lounges and display zones.",
    image: "/images/projects/car-mela/car-mela-1.jpeg",
    imageAlt: "Maruti Suzuki MSME Car Mela outdoor activation pavilion",
    positionClass:
      "relative top-[26vh] sm:top-[27.5vh] left-[5vw] w-[38vw] h-[27vw] sm:w-[24vw] sm:h-[17vw] lg:w-[20vw] lg:h-[14vw]",
  },
  {
    id: "corporate-events-staging",
    category: "Corporate Events",
    folderSlug: "corporate-events",
    title: "Corporate Events & Convention Staging",
    description:
      "Stage production, thematic corridors and premium décor for large-scale corporate gatherings.",
    image: "/images/projects/corporate-events/corporate-events-12.jpeg",
    imageAlt: "Corporate summit promenade and thematic venue staging",
    positionClass:
      "relative top-[25vh] sm:top-[27.5vh] -left-[29vw] sm:-left-[24vw] lg:-left-[22vw] w-[34vw] h-[22vw] sm:w-[28vw] sm:h-[18vw] lg:w-[26vw] lg:h-[15vw]",
  },
  {
    id: "fleet-vehicle-branding",
    category: "Transit Media",
    folderSlug: "vehicle-branding",
    title: "Fleet & Vehicle Transit Branding",
    description:
      "Full-body commercial coach and roadshow vehicle wraps engineered for pan-India visibility.",
    image: "/images/projects/vehicle-branding/renault-bus-4.jpeg",
    imageAlt: "Full-body commercial fleet transit bus wrap for Renault",
    positionClass:
      "relative top-[23vh] sm:top-[23vh] left-[32vw] sm:left-[26vw] lg:left-[24vw] w-[26vw] h-[19vw] sm:w-[19vw] sm:h-[14vw] lg:w-[16vw] lg:h-[12vw]",
  },
];

function ZoomParallaxTile({
  item,
  scale,
  onSelect,
}: {
  item: WorkPortfolioItem;
  scale: MotionValue<number>;
  onSelect: (item: WorkPortfolioItem) => void;
}) {
  return (
    <motion.div
      style={{ scale }}
      className={cn(
        "pointer-events-none absolute inset-0 flex items-center justify-center will-change-transform",
        item.isCenter ? "z-20" : "z-10"
      )}
    >
      <button
        type="button"
        onClick={() => onSelect(item)}
        aria-label={`Open ${item.title}`}
        className={cn(
          "pointer-events-auto group overflow-hidden border border-[#E8E0D4] bg-[#24231F] shadow-xl cursor-pointer transition-colors duration-300 hover:border-[#D97732] focus-visible:outline-2 focus-visible:outline-[#D97732]",
          item.positionClass
        )}
      >
        <Image
          src={item.image}
          alt={item.imageAlt}
          fill
          priority
          loading="eager"
          sizes={item.isCenter ? "(max-width: 768px) 60vw, 45vw" : "(max-width: 768px) 42vw, 32vw"}
          className="object-cover transition-transform duration-500 ease-out group-hover:scale-105"
        />
        <div className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#20201D]/88 via-[#20201D]/35 to-transparent p-2 sm:p-3 text-left opacity-0 group-hover:opacity-100 transition-opacity duration-300">
          <span className="block text-[9px] sm:text-[10px] font-bold uppercase tracking-[0.14em] text-[#D97732] truncate">
            {item.category}
          </span>
          <span className="block text-[10px] sm:text-xs font-medium text-[#FFFAF0] line-clamp-1">
            {item.title}
          </span>
        </div>
      </button>
    </motion.div>
  );
}

export function WorkShowcaseClient() {
  const containerRef = React.useRef<HTMLDivElement>(null);
  const [activeProjectModal, setActiveProjectModal] =
    React.useState<WorkPortfolioItem | null>(null);
  const [selectedModalSrc, setSelectedModalSrc] = React.useState<string | null>(
    null
  );

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  });

  const scale4 = useTransform(scrollYProgress, [0, 1], [1, 4]);
  const scale5 = useTransform(scrollYProgress, [0, 1], [1, 5]);
  const scale6 = useTransform(scrollYProgress, [0, 1], [1, 6]);
  const scale8 = useTransform(scrollYProgress, [0, 1], [1, 8]);
  const scale9 = useTransform(scrollYProgress, [0, 1], [1, 9]);

  const scales = [scale4, scale5, scale6, scale5, scale6, scale8, scale9];

  const openProjectModal = React.useCallback((item: WorkPortfolioItem) => {
    setActiveProjectModal(item);
    setSelectedModalSrc(item.image);
  }, []);

  const modalGalleryAssets = React.useMemo(() => {
    if (!activeProjectModal) return [];
    return getFolderAssets(activeProjectModal.folderSlug);
  }, [activeProjectModal]);

  return (
    <>
      {/* True Scroll-Driven Radial Zoom Parallax Showcase across Mobile, Tablet & Desktop */}
      <div
        ref={containerRef}
        className="relative h-[220vh] sm:h-[260vh] lg:h-[300vh] w-full bg-[#FFFAF0]"
      >
        <div className="sticky top-[72px] h-[calc(100dvh-72px)] w-full overflow-hidden">
          {ZOOM_PICTURES.map((item, idx) => (
            <ZoomParallaxTile
              key={item.id}
              item={item}
              scale={scales[idx] ?? scale5}
              onSelect={openProjectModal}
            />
          ))}
        </div>
      </div>

      {/* Project Preview Modal with Multi-Photo Campaign Strip */}
      <Dialog
        open={Boolean(activeProjectModal)}
        onOpenChange={(open) => {
          if (!open) {
            setActiveProjectModal(null);
            setSelectedModalSrc(null);
          }
        }}
      >
        <DialogContent className="max-w-4xl">
          {activeProjectModal && (
            <div className="space-y-5">
              <div className="pr-10">
                <Badge variant="accent" className="mb-3">
                  {activeProjectModal.category}
                </Badge>
                <DialogTitle className="editorial-h2 text-[#20201D]">
                  {activeProjectModal.title}
                </DialogTitle>
                <DialogDescription className="mt-2 text-sm sm:text-base text-[#69665F] leading-relaxed">
                  {activeProjectModal.description}
                </DialogDescription>
              </div>

              <div className="relative h-[44vh] sm:h-[52vh] w-full overflow-hidden border border-[#E8E0D4] bg-[#24231F]">
                <Image
                  src={selectedModalSrc || activeProjectModal.image}
                  alt={activeProjectModal.imageAlt}
                  fill
                  sizes="(max-width: 900px) 92vw, 840px"
                  className="object-contain"
                />
              </div>

              {modalGalleryAssets.length > 1 && (
                <div className="space-y-2">
                  <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#69665F]">
                    Campaign Photographs ({modalGalleryAssets.length})
                  </p>
                  <div className="flex gap-2 overflow-x-auto pb-1.5">
                    {modalGalleryAssets.map((asset) => {
                      const active =
                        (selectedModalSrc || activeProjectModal.image) === asset.src;
                      return (
                        <button
                          key={asset.src}
                          type="button"
                          onClick={() => setSelectedModalSrc(asset.src)}
                          aria-label={`View ${asset.title}`}
                          className={cn(
                            "relative h-14 w-20 shrink-0 overflow-hidden border transition-all cursor-pointer bg-[#24231F]",
                            active
                              ? "border-[#D97732] ring-1 ring-[#D97732]"
                              : "border-[#E8E0D4] opacity-70 hover:opacity-100"
                          )}
                        >
                          <Image
                            src={asset.src}
                            alt={asset.title}
                            fill
                            sizes="80px"
                            className="object-cover"
                          />
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}

              <div className="flex flex-wrap items-center justify-between gap-4 border-t border-[#E8E0D4] pt-4">
                <p className="text-xs text-[#69665F]">
                  Executed portfolio documentation • Aditya Outdoors
                </p>
                <CtaLink href="/contact" size="default">
                  Discuss a Similar Project
                </CtaLink>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </>
  );
}
