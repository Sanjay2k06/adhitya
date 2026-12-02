import type { Metadata } from "next";
import { FadeUpReveal } from "@/components/motion/FadeUpReveal";
import { GsapTextReveal } from "@/components/motion/GsapReveals";
import { WorkShowcaseClient } from "@/components/work/WorkShowcaseClient";
import { WorkCompleteArchive } from "@/components/work/WorkCompleteArchive";
import { CtaLink } from "@/components/common/CtaButton";

export const metadata: Metadata = {
  title: "Our Work",
  description:
    "A selection of brand environments, automotive experiences, retail activations, roadshows and signage brought to life by Aditya Outdoors.",
};

export default function WorkPage() {
  return (
    <>
      {/* 1. PORTFOLIO HERO & STICKY SCROLL SHOWCASE (#FFFAF0) */}
      <section className="bg-[#FFFAF0] pt-12 pb-20 lg:pt-18 lg:pb-28 border-b border-[#E8E0D4]">
        <div className="mx-auto max-w-[1380px] px-6 sm:px-10 lg:px-14">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end mb-14">
            <div className="lg:col-span-8">
              <GsapTextReveal
                as="p"
                mode="chars"
                waitForSplash
                immediate
                text="OUR WORK"
                className="text-xl sm:text-2xl lg:text-3xl font-bold uppercase tracking-[0.18em] text-[#D97732] mb-4"
              />
              <GsapTextReveal
                as="h1"
                mode="chars"
                waitForSplash
                immediate
                delay={0.06}
                text="Ideas made real. Work that gets noticed."
                lines={["Ideas made real.", "Work that gets noticed."]}
                className="editorial-h1 text-[#20201D]"
              />
            </div>

            <div className="lg:col-span-4">
              <GsapTextReveal
                as="p"
                mode="words"
                waitForSplash
                immediate
                delay={0.16}
                text="A selection of brand environments, automotive experiences, retail activations, roadshows and signage brought to life by Aditya Outdoors."
                className="editorial-lead text-[#69665F]"
              />
            </div>
          </div>
        </div>

        <WorkShowcaseClient />
      </section>

      {/* 2. COMPLETE 198-PHOTO PORTFOLIO ARCHIVE */}
      <WorkCompleteArchive />

      {/* 3. CLOSING STATEMENT (#F5EFE3) */}
      <section className="bg-[#F5EFE3] py-20 lg:py-24">
        <div className="mx-auto max-w-[1380px] px-6 sm:px-10 lg:px-14 flex flex-col lg:flex-row lg:items-center justify-between gap-8">
          <FadeUpReveal className="max-w-2xl">
            <h2 className="editorial-h2 text-[#20201D]">
              One partner. Every BTL discipline.
            </h2>
          </FadeUpReveal>

          <FadeUpReveal delay={0.1} className="flex flex-wrap gap-3.5">
            <CtaLink href="/contact">Talk to Our Team</CtaLink>
            <CtaLink href="/services" variant="outline">
              Explore Our Services
            </CtaLink>
          </FadeUpReveal>
        </div>
      </section>
    </>
  );
}
