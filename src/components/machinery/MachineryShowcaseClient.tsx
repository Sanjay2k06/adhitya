"use client";

import * as React from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { Minus, Plus } from "lucide-react";
import { GsapTextReveal } from "@/components/motion/GsapReveals";
import { TiltCard3D } from "@/components/motion/TiltCard3D";
import { cn } from "@/lib/utils";

interface MachineGalleryEntry {
  number: string;
  name: string;
  image: string;
  imageAlt: string;
  note?: string;
}

interface MachineCapabilityEntry {
  number: string;
  capabilityLabel: string;
  name: string;
  summary: string;
  referenceNote?: string;
  image: string;
  imageAlt: string;
}

const GALLERY_MACHINES: MachineGalleryEntry[] = [
  {
    number: "01",
    name: "UV Flatbed Printing",
    image: "/images/projects/renault/renault-branding-1.jpeg",
    imageAlt: "Wide-format UV flatbed printed graphic installation",
  },
  {
    number: "02",
    name: "Eco-Solvent Printing",
    image: "/images/projects/renault/renault-branding-17.jpeg",
    imageAlt: "Eco-solvent graphic output for indoor and retail environments",
  },
  {
    number: "03",
    name: "Solvent Printing",
    image: "/images/projects/real-estate/whatsapp-image-2026-07-07-at-1-44-11-pm-1.jpeg",
    imageAlt: "Large-format outdoor hoarding media print installation",
  },
  {
    number: "04",
    name: "CNC Router",
    image: "/images/projects/3d-signages/swiggy-insta-mart.jpeg",
    imageAlt: "Precision CNC routed 3D dimensional letters",
  },
  {
    number: "05",
    name: "Laser Cutting Machine",
    image: "/images/projects/3d-signages/tasva.png",
    imageAlt: "Precision laser-cut architectural storefront signage",
  },
  {
    number: "06",
    name: "Vinyl Cutting Plotter",
    image: "/images/projects/dnd/dnd.png",
    imageAlt: "Vinyl plotter finishing for architectural glass facade graphics",
  },
  {
    number: "07",
    name: "Lamination Machine",
    image: "/images/projects/vehicle-branding/renault-bus-4.jpeg",
    imageAlt: "Laminated fleet transit vinyl finishes",
  },
  {
    number: "08",
    name: "Bending Machine",
    image: "/images/projects/3d-signages/ramaiah-hospital-1.jpeg",
    imageAlt: "Structural metal forming and signage framework",
    note: "Includes Custom Fabrication Equipment workflows",
  },
  {
    number: "09",
    name: "Eyelet Machine",
    image: "/images/projects/euro-grip/eurogrip-stall-1.png",
    imageAlt: "Tensioned banner finishing and exhibition preparation",
    note: "Alongside Fabric Printing Machine capabilities",
  },
];

