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
import { cn } from "@/lib/utils";

gsap.registerPlugin(ScrollTrigger);

export interface WorkPortfolioItem {
  id: string;
  category: string;
  title: string;
  description: string;
  image: string;
  imageAlt: string;
}

const WORK_ITEMS: WorkPortfolioItem[] = [
  {
    id: "renault-duster-launch",
    category: "Automotive",
    title: "Renault Duster — Corporate Office Launch",
    description:
      "Large-format wall murals, reception branding and workstation graphics for the Duster relaunch.",
    image: "/images/work-retail.jpg",
    imageAlt: "Corporate office interior branding and wall graphics",
  },
  {
    id: "fleet-vehicle-branding",
    category: "Automotive",
    title: "Fleet & Vehicle Branding",
    description:
      "High-visibility vehicle wraps and mobile brand environments.",
    image: "/images/service-ooh.jpg",
    imageAlt: "High-visibility outdoor mobile fleet branding",
  },
  {
    id: "eurogrip-tyre-experience",
    category: "Automotive",
    title: "Eurogrip — Tyre Brand Experience",
    description:
      "In-office and in-shop brand environments for a leading two-wheeler tyre specialist.",
    image: "/images/service-experiential.jpg",
    imageAlt: "Custom automotive retail and in-office brand environment",
  },
  {
    id: "mercedes-benz-test-drive-1",
    category: "Automotive",
    title: "Mercedes-Benz — Test Drive Experience I",
    description:
      "A branded off-road test-drive course, engineered and built to let customers feel the product.",
    image: "/images/hero-home.jpg",
    imageAlt: "Engineered outdoor automotive test-drive pavilion",
  },
  {
    id: "mercedes-benz-test-drive-2",
    category: "Automotive",
    title: "Mercedes-Benz — Test Drive Experience II",
    description:
      "Structured terrain, signage and staging built for a premium, hands-on product experience.",
    image: "/images/service-signage.jpg",
    imageAlt: "Structured automotive event signage and staging",
  },
  {
    id: "maruti-suzuki-car-mela",
    category: "Automotive",
    title: "Maruti Suzuki — Car Mela",
    description:
      "Dealership-led on-ground activation with entrance branding, customer lounges and display zones.",
    image: "/images/work-pavilion.jpg",
    imageAlt: "Dealership on-ground activation pavilion and display lounge",
  },
  {
    id: "maruti-suzuki-roadshow",
    category: "Automotive",
    title: "Maruti Suzuki — Car Mela & Roadshow",
    description:
      "Red-carpet vehicle displays and branded booths driving footfall and test drives on-ground.",
    image: "/images/service-experiential.jpg",
    imageAlt: "On-ground automotive display booth and roadshow branding",
  },
  {
    id: "corporate-events-1",
    category: "Corporate Events",
    title: "Corporate Events & Conferences I",
    description:
      "Stage production, LED experiences and premium décor for large-scale corporate gatherings.",
    image: "/images/work-pavilion.jpg",
    imageAlt: "Large-scale corporate conference stage and lighting production",
  },
  {
    id: "corporate-events-2",
    category: "Corporate Events",
    title: "Corporate Events & Conferences II",
    description:
      "Traditional and contemporary décor elements crafted for user-ready and delegate environments.",
    image: "/images/about-studio.jpg",
    imageAlt: "Bespoke delegate environment and event design planning",
  },
  {
    id: "retail-launch-1",
    category: "Retail",
    title: "Retail Launch Activation I",
    description:
      "A complete store launch with décor, signage and an opening-day experience designed for footfall.",
    image: "/images/work-retail.jpg",
    imageAlt: "Store launch activation with architectural display plinths",
  },
  {
    id: "retail-launch-2",
    category: "Retail",
    title: "Retail Launch Activation II",
    description:
      "Staff branding, menu displays and finishing touches that complete the store experience.",
    image: "/images/service-signage.jpg",
    imageAlt: "Retail interior display branding and storefront details",
  },
  {
    id: "indusind-loan-utsav",
    category: "Retail & Activations",
    title: "IndusInd Bank — Loan Utsav Promotion",
    description:
      "Branch-level brand activation with collateral and roll-up standees.",
    image: "/images/infra-print-rigging.jpg",
    imageAlt: "Branch-level activation collateral and printed standee displays",
  },
  {
    id: "roadshows-mobile-1",
    category: "Roadshows",
    title: "Roadshows & Mobile Branding I",
    description:
      "Branded mobile units and LED stage trucks that take the brand experience directly to consumers.",
    image: "/images/service-ooh.jpg",
    imageAlt: "Outdoor mobile branding unit along city corridor",
  },
  {
    id: "roadshows-mobile-2",
    category: "Roadshows",
    title: "Roadshows & Mobile Branding II",
    description:
      "Custom-fabricated display vehicles built for diverse categories, from FMCG to two-wheelers.",
    image: "/images/infra-workshop.jpg",
    imageAlt: "Custom fabricated mobile unit production in workshop",
  },
  {
    id: "mobile-fleet-allied-casagrand",
    category: "Automotive",
    title: "Mobile Fleet Branding",
    description:
      "Allied and Casagrand vehicle campaigns with high-visibility mobile branding.",
    image: "/images/work-transit.jpg",
    imageAlt: "High-visibility mobile transit fleet campaign",
  },
  {
    id: "human-billboards-cycle",
    category: "On-Ground Activations",
    title: "Human Billboards & Cycle Activations",
    description:
      "Street-level campaign formats that create direct brand visibility in busy local markets.",
    image: "/images/service-experiential.jpg",
    imageAlt: "Street-level on-ground campaign branding",
  },
  {
    id: "signage-solutions",
    category: "Signage & Outdoor",
    title: "Signage Solutions",
    description:
      "Illuminated signage and storefront branding across retail, hospitality and B2B settings.",
    image: "/images/service-signage.jpg",
    imageAlt: "Illuminated architectural signage and storefront branding",
  },
  {
    id: "outdoor-branding-fabrication",
    category: "Signage & Outdoor",
    title: "Outdoor Branding & Large-Format Fabrication",
    description:
      "Site hoardings, façade wraps and architectural-scale branding for real-estate and commercial projects.",
    image: "/images/hero-home.jpg",
    imageAlt: "Architectural-scale outdoor site hoarding and fabrication",
  },
  {
    id: "medplus-store-signage",
    category: "Signage & Outdoor",
    title: "MedPlus — Store Signage",
    description:
      "Illuminated 3D storefront signage designed for round-the-clock visibility.",
    image: "/images/service-ooh.jpg",
    imageAlt: "Illuminated 3D storefront signage",
  },
  {
    id: "exhibition-fabrication-retail",
    category: "Exhibitions & Retail",
    title: "Exhibition, Fabrication & Retail Branding",
    description:
      "Entrance structures and storefront branding for premium retail environments.",
    image: "/images/work-pavilion.jpg",
    imageAlt: "Custom entrance structure and exhibition fabrication",
  },
];

