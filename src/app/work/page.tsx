import type { Metadata } from "next";
import { FadeUpReveal } from "@/components/motion/FadeUpReveal";
import { StaggeredTextReveal } from "@/components/motion/StaggeredTextReveal";
import { ImageReveal } from "@/components/motion/ImageReveal";
import { WorkShowcaseClient } from "@/components/work/WorkShowcaseClient";
import { CtaLink } from "@/components/common/CtaButton";
import { PROJECTS } from "@/lib/data";

export const metadata: Metadata = {
  title: "Our Work",
  description:
    "Explore selected architectural brand pavilions, airport transit canopies, outdoor media monoliths, and flagship retail builds by Aditya Outdoors.",
};

export default function WorkPage() {
  const spotlight = PROJECTS[0];

  return (
    <>
      {/* 1. PORTFOLIO HERO & FILTERABLE GRID (#FFFAF0) */}
      <section className="bg-[#FFFAF0] pt-12 pb-20 lg:pt-18 lg:pb-28 border-b border-[#E8E0D4]">
        <div className="mx-auto max-w-[1380px] px-6 sm:px-10 lg:px-14">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end mb-12">
            <div className="lg:col-span-8">
              <FadeUpReveal immediate>
                <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#D97732] mb-4">
                  Selected Portfolio
                </p>
              </FadeUpReveal>
              <StaggeredTextReveal
                as="h1"
                immediate
                delay={0.08}
                className="editorial-h1 text-[#20201D]"
                lines={[
                  "Physical Presence,",
                  "Documented Across",
                  "Cities & Venues.",
                ]}
              />
            </div>

            <div className="lg:col-span-4">
              <FadeUpReveal immediate delay={0.22}>
                <p className="editorial-lead text-[#69665F]">
                  Filter by discipline or select any project to review
                  structural challenge, material palette, and turnkey turnaround.
                </p>
              </FadeUpReveal>
            </div>
          </div>

          <WorkShowcaseClient />
        </div>
      </section>

      {/* 2. EDITORIAL CASE STUDY SPOTLIGHT (#F5EFE3) */}
      <section className="bg-[#F5EFE3] py-20 lg:py-28 border-b border-[#E8E0D4]">
        <div className="mx-auto max-w-[1380px] px-6 sm:px-10 lg:px-14">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
            <div className="lg:col-span-6 space-y-6">
              <FadeUpReveal>
                <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#D97732] mb-3">
                  Engineering Case Spotlight
                </p>
                <h2 className="editorial-h2 text-[#20201D]">
                  {spotlight.title}
                </h2>
              </FadeUpReveal>

              <FadeUpReveal delay={0.1}>
                <p className="text-base text-[#20201D] leading-relaxed">
                  {spotlight.challenge}
                </p>
                <p className="mt-4 text-sm text-[#69665F] leading-relaxed">
                  {spotlight.execution}
                </p>
              </FadeUpReveal>

              <FadeUpReveal delay={0.18}>
                <div className="grid grid-cols-2 gap-6 border-t border-[#E8E0D4] pt-6">
                  <div>
                    <span className="block text-[11px] uppercase tracking-[0.16em] text-[#69665F]">
                      Footprint & Height
                    </span>
                    <span className="mt-1 block text-lg font-semibold text-[#20201D]">
                      {spotlight.scale}
                    </span>
                  </div>
                  <div>
                    <span className="block text-[11px] uppercase tracking-[0.16em] text-[#69665F]">
                      Workshop-to-Floor
                    </span>
                    <span className="mt-1 block text-lg font-semibold text-[#D97732]">
                      {spotlight.turnaround}
                    </span>
                  </div>
                </div>
              </FadeUpReveal>
            </div>

            <div className="lg:col-span-6">
              <ImageReveal
                src="/images/infra-print-rigging.jpg"
                alt="Engineers inspecting architectural graphic panels and aluminum box trusses prior to pavilion dispatch"
                aspectClassName="aspect-[4/3]"
                sizes="(max-width: 1024px) 100vw, 48vw"
                className="border border-[#E8E0D4]"
              />
            </div>
          </div>
        </div>
      </section>

      {/* 3. CLOSING CONTRAST BAND (#24231F) */}
      <section className="bg-[#24231F] text-[#FFFFFF] py-20 lg:py-24">
        <div className="mx-auto max-w-[1380px] px-6 sm:px-10 lg:px-14 flex flex-col lg:flex-row lg:items-center justify-between gap-8">
          <FadeUpReveal className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#D97732] mb-3">
              Next Commission
            </p>
            <h2 className="editorial-h2 text-[#FFFFFF]">
              Planning an Exhibition Pavilion, Transit Takeover, or Campus Rollout?
            </h2>
          </FadeUpReveal>

          <FadeUpReveal delay={0.12}>
            <CtaLink href="/contact">Share Your Project Brief</CtaLink>
          </FadeUpReveal>
        </div>
      </section>
    </>
  );
}