const CAPABILITY_SHOWCASE: MachineCapabilityEntry[] = [
  {
    number: "01",
    capabilityLabel: "Direct Print",
    name: "UV Flatbed Printing",
    summary:
      "Supports rigid and sheet-based brand graphics with consistent colour reproduction across indoor and outdoor applications.",
    image: "/images/projects/renault/renault-branding-1.jpeg",
    imageAlt: "UV Flatbed Printing production output",
  },
  {
    number: "02",
    capabilityLabel: "Precision Cutting",
    name: "CNC Router",
    summary:
      "Shapes structural panels, dimensional lettering, and custom exhibition components cleanly in-house.",
    image: "/images/projects/3d-signages/swiggy-insta-mart.jpeg",
    imageAlt: "CNC routed dimensional signage output",
  },
  {
    number: "03",
    capabilityLabel: "Large-Format Print",
    name: "Eco-Solvent Printing",
    summary:
      "Produces crisp, rich graphics suited for retail interiors, wall murals, standees, and close-viewing displays.",
    image: "/images/projects/renault/renault-branding-17.jpeg",
    imageAlt: "Eco-Solvent Printing retail graphics output",
  },
  {
    number: "04",
    capabilityLabel: "Outdoor Graphics",
    name: "Solvent Printing",
    summary:
      "Delivers durable wide-format output engineered for hoardings, transit branding, and high-exposure outdoor campaigns.",
    image: "/images/projects/real-estate/whatsapp-image-2026-07-07-at-1-44-11-pm-1.jpeg",
    imageAlt: "Solvent Printing outdoor campaign graphics",
  },
  {
    number: "05",
    capabilityLabel: "Detailed Fabrication",
    name: "Laser Cutting Machine",
    summary:
      "Executes fine-edge profiles for illuminated signage, acrylic branding elements, and bespoke display trims.",
    image: "/images/projects/3d-signages/tasva.png",
    imageAlt: "Laser Cutting Machine signage fabrication",
  },
  {
    number: "06",
    capabilityLabel: "Vinyl Finishing",
    name: "Vinyl Cutting Plotter",
    summary:
      "Cuts precision decals, directional markings, fleet graphics, and storefront window lettering.",
    image: "/images/projects/dnd/dnd.png",
    imageAlt: "Vinyl Cutting Plotter architectural application",
  },
  {
    number: "07",
    capabilityLabel: "Print Finishing",
    name: "Lamination Machine",
    summary:
      "Applies protective matte and gloss laminations to extend surface life and safeguard printed campaign visuals.",
    image: "/images/projects/vehicle-branding/renault-bus-4.jpeg",
    imageAlt: "Lamination Machine print finishing quality review",
  },
  {
    number: "08",
    capabilityLabel: "Fabrication",
    name: "Bending Machine",
    summary:
      "Forms clean structural metal profiles and brackets required for signage housings and custom fabrication builds.",
    referenceNote:
      "Also encompasses Custom Fabrication Equipment workflows across our metal and display assembly line.",
    image: "/images/projects/3d-signages/ramaiah-hospital-1.jpeg",
    imageAlt: "Bending Machine and custom structural fabrication",
  },
  {
    number: "09",
    capabilityLabel: "Finishing",
    name: "Eyelet Machine",
    summary:
      "Secures uniform, tension-ready grommet finishing for large-scale outdoor banners, wraps, and frame installations.",
    referenceNote:
      "Operates alongside our Fabric Printing Machine line for soft-signage and tensioned textile deliverables.",
    image: "/images/projects/euro-grip/eurogrip-stall-1.png",
    imageAlt: "Eyelet Machine and fabric finishing output",
  },
];

