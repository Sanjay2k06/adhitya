"use client";

import * as React from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { AnimatePresence, motion } from "framer-motion";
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

gsap.registerPlugin(ScrollTrigger);

export interface WorkPortfolioItem {
  id: string;
  category: string;
  folderSlug: string;
  title: string;
  description: string;
  image: string;
  imageAlt: string;
}

const WORK_ITEMS: WorkPortfolioItem[] = [
  {
    id: "renault-duster-launch",
    category: "Automotive",
    folderSlug: "renault",
    title: "Renault Duster — Corporate Office Launch",
    description:
      "Large-format wall murals, reception branding and workstation graphics for the Duster relaunch.",
    image: "/images/projects/renault/renault-branding-17.jpeg",
    imageAlt: "Renault Duster corporate lounge wall graphic installation",
  },
  {
    id: "fleet-vehicle-branding",
    category: "Automotive",
    folderSlug: "vehicle-branding",
    title: "Fleet & Vehicle Branding",
    description:
      "High-visibility vehicle wraps and mobile brand environments.",
    image: "/images/projects/vehicle-branding/renault-bus-4.jpeg",
    imageAlt: "High-visibility Renault fleet transit bus wrap",
  },
  {
    id: "eurogrip-tyre-experience",
    category: "Automotive",
    folderSlug: "euro-grip",
    title: "Eurogrip — Tyre Brand Experience",
    description:
      "In-office and in-shop brand environments for a leading two-wheeler tyre specialist.",
    image: "/images/projects/euro-grip/eurogrip-in-shop.png",
    imageAlt: "Custom Eurogrip in-shop tyre display and retail branding environment",
  },
  {
    id: "mercedes-benz-test-drive-1",
    category: "Automotive",
    folderSlug: "euro-grip",
    title: "Eurogrip Exhibition Stall & Pavilion",
    description:
      "Modular steel-and-graphic showcase fabricated in-house for trade and dealer summits.",
    image: "/images/projects/euro-grip/eurogrip-stall-1.png",
    imageAlt: "Engineered exhibition pavilion and brand showcase for Eurogrip",
  },
  {
    id: "mercedes-benz-test-drive-2",
    category: "Automotive",
    folderSlug: "renault",
    title: "Renault — Workbay & Canteen Takeover",
    description:
      "Seamless wall-to-wall vinyl branding and visual merchandising across manufacturing hubs.",
    image: "/images/projects/renault/renault-branding-1.jpeg",
    imageAlt: "Wide-format interior wall branding executed across Renault facility",
  },
  {
    id: "maruti-suzuki-car-mela",
    category: "Automotive",
    folderSlug: "car-mela",
    title: "Maruti Suzuki — MSME Car Mela",
    description:
      "Dealership-led on-ground activation with entrance branding, customer lounges and display zones.",
    image: "/images/projects/car-mela/car-mela-1.jpeg",
    imageAlt: "Dealership on-ground MSME Car Mela pavilion and customer lounge",
  },
  {
    id: "maruti-suzuki-roadshow",
    category: "Automotive",
    folderSlug: "car-mela",
    title: "Maruti Suzuki — Car Mela & Roadshow",
    description:
      "Red-carpet vehicle displays and branded booths driving footfall and test drives on-ground.",
    image: "/images/projects/car-mela/car-mela-10.jpeg",
    imageAlt: "On-ground automotive display booth and roadshow branding",
  },
  {
    id: "corporate-events-1",
    category: "Corporate Events",
    folderSlug: "corporate-events",
    title: "Corporate Events & Conferences I",
    description:
      "Stage production, LED experiences and premium décor for large-scale corporate gatherings.",
    image: "/images/projects/corporate-events/corporate-events-12.jpeg",
    imageAlt: "Large-scale corporate conference corridor and cultural staging",
  },
  {
    id: "corporate-events-2",
    category: "Corporate Events",
    folderSlug: "corporate-events",
    title: "Corporate Events & Conferences II",
    description:
      "Traditional and contemporary décor elements crafted for user-ready and delegate environments.",
    image: "/images/projects/corporate-events/corporate-events-14.jpeg",
    imageAlt: "Bespoke delegate environment and corporate summit fabrication",
  },
  {
    id: "retail-launch-1",
    category: "Retail",
    folderSlug: "3d-signages",
    title: "Tasva — Flagship Storefront Signage",
    description:
      "Warm architectural facade cladding paired with precision-illuminated 3D channel lettering.",
    image: "/images/projects/3d-signages/tasva.png",
    imageAlt: "Flagship illuminated retail storefront elevation for Tasva",
  },
  {
    id: "retail-launch-2",
    category: "Retail",
    folderSlug: "subway",
    title: "Subway — Quick-Service Retail Rollout",
    description:
      "Illuminated fascia, menu displays and finishing touches that complete the store experience.",
    image: "/images/projects/subway/subway2.jpeg",
    imageAlt: "Subway quick-service restaurant interior and illuminated fascia",
  },
  {
    id: "indusind-loan-utsav",
    category: "Retail & Activations",
    folderSlug: "neelkanth-gold-diamonds",
    title: "Neelkanth Gold & Diamonds — BangleLure",
    description:
      "Showroom entrance arch fabrication paired with standees and in-store festive collateral.",
    image: "/images/projects/neelkanth-gold-diamonds/neelkanth-1.jpeg",
    imageAlt: "Showroom entrance arch branding for Neelkanth Gold & Diamonds",
  },
  {
    id: "roadshows-mobile-1",
    category: "Roadshows",
    folderSlug: "vehicle-branding",
    title: "Roadshows & Mobile Branding I",
    description:
      "Branded mobile units and fabricated vans that take the campaign directly to consumers.",
    image: "/images/projects/vehicle-branding/whatsapp-image-2026-07-07-at-1-50-41-pm.jpeg",
    imageAlt: "Outdoor mobile branding campaign van along city corridor",
  },
  {
    id: "roadshows-mobile-2",
    category: "Roadshows",
    folderSlug: "vehicle-branding",
    title: "Roadshows & Mobile Branding II",
    description:
      "Custom-fabricated display vehicles built for multi-city rural and urban promotions.",
    image: "/images/projects/vehicle-branding/whatsapp-image-2026-07-07-at-1-50-52-pm.jpeg",
    imageAlt: "Custom fabricated mobile roadshow campaign unit",
  },
  {
    id: "mobile-fleet-allied-casagrand",
    category: "Automotive",
    folderSlug: "vehicle-branding",
    title: "Mobile Fleet Branding",
    description:
      "Full-elevation coach and shuttle bus wraps with high-visibility road corridor presence.",
    image: "/images/projects/vehicle-branding/renault-bus-1.jpeg",
    imageAlt: "High-visibility mobile transit fleet campaign",
  },
  {
    id: "human-billboards-cycle",
    category: "Glow Sign Boards",
    folderSlug: "glow-sign-boards",
    title: "Dealer Glow Sign Boards & Trade Branding",
    description:
      "Backlit dealer boards manufactured at volume for regional retail distribution networks.",
    image: "/images/projects/glow-sign-boards/eurogrip-gsb-6.jpeg",
    imageAlt: "Illuminated Eurogrip dealer glow sign board installation",
  },
  {
    id: "signage-solutions",
    category: "Signage & Outdoor",
    folderSlug: "3d-signages",
    title: "3D Illuminated Signage Solutions",
    description:
      "Acrylic channel letters, halo lighting and exterior facades across healthcare and retail.",
    image: "/images/projects/3d-signages/swiggy-insta-mart.jpeg",
    imageAlt: "Illuminated 3D acrylic storefront signage for Swiggy Instamart",
  },
  {
    id: "outdoor-branding-fabrication",
    category: "Signage & Outdoor",
    folderSlug: "dnd",
    title: "DND — Full Facade & Architectural Wraps",
    description:
      "Site hoardings, glass facade wraps and architectural branding for commercial districts.",
    image: "/images/projects/dnd/dnd.png",
    imageAlt: "Architectural-scale facade wrap for DivyaSree Neighbourhood District",
  },
  {
    id: "medplus-store-signage",
    category: "Signage & Outdoor",
    folderSlug: "medplus-installation-pictures",
    title: "MedPlus — Pan-India Store Signage",
    description:
      "Illuminated 3D pharmacy storefront conversions engineered for round-the-clock visibility.",
    image: "/images/projects/medplus-installation-pictures/04-project-completed.jpg",
    imageAlt: "Completed illuminated storefront signage installation for MedPlus",
  },
  {
    id: "exhibition-fabrication-retail",
    category: "Real Estate & Outdoor",
    folderSlug: "real-estate",
    title: "Real Estate Site Hoardings & Towers",
    description:
      "Large-format perimeter hoardings and project gateway structures across residential townships.",
    image: "/images/projects/real-estate/whatsapp-image-2026-07-07-at-1-44-11-pm-1.jpeg",
    imageAlt: "Large-format outdoor real estate site hoarding installation",
  },
];