export function WorkShowcaseClient() {
  const stageRef = React.useRef<HTMLDivElement>(null);
  const progressBarRef = React.useRef<HTMLDivElement>(null);
  const scrollTriggerRef = React.useRef<ScrollTrigger | null>(null);
  const isPinnedRef = React.useRef(false);
  const [activeIdx, setActiveIdx] = React.useState(0);
  const [activeProjectModal, setActiveProjectModal] =
    React.useState<WorkPortfolioItem | null>(null);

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

          {/* RIGHT SPOTLIGHT STAGE: Clip-Path + Zoom Reveal Frame */}
          <div
            role="button"
            tabIndex={0}
            aria-label={`Open ${spotlightProject.title}`}
            onClick={() => setActiveProjectModal(spotlightProject)}
            onKeyDown={(e) => {
              if (e.key === "Enter" || e.key === " ") {
                e.preventDefault();
                setActiveProjectModal(spotlightProject);
              }
            }}
            className="order-1 lg:order-2 lg:col-span-7 flex flex-col justify-between bg-[#FFFFFF] cursor-pointer text-left focus-visible:outline-2 focus-visible:outline-[#D97732]"
          >
            <div className="relative flex-1 min-h-[240px] sm:min-h-[340px] lg:min-h-[420px] w-full overflow-hidden bg-[#24231F]">
              <AnimatePresence mode="wait">
                <motion.div
                  key={spotlightProject.id}
                  initial={{
                    opacity: 0,
                    clipPath: "inset(10% 0% 0% 0%)",
                    scale: 1.07,
                  }}
                  animate={{
                    opacity: 1,
                    clipPath: "inset(0% 0% 0% 0%)",
                    scale: 1,
                  }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                  className="relative h-full w-full"
                >
                  <Image
                    src={spotlightProject.image}
                    alt={spotlightProject.imageAlt}
                    fill
                    sizes="(max-width: 1024px) 100vw, 58vw"
                    loading="eager"
                    className="object-cover"
                  />
                </motion.div>
              </AnimatePresence>
            </div>

            <div className="hidden lg:block px-10 py-8">
              <AnimatePresence mode="wait">
                <motion.div
                  key={spotlightProject.id}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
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

      {/* Project Preview Modal */}
      <Dialog
        open={Boolean(activeProjectModal)}
        onOpenChange={(open) => {
          if (!open) setActiveProjectModal(null);
        }}
      >
        <DialogContent>
          {activeProjectModal && (
            <div className="space-y-6">
              <div className="pr-10">
                <Badge variant="accent" className="mb-3">
                  {activeProjectModal.category}
                </Badge>
                <DialogTitle className="editorial-h2 text-[#20201D]">
                  {activeProjectModal.title}
                </DialogTitle>
                <DialogDescription className="mt-3 text-base text-[#69665F] leading-relaxed">
                  {activeProjectModal.description}
                </DialogDescription>
              </div>

              <div className="relative aspect-[16/9] w-full overflow-hidden border border-[#E8E0D4] bg-[#F5EFE3]">
                <Image
                  src={activeProjectModal.image}
                  alt={activeProjectModal.imageAlt}
                  fill
                  sizes="(max-width: 900px) 92vw, 820px"
                  className="object-cover"
                />
              </div>

              <div className="flex flex-wrap items-center justify-between gap-4 border-t border-[#E8E0D4] pt-5">
                <p className="text-xs text-[#69665F]">
                  Representative portfolio showcase • Aditya Outdoors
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