export function MachineryShowcaseClient() {
  const [galleryIndex, setGalleryIndex] = React.useState(0);
  const [activeShowcaseIdx, setActiveShowcaseIdx] = React.useState(0);
  const [expandedIdx, setExpandedIdx] = React.useState<number | null>(0);

  const selectedGalleryMachine = GALLERY_MACHINES[galleryIndex];
  const selectedShowcaseMachine = CAPABILITY_SHOWCASE[activeShowcaseIdx];

  const handleToggleExpand = (idx: number, e: React.MouseEvent) => {
    e.stopPropagation();
    setActiveShowcaseIdx(idx);
    setExpandedIdx((prev) => (prev === idx ? null : idx));
  };

  return (
    <>
      {/* 2. THE MACHINES BEHIND THE WORK (#F5EFE3) */}
      <section
        id="machinery-gallery"
        className="bg-[#F5EFE3] py-20 lg:py-28 border-b border-[#E8E0D4] scroll-mt-20"
      >
        <div className="mx-auto max-w-[1380px] px-6 sm:px-10 lg:px-14">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end mb-12">
            <div className="lg:col-span-7">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#D97732] mb-3">
                PRODUCTION FLOOR / 01—09
              </p>
              <GsapTextReveal
                as="h2"
                mode="lines"
                text="The machines behind the work."
                lines={["The machines behind", "the work."]}
                className="editorial-h2 text-[#20201D]"
              />
            </div>

            <div className="lg:col-span-5">
              <p className="text-base text-[#69665F] leading-relaxed">
                Explore the equipment powering our printing, finishing and
                fabrication capabilities.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
            {/* Left Large Preview Frame */}
            <div className="lg:col-span-7">
              <TiltCard3D maxTilt={4}>
                <div className="border border-[#E8E0D4] bg-[#FFFFFF]">
                  <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#24231F]">
                    <AnimatePresence mode="wait">
                      <motion.div
                        key={selectedGalleryMachine.number}
                        initial={{ opacity: 0, scale: 1.03 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0 }}
                        transition={{
                          duration: 0.4,
                          ease: [0.22, 1, 0.36, 1],
                        }}
                        className="relative h-full w-full"
                      >
                        <Image
                          src={selectedGalleryMachine.image}
                          alt={selectedGalleryMachine.imageAlt}
                          fill
                          sizes="(max-width: 1024px) 100vw, 56vw"
                          loading="lazy"
                          className="object-cover"
                        />
                      </motion.div>
                    </AnimatePresence>
                  </div>

                  <div className="p-6 sm:p-7 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                    <div>
                      <span className="text-xs font-bold uppercase tracking-[0.18em] text-[#D97732]">
                        {selectedGalleryMachine.number} / 09
                      </span>
                      <h3 className="text-xl font-semibold text-[#20201D] mt-1">
                        {selectedGalleryMachine.name}
                      </h3>
                      {selectedGalleryMachine.note && (
                        <p className="text-xs text-[#69665F] mt-1">
                          {selectedGalleryMachine.note}
                        </p>
                      )}
                    </div>
                    <span className="text-[11px] text-[#69665F] uppercase tracking-[0.12em]">
                      Illustrative Production View
                    </span>
                  </div>
                </div>
              </TiltCard3D>
            </div>

            {/* Right 9-Machine Interactive Grid Selector */}
            <div className="lg:col-span-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-2.5">
              {GALLERY_MACHINES.map((machine, idx) => {
                const isSelected = idx === galleryIndex;
                return (
                  <button
                    key={machine.number}
                    type="button"
                    onClick={() => setGalleryIndex(idx)}
                    className={cn(
                      "w-full flex items-center justify-between border px-5 py-3.5 text-left transition-all duration-200 cursor-pointer active:scale-[0.99]",
                      isSelected
                        ? "border-[#D97732] bg-[#20201D] text-[#FFFFFF]"
                        : "border-[#E8E0D4] bg-[#FFFFFF] text-[#20201D] hover:border-[#D97732]"
                    )}
                  >
                    <div className="flex items-center gap-4">
                      <span
                        className={cn(
                          "font-heading text-xs font-bold tracking-[0.18em]",
                          isSelected ? "text-[#D97732]" : "text-[#69665F]"
                        )}
                      >
                        {machine.number}
                      </span>
                      <span className="text-sm font-semibold">
                        {machine.name}
                      </span>
                    </div>
                    <span
                      className={cn(
                        "h-2 w-2 rounded-full",
                        isSelected ? "bg-[#D97732]" : "bg-[#E8E0D4]"
                      )}
                    />
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* 3. INTERACTIVE MACHINERY SHOWCASE (#FFFAF0) */}
      <section className="bg-[#FFFAF0] py-20 lg:py-28 border-b border-[#E8E0D4]">
        <div className="mx-auto max-w-[1380px] px-6 sm:px-10 lg:px-14">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end mb-14">
            <div className="lg:col-span-7">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#D97732] mb-3">
                IN-HOUSE CAPABILITIES / 01—09
              </p>
              <GsapTextReveal
                as="h2"
                mode="lines"
                text="Powered by precision. Built in-house."
                lines={["Powered by precision.", "Built in-house."]}
                className="editorial-h2 text-[#20201D]"
              />
            </div>

            <div className="lg:col-span-5">
              <p className="text-base text-[#69665F] leading-relaxed">
                A closer look at the machinery behind our print, fabrication and
                campaign production capabilities.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            {/* Interactive Accordion & Hover List */}
            <div className="lg:col-span-7 divide-y divide-[#E8E0D4] border-y border-[#E8E0D4]">
              {CAPABILITY_SHOWCASE.map((item, idx) => {
                const isActive = idx === activeShowcaseIdx;
                const isExpanded = idx === expandedIdx;

                return (
                  <div
                    key={item.number}
                    onMouseEnter={() => setActiveShowcaseIdx(idx)}
                    onClick={() => {
                      setActiveShowcaseIdx(idx);
                      setExpandedIdx(idx);
                    }}
                    className={cn(
                      "transition-colors duration-200 cursor-pointer px-4 sm:px-5 py-5",
                      isActive ? "bg-[#F5EFE3]/75" : "bg-transparent hover:bg-[#F5EFE3]/40"
                    )}
                  >
                    <div className="flex items-center justify-between gap-4">
                      <div className="flex items-baseline gap-4 sm:gap-6">
                        <span
                          className={cn(
                            "font-heading text-sm font-bold tracking-[0.16em]",
                            isActive ? "text-[#D97732]" : "text-[#69665F]"
                          )}
                        >
                          {item.number}
                        </span>
                        <div>
                          <span className="block text-[11px] font-semibold uppercase tracking-[0.16em] text-[#69665F]">
                            {item.capabilityLabel}
                          </span>
                          <h3 className="text-base sm:text-lg font-semibold text-[#20201D] mt-0.5">
                            {item.capabilityLabel} — {item.name}
                          </h3>
                        </div>
                      </div>

                      <button
                        type="button"
                        aria-label={
                          isExpanded
                            ? `Collapse details for ${item.name}`
                            : `Expand details for ${item.name}`
                        }
                        aria-expanded={isExpanded}
                        onClick={(e) => handleToggleExpand(idx, e)}
                        className={cn(
                          "inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-sm border transition-colors cursor-pointer",
                          isExpanded
                            ? "border-[#D97732] bg-[#D97732] text-[#FFFFFF]"
                            : "border-[#E8E0D4] bg-[#FFFFFF] text-[#20201D] hover:border-[#D97732]"
                        )}
                      >
                        {isExpanded ? (
                          <Minus className="h-4 w-4" />
                        ) : (
                          <Plus className="h-4 w-4" />
                        )}
                      </button>
                    </div>

                    <AnimatePresence initial={false}>
                      {isExpanded && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: "auto", opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{
                            duration: 0.28,
                            ease: [0.22, 1, 0.36, 1],
                          }}
                          className="overflow-hidden"
                        >
                          <div className="pt-4 pl-9 sm:pl-11 pr-2 space-y-2">
                            <p className="text-sm text-[#20201D]/85 leading-relaxed">
                              {item.summary}
                            </p>
                            {item.referenceNote && (
                              <p className="text-xs text-[#69665F] leading-relaxed">
                                {item.referenceNote}
                              </p>
                            )}
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                );
              })}
            </div>

            {/* Sticky Featured Visual Card (Desktop) / Inline Frame */}
            <div className="lg:col-span-5 lg:sticky lg:top-28">
              <TiltCard3D maxTilt={4}>
                <div className="border border-[#E8E0D4] bg-[#FFFFFF]">
                  <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#F5EFE3]">
                    <AnimatePresence mode="wait">
                      <motion.div
                        key={selectedShowcaseMachine.number}
                        initial={{ opacity: 0, scale: 1.03 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0 }}
                        transition={{
                          duration: 0.35,
                          ease: [0.22, 1, 0.36, 1],
                        }}
                        className="relative h-full w-full"
                      >
                        <Image
                          src={selectedShowcaseMachine.image}
                          alt={selectedShowcaseMachine.imageAlt}
                          fill
                          sizes="(max-width: 1024px) 100vw, 40vw"
                          loading="lazy"
                          className="object-cover"
                        />
                      </motion.div>
                    </AnimatePresence>
                  </div>

                  <div className="p-6 sm:p-7 space-y-2 border-t border-[#E8E0D4]">
                    <div className="flex items-center justify-between text-xs uppercase tracking-[0.16em]">
                      <span className="font-bold text-[#D97732]">
                        {selectedShowcaseMachine.number} •{" "}
                        {selectedShowcaseMachine.capabilityLabel}
                      </span>
                      <span className="text-[#69665F]">In-House</span>
                    </div>
                    <h3 className="editorial-h3 text-[#20201D]">
                      {selectedShowcaseMachine.name}
                    </h3>
                    <p className="text-sm text-[#69665F] leading-relaxed">
                      {selectedShowcaseMachine.summary}
                    </p>
                    <p className="pt-2 text-[11px] text-[#69665F]/80 border-t border-[#E8E0D4]">
                      Illustrative production photograph representing facility
                      capabilities.
                    </p>
                  </div>
                </div>
              </TiltCard3D>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
