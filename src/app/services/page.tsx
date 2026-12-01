import type { Metadata } from "next";
import { Check, Layers3 } from "lucide-react";
import { FadeUpReveal } from "@/components/motion/FadeUpReveal";
import { StaggeredTextReveal } from "@/components/motion/StaggeredTextReveal";
import { ImageReveal } from "@/components/motion/ImageReveal";
import { StaggerGrid, StaggerItem } from "@/components/motion/StaggerGrid";
import { CtaLink } from "@/components/common/CtaButton";
import { PROCESS_STEPS, SERVICES } from "@/lib/data";
import { cn } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Our Services",
  description:
    "Explore Aditya Outdoors' end-to-end capabilities across OOH & Transit Media, Experiential Pavilions, Architectural Signage, and Exhibition & Retail Environments.",
};

export default function ServicesPage() {
  return (
    <>
      {/* 1. EDITORIAL HERO (#FFFAF0) */}
      <section className="bg-[#FFFAF0] pt-12 pb-16 lg:pt-18 lg:pb-24 border-b border-[#E8E0D4]">
        <div className="mx-auto max-w-[1380px] px-6 sm:px-10 lg:px-14">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-end">
            <div className="lg:col-span-8">
              <FadeUpReveal immediate>
                <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#D97732] mb-4">
                  Our Services & Capabilities
                </p>
              </FadeUpReveal>
              <StaggeredTextReveal
                as="h1"
                immediate
                delay={0.08}
                className="editorial-h1 text-[#20201D]"
                lines={[
                  "Turnkey Creative",
                  "Production Across",
                  "Four Disciplines.",
                ]}
              />
            </div>

            <div className="lg:col-span-4 space-y-5">
              <FadeUpReveal immediate delay={0.2}>
                <p className="editorial-lead text-[#69665F]">
                  Every engagement is backed by stamped structural drawings,
                  in-house CNC & metal fabrication, and certified on-site
                  rigging crews.
                </p>
              </FadeUpReveal>
              <FadeUpReveal immediate delay={0.28}>
                <CtaLink href="/contact">Request Production Estimate</CtaLink>
              </FadeUpReveal>
            </div>
          </div>
        </div>
      </section>

      {/* 2. SEQUENTIAL SERVICE SHOWCASES (ALTERNATING #F5EFE3 & #FFFAF0) */}
      {SERVICES.map((service, index) => {
        const isWarmBeige = index % 2 === 0;
        const isReversed = index % 2 === 1;

        return (
          <section
            key={service.id}
            id={service.slug}
            className={cn(
              "py-20 lg:py-28 border-b border-[#E8E0D4] scroll-mt-32",
              isWarmBeige ? "bg-[#F5EFE3]" : "bg-[#FFFAF0]"
            )}
          >
            <div className="mx-auto max-w-[1380px] px-6 sm:px-10 lg:px-14">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
                {/* Visual Column */}
                <div
                  className={cn(
                    "lg:col-span-6",
                    isReversed ? "lg:order-2" : "lg:order-1"
                  )}
                >
                  <ImageReveal
                    src={service.image}
                    alt={service.imageAlt}
                    aspectClassName="aspect-[4/3]"
                    sizes="(max-width: 1024px) 100vw, 48vw"
                    className="border border-[#E8E0D4]"
                  />
                </div>

                {/* Editorial Details Column */}
                <div
                  className={cn(
                    "lg:col-span-6 space-y-7",
                    isReversed ? "lg:order-1" : "lg:order-2"
                  )}
                >
                  <FadeUpReveal>
                    <div className="flex items-center gap-3 mb-3">
                      <span className="inline-flex h-8 w-8 items-center justify-center bg-[#D97732] text-xs font-bold text-[#FFFFFF]">
                        {service.number}
                      </span>
                      <span className="text-xs font-semibold uppercase tracking-[0.18em] text-[#69665F]">
                        {service.shortTitle}
                      </span>
                    </div>
                    <h2 className="editorial-h2 text-[#20201D]">
                      {service.title}
                    </h2>
                  </FadeUpReveal>

                  <FadeUpReveal delay={0.08}>
                    <p className="text-base text-[#20201D] font-medium leading-relaxed">
                      {service.tagline}
                    </p>
                    <p className="mt-3 text-sm sm:text-base text-[#69665F] leading-relaxed">
                      {service.description}
                    </p>
                  </FadeUpReveal>

                  {/* Deliverables */}
                  <FadeUpReveal delay={0.14}>
                    <div className="border-t border-[#E8E0D4] pt-6">
                      <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#20201D] mb-4">
                        Core Deliverables
                      </p>
                      <ul className="space-y-2.5">
                        {service.deliverables.map((item) => (
                          <li
                            key={item}
                            className="flex items-start gap-3 text-sm text-[#20201D]"
                          >
                            <Check className="h-4 w-4 text-[#D97732] shrink-0 mt-0.5" />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </FadeUpReveal>

                  {/* Technical Specs Grid */}
                  <FadeUpReveal delay={0.2}>
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 border border-[#E8E0D4] bg-[#FFFFFF] p-5">
                      {service.specs.map((spec) => (
                        <div key={spec.label}>
                          <span className="block text-[11px] uppercase tracking-[0.15em] text-[#69665F]">
                            {spec.label}
                          </span>
                          <span className="mt-1 block text-sm font-semibold text-[#20201D]">
                            {spec.value}
                          </span>
                        </div>
                      ))}
                    </div>
                  </FadeUpReveal>

                  <FadeUpReveal delay={0.24}>
                    <CtaLink
                      href={`/contact?service=${service.slug}`}
                      variant="dark"
                    >
                      Inquire About {service.shortTitle}
                    </CtaLink>
                  </FadeUpReveal>
                </div>
              </div>
            </div>
          </section>
        );
      })}

      {/* 3. ANIMATED EXECUTION PROCESS (#24231F) */}
      <section className="bg-[#24231F] text-[#FFFFFF] py-20 lg:py-28">
        <div className="mx-auto max-w-[1380px] px-6 sm:px-10 lg:px-14">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-14">
            <FadeUpReveal>
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#D97732] mb-3">
                Execution Discipline
              </p>
              <h2 className="editorial-h2 text-[#FFFFFF] max-w-2xl">
                How Every Commission Moves From Brief to Show-Ready Handover.
              </h2>
            </FadeUpReveal>
            <FadeUpReveal delay={0.1} className="flex items-center gap-2 text-xs uppercase tracking-[0.16em] text-[#FFFFFF]/65">
              <Layers3 className="h-4 w-4 text-[#D97732]" />
              <span>Single Project Director Throughout</span>
            </FadeUpReveal>
          </div>

          <StaggerGrid className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {PROCESS_STEPS.map((step) => (
              <StaggerItem
                key={step.step}
                className="border border-[#FFFFFF]/12 bg-[#2C2B26] p-7 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between mb-5">
                    <span className="font-heading text-2xl font-bold text-[#D97732]">
                      {step.step}
                    </span>
                    <span className="text-[11px] uppercase tracking-[0.16em] text-[#FFFFFF]/55">
                      {step.duration}
                    </span>
                  </div>
                  <h3 className="text-lg font-semibold text-[#FFFFFF] mb-2.5">
                    {step.title}
                  </h3>
                  <p className="text-sm text-[#FFFFFF]/75 leading-relaxed">
                    {step.description}
                  </p>
                </div>
                <div className="mt-6 pt-4 border-t border-[#FFFFFF]/10 text-xs text-[#F5EFE3]">
                  Output: {step.deliverable}
                </div>
              </StaggerItem>
            ))}
          </StaggerGrid>
        </div>
      </section>

      {/* 4. CLOSING BRIEF CTA (#FFFAF0) */}
      <section className="bg-[#FFFAF0] py-20 lg:py-24">
        <div className="mx-auto max-w-[1380px] px-6 sm:px-10 lg:px-14 flex flex-col lg:flex-row lg:items-center justify-between gap-8">
          <FadeUpReveal className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#D97732] mb-3">
              Ready to Build
            </p>
            <h2 className="editorial-h2 text-[#20201D]">
              Have Elevation Drawings or a Rough Concept?
            </h2>
            <p className="mt-3 text-base text-[#69665F]">
              Share your target city, footprint, and handover date for a
              detailed engineering and production schedule within 48 hours.
            </p>
          </FadeUpReveal>

          <FadeUpReveal delay={0.12} className="flex flex-wrap gap-4">
            <CtaLink href="/contact">Submit a Project Brief</CtaLink>
            <CtaLink href="/our-machinery" variant="outline">
              Inspect Our Machinery
            </CtaLink>
          </FadeUpReveal>
        </div>
      </section>
    </>
  );
}