export function WorkShowcaseClient() {
  const stageRef = React.useRef<HTMLDivElement>(null);
  const progressBarRef = React.useRef<HTMLDivElement>(null);
  const scrollTriggerRef = React.useRef<ScrollTrigger | null>(null);
  const isPinnedRef = React.useRef(false);
  const isHoveredRef = React.useRef(false);
  const hasAutoPushedRef = React.useRef(false);
  const [activeIdx, setActiveIdx] = React.useState(0);
  const [activeProjectModal, setActiveProjectModal] =
    React.useState<WorkPortfolioItem | null>(null);
  const [selectedModalSrc, setSelectedModalSrc] = React.useState<string | null>(
    null
  );

  // Automatic 4-second slide advance; on the last slide, pushes smoothly to the next section (#project-archive)
  React.useEffect(() => {
    const timer = window.setTimeout(() => {
      if (isHoveredRef.current || activeProjectModal) return;

      const stageEl = stageRef.current;
      if (!stageEl) return;
      const rect = stageEl.getBoundingClientRect();
      const stageVisible =
        rect.bottom > 80 && rect.top < window.innerHeight - 80;
      if (!stageVisible) return;

      if (activeIdx >= WORK_ITEMS.length - 1) {
        if (!hasAutoPushedRef.current) {
          hasAutoPushedRef.current = true;
          const nextSection = document.getElementById("project-archive");
          if (nextSection) {
            nextSection.scrollIntoView({ behavior: "smooth", block: "start" });
          }
        }
        return;
      }

      hasAutoPushedRef.current = false;
      const next = activeIdx + 1;
      setActiveIdx(next);
      if (progressBarRef.current) {
        progressBarRef.current.style.transform = `scaleX(${
          (next + 1) / WORK_ITEMS.length
        })`;
      }
    }, 4000);

    return () => window.clearTimeout(timer);
  }, [activeIdx, activeProjectModal]);

  const openProjectModal = React.useCallback((item: WorkPortfolioItem) => {
    setActiveProjectModal(item);
    setSelectedModalSrc(item.image);
  }, []);

  const modalGalleryAssets = React.useMemo(() => {
    if (!activeProjectModal) return [];
    return getFolderAssets(activeProjectModal.folderSlug);
  }, [activeProjectModal]);

  const totalItems = WORK_ITEMS.length;

  // Unified Scroll Lock & Reveal across ALL viewports (Mobile, Tablet & Desktop)
  React.useEffect(() => {
    const stageEl = stageRef.current;
    if (!stageEl) return;

    const mm = gsap.matchMedia();
    const ctx = gsap.context(() => {
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const st = ScrollTrigger.create({
          trigger: stageEl,
          start: "top 72px",
          end: `+=${totalItems * 200}`,
          pin: true,
          scrub: 0.75,
          anticipatePin: 1,
          pinSpacing: true,
          invalidateOnRefresh: true,
          onToggle: (self) => {
            isPinnedRef.current = self.isActive;
          },
          onUpdate: (self) => {
            const nextIdx = Math.min(
              totalItems - 1,
              Math.floor(self.progress * totalItems)
            );
            setActiveIdx(nextIdx);
            if (progressBarRef.current) {
              progressBarRef.current.style.transform = `scaleX(${Math.max(
                1 / totalItems,
                self.progress
              )})`;
            }
          },
        });

        scrollTriggerRef.current = st;
      });
    }, stageEl);

    const handleWheel = (e: WheelEvent) => {
      const st = scrollTriggerRef.current;
      if (!st || !isPinnedRef.current) return;

      const progress = st.progress;
      const scrollingDown = e.deltaY > 0;
      const scrollingUp = e.deltaY < 0;

      if (
        (scrollingDown && progress >= 0.985) ||
        (scrollingUp && progress <= 0.015)
      ) {
        return;
      }

      if (Math.abs(e.deltaY) > 130) {
        e.preventDefault();
        window.scrollBy({
          top: Math.sign(e.deltaY) * 130,
          behavior: "auto",
        });
      }
    };

    window.addEventListener("wheel", handleWheel, { passive: false });

    return () => {
      window.removeEventListener("wheel", handleWheel);
      mm.revert();
      ctx.revert();
      scrollTriggerRef.current = null;
      isPinnedRef.current = false;
    };
  }, [totalItems]);

  const jumpToIndex = (targetIdx: number) => {
    const clamped = Math.max(0, Math.min(totalItems - 1, targetIdx));
    setActiveIdx(clamped);

    const st = scrollTriggerRef.current;
    if (st) {
      const targetProgress = (clamped + 0.5) / totalItems;
      const targetY = st.start + (st.end - st.start) * targetProgress;
      window.scrollTo({ top: targetY, behavior: "smooth" });
    }
  };

  const spotlightProject = WORK_ITEMS[activeIdx] ?? WORK_ITEMS[0];

  // Window of 4 visible narrative items around activeIdx for focused left-hand index reveal
  const windowStart = Math.max(
    0,
    Math.min(activeIdx - 1, totalItems - 4)
  );
  const visibleSlice = WORK_ITEMS.slice(windowStart, windowStart + 4);

  return (
    <>
      {/* Full-Width Borderless Scroll-Lock & Reveal Stage across ALL Viewport Sizes */}
      <div
        ref={stageRef}
        onMouseEnter={() => {
          isHoveredRef.current = true;
        }}
        onMouseLeave={() => {
          isHoveredRef.current = false;
        }}
        className="w-full bg-[#FFFFFF] overflow-hidden"
      >
        {/* Top Scrub Progress Bar */}
        <div className="h-[3px] w-full bg-[#E8E0D4] overflow-hidden">
          <div
            ref={progressBarRef}
            className="h-full w-full origin-left bg-[#D97732] transition-transform duration-150 ease-out"
            style={{ transform: `scaleX(${1 / totalItems})` }}
          />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch min-h-[calc(100dvh-76px)] lg:min-h-[600px]">
          {/* LEFT RAIL: Sequential Reveal Index & Active Story (Hidden/Compact on narrow mobile, full 4-item rail on tablet/desktop) */}
          <div className="order-2 lg:order-1 lg:col-span-5 flex flex-col justify-center bg-[#FFFAF0] px-5 py-5 sm:px-10 sm:py-7 lg:px-14 lg:py-8">
            <div className="space-y-2.5 sm:space-y-3">
              {visibleSlice.map((project, offset) => {
                const actualIdx = windowStart + offset;
                const isActive = actualIdx === activeIdx;

                return (
                  <motion.button
                    key={project.id}
                    type="button"
                    layout
                    onClick={() => jumpToIndex(actualIdx)}
                    initial={{ opacity: 0, y: 12 }}
                    animate={{
                      opacity: isActive ? 1 : 0.65,
                      y: 0,
                    }}
                    transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                    className={cn(
                      "w-full text-left border p-3 sm:p-4 transition-all duration-300 cursor-pointer",
                      isActive ? "block" : "hidden sm:block",
                      isActive
                        ? "border-[#D97732] bg-[#FFFFFF] shadow-sm"
                        : "border-[#E8E0D4] bg-[#FFFFFF]/60 hover:opacity-100 hover:border-[#D97732]/60"
                    )}
                  >
                    <span className="block text-[11px] font-semibold uppercase tracking-[0.16em] text-[#D97732] mb-1">
                      {project.category}
                    </span>
                    <span className="block font-heading text-sm sm:text-base font-semibold text-[#20201D] leading-snug">
                      {project.title}
                    </span>
                    {isActive && (
                      <motion.p
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: "auto" }}
                        className="mt-1.5 text-xs text-[#69665F] leading-relaxed"
                      >
                        {project.description}
                      </motion.p>
                    )}
                  </motion.button>
                );
              })}
            </div>
          </div>

          {/* RIGHT SPOTLIGHT STAGE: Left-to-Right Sliding Image Stage (Scroll reveal removed) */}
          <div
            role="button"
            tabIndex={0}
            aria-label={`Open ${spotlightProject.title}`}
            onClick={() => openProjectModal(spotlightProject)}
            onKeyDown={(e) => {
              if (e.key === "Enter" || e.key === " ") {
                e.preventDefault();
                openProjectModal(spotlightProject);
              }
            }}
            className="order-1 lg:order-2 lg:col-span-7 flex flex-col justify-between bg-[#FFFFFF] cursor-pointer text-left focus-visible:outline-2 focus-visible:outline-[#D97732]"
          >
            <div className="relative flex-1 min-h-[240px] sm:min-h-[340px] lg:min-h-[420px] w-full overflow-hidden bg-[#24231F]">
              <AnimatePresence initial={false} mode="popLayout">
                <motion.div
                  key={spotlightProject.id}
                  initial={{ x: "-100%", opacity: 0.7 }}
                  animate={{ x: "0%", opacity: 1 }}
                  exit={{ x: "100%", opacity: 0.7 }}
                  transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
                  className="absolute inset-0 h-full w-full"
                >
                  <Image
                    src={spotlightProject.image}
                    alt={spotlightProject.imageAlt}
                    fill
                    sizes="(max-width: 1024px) 100vw, 58vw"
                    loading="eager"
                    priority
                    className="object-cover"
                  />
                </motion.div>
              </AnimatePresence>
              {/* Warm next-slide cache so 4s auto-slide and manual scroll slide instantaneously */}
              {WORK_ITEMS[activeIdx + 1] && (
                <div className="pointer-events-none sr-only" aria-hidden="true">
                  <Image
                    src={WORK_ITEMS[activeIdx + 1].image}
                    alt=""
                    width={64}
                    height={40}
                    sizes="(max-width: 1024px) 100vw, 58vw"
                    loading="eager"
                  />
                </div>
              )}
            </div>

            <div className="hidden lg:block px-10 py-8 overflow-hidden">
              <AnimatePresence initial={false} mode="wait">
                <motion.div
                  key={spotlightProject.id}
                  initial={{ opacity: 0, x: -28 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 28 }}
                  transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                  className="space-y-2 max-w-2xl"
                >
                  <div>
                    <Badge variant="accent">{spotlightProject.category}</Badge>
                  </div>
                  <h2 className="editorial-h3 text-[#20201D]">
                    {spotlightProject.title}
                  </h2>
                  <p className="text-sm text-[#69665F] leading-relaxed">
                    {spotlightProject.description}
                  </p>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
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
