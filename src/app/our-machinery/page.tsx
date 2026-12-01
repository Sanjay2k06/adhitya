import type { Metadata } from "next";
import { CheckCircle2, Factory, ShieldCheck, Truck } from "lucide-react";
import { FadeUpReveal } from "@/components/motion/FadeUpReveal";
import { StaggeredTextReveal } from "@/components/motion/StaggeredTextReveal";
import { ParallaxImage } from "@/components/motion/ParallaxImage";
import { StaggerGrid, StaggerItem } from "@/components/motion/StaggerGrid";
import { WorkshopToVenueSequence } from "@/components/motion/WorkshopToVenueSequence";
import { CtaLink } from "@/components/common/CtaButton";
import { FACILITY_BAYS } from "@/lib/data";

export const metadata: Metadata = {
  title: "Our Machinery",
  description:
    "Explore Aditya Outdoors' in-house machinery at our 42,000 sq. ft. Taloja MIDC plant: 5-axis CNC gantries, fiber laser cutters, grand-format UV presses, and downdraft paint booths.",
};

export default function OurMachineryPage() {
  return (
    <>
      {/* 1. MACHINERY HERO & PARALLAX WORKSHOP REVEAL (#FFFAF0) */}
      <section className="bg-[#FFFAF0] pt-12 pb-20 lg:pt-18 lg:pb-28 border-b border-[#E8E0D4]">
        <div className="mx-auto max-w-[1380px] px-6 sm:px-10 lg:px-14">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-end mb-14">
            <div className="lg:col-span-8">
              <FadeUpReveal immediate>
                <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#D97732] mb-4">
                  Our Machinery & Taloja Production Campus
                </p>
              </FadeUpReveal>
              <StaggeredTextReveal
                as="h1"
                immediate
                delay={0.08}
                className="editorial-h1 text-[#20201D]"
                lines={[
                  "Industrial Machinery",
                  "Engineered for",
                  "Zero-Defect Delivery.",
                ]}
              />
            </div>

            <div className="lg:col-span-4 space-y-5">
              <FadeUpReveal immediate delay={0.22}>
                <p className="editorial-lead text-[#69665F]">
                  Five dedicated machinery bays inside our 42,000 sq. ft.
                  plant—eliminating outsourcing delays and guaranteeing dry-fit
                  structural verification before dispatch.
                </p>
              </FadeUpReveal>
              <FadeUpReveal immediate delay={0.3}>
                <CtaLink href="/contact">Schedule a Machinery Walkthrough</CtaLink>
              </FadeUpReveal>
            </div>
          </div>

          <ParallaxImage
            src="/images/infra-workshop.jpg"
            alt="High-bay structural steel and 5-axis CNC fabrication machinery at Taloja MIDC"
            aspectClassName="aspect-[16/9] lg:aspect-[21/10]"
            sizes="(max-width: 768px) 100vw, 92vw"
            priority
            className="border border-[#E8E0D4]"
          />

          <div className="mt-5 grid grid-cols-1 sm:grid-cols-3 gap-4 border-t border-[#E8E0D4] pt-5 text-xs text-[#69665F]">
            <div>
              <span className="font-semibold text-[#20201D]">Plant Location:</span>{" "}
              Plot 18, Taloja MIDC, Navi Mumbai
            </div>
            <div>
              <span className="font-semibold text-[#20201D]">Clear Bay Height:</span>{" "}
              11.5 Metres Under 10-Ton EOT Hook
            </div>
            <div>
              <span className="font-semibold text-[#20201D]">Pre-Build Standard:</span>{" "}
              100% Full-Scale Dry Assembly
            </div>
          </div>
        </div>
      </section>

      {/* 2. STAGGERED MACHINERY & PRODUCTION BAYS (#F5EFE3) */}
      <section className="bg-[#F5EFE3] py-20 lg:py-28 border-b border-[#E8E0D4]">
        <div className="mx-auto max-w-[1380px] px-6 sm:px-10 lg:px-14">
          <FadeUpReveal className="max-w-2xl mb-14">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#D97732] mb-3">
              In-House Equipment Lineup
            </p>
            <h2 className="editorial-h2 text-[#20201D]">
              Five Machinery Bays Operating in Parallel.
            </h2>
          </FadeUpReveal>

          <StaggerGrid className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {FACILITY_BAYS.map((bay) => (
              <StaggerItem
                key={bay.id}
                className="bg-[#FFFFFF] border border-[#E8E0D4] p-7 sm:p-8 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between border-b border-[#E8E0D4] pb-4 mb-5">
                    <span className="text-xs font-bold uppercase tracking-[0.18em] text-[#D97732]">
                      {bay.number}
                    </span>
                    <span className="text-xs font-medium text-[#69665F]">
                      {bay.area}
                    </span>
                  </div>
                  <h3 className="text-xl font-semibold text-[#20201D] mb-3">
                    {bay.name}
                  </h3>
                  <p className="text-sm text-[#69665F] leading-relaxed mb-5">
                    {bay.summary}
                  </p>
                </div>

                <div className="space-y-4">
                  <ul className="space-y-2 border-t border-[#E8E0D4] pt-4 text-xs text-[#20201D]">
                    {bay.equipment.map((eq) => (
                      <li key={eq} className="flex items-start gap-2">
                        <CheckCircle2 className="h-3.5 w-3.5 text-[#D97732] shrink-0 mt-0.5" />
                        <span>{eq}</span>
                      </li>
                    ))}
                  </ul>
                  <div className="bg-[#FFFAF0] border border-[#E8E0D4] px-3.5 py-2 text-[11px] font-semibold uppercase tracking-[0.14em] text-[#A64B27]">
                    Tolerance: {bay.tolerance}
                  </div>
                </div>
              </StaggerItem>
            ))}

            {/* Sixth grid summary tile for balanced 3x2 grid */}
            <StaggerItem className="bg-[#24231F] text-[#FFFFFF] p-7 sm:p-8 flex flex-col justify-between">
              <div>
                <span className="inline-block text-xs font-bold uppercase tracking-[0.18em] text-[#D97732] mb-4">
                  LOGISTICS & RIGGING
                </span>
                <h3 className="text-xl font-semibold text-[#FFFFFF] mb-3">
                  Dedicated Fleet & Certified Field Crews
                </h3>
                <p className="text-sm text-[#FFFFFF]/75 leading-relaxed">
                  Custom foam-lined crating, GPS-tracked air-ride containers,
                  and 24-city site rigging teams certified for aviation, expo,
                  and high-rise municipal compliance.
                </p>
              </div>
              <div className="mt-8 pt-4 border-t border-[#FFFFFF]/12">
                <CtaLink href="/contact" size="default" className="w-full justify-between">
                  Book Plant Inspection
                </CtaLink>
              </div>
            </StaggerItem>
          </StaggerGrid>
        </div>
      </section>

      {/* 3. WORKSHOP-TO-VENUE STORYTELLING SEQUENCE (#24231F GSAP ScrollTrigger) */}
      <section className="bg-[#24231F] text-[#FFFFFF] py-20 lg:py-28">
        <div className="mx-auto max-w-[1380px] px-6 sm:px-10 lg:px-14">
          <FadeUpReveal className="max-w-2xl mb-14">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#D97732] mb-3">
              Workshop-to-Venue Sequence
            </p>
            <h2 className="editorial-h2 text-[#FFFFFF]">
              How Raw Steel & Timber Become Show-Ready Architecture.
            </h2>
          </FadeUpReveal>

          <WorkshopToVenueSequence />
        </div>
      </section>

      {/* 4. COMPLIANCE & GOVERNANCE (#FFFAF0) */}
      <section className="bg-[#FFFAF0] py-20 lg:py-24">
        <div className="mx-auto max-w-[1380px] px-6 sm:px-10 lg:px-14">
          <StaggerGrid className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <StaggerItem className="border border-[#E8E0D4] bg-[#FFFFFF] p-8">
              <Factory className="h-6 w-6 text-[#D97732] mb-4" />
              <h3 className="text-lg font-semibold text-[#20201D] mb-2">
                Client Dry-Fit Sign-Offs
              </h3>
              <p className="text-sm text-[#69665F] leading-relaxed">
                Every flagship pavilion is erected inside Bay 05 for client and
                architect walkthroughs—with live DMX lighting calibration—prior
                to crating.
              </p>
            </StaggerItem>

            <StaggerItem className="border border-[#E8E0D4] bg-[#FFFFFF] p-8">
              <ShieldCheck className="h-6 w-6 text-[#D97732] mb-4" />
              <h3 className="text-lg font-semibold text-[#20201D] mb-2">
                Structural & Fire Compliance
              </h3>
              <p className="text-sm text-[#69665F] leading-relaxed">
                Stamped wind-load reports, Class-A fire-retardant textile
                certifications, and insulated electrical distribution boards come
                standard.
              </p>
            </StaggerItem>

            <StaggerItem className="border border-[#E8E0D4] bg-[#FFFFFF] p-8">
              <Truck className="h-6 w-6 text-[#D97732] mb-4" />
              <h3 className="text-lg font-semibold text-[#20201D] mb-2">
                Pan-India Night Rigging
              </h3>
              <p className="text-sm text-[#69665F] leading-relaxed">
                Color-coded modular joints allow our touring rigging engineers
                to erect complex structures cleanly inside tight airport or
                mall windows.
              </p>
            </StaggerItem>
          </StaggerGrid>
        </div>
      </section>
    </>
  );
}
