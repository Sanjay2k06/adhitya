import type { Metadata } from "next";
import { FadeUpReveal } from "@/components/motion/FadeUpReveal";
import {
  GsapImageReveal,
  GsapTextReveal,
} from "@/components/motion/GsapReveals";
import { HoverRevealCards } from "@/components/machinery/HoverRevealCards";
import { CircularGallery } from "@/components/machinery/CircularGallery";
import { CtaLink } from "@/components/common/CtaButton";

export const metadata: Metadata = {
  title: "Our Machinery",
  description:
    "Explore Aditya Outdoors' in-house printing, cutting, finishing, and custom fabrication machinery including UV flatbed, CNC router, laser cutting, and lamination systems.",
};

export default function OurMachineryPage() {
  return (
    <>
      {/* 1. MACHINERY HERO (#FFFAF0) */}
      <section className="bg-[#FFFAF0] pt-12 pb-20 lg:pt-18 lg:pb-28 border-b border-[#E8E0D4]">
        <div className="mx-auto max-w-[1380px] px-6 sm:px-10 lg:px-14">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-end mb-12 lg:mb-16">
            <div className="lg:col-span-8">
              <GsapTextReveal
                as="p"
                mode="chars"
                waitForSplash
                immediate
                text="MACHINERY WE HAVE"
                className="text-sm sm:text-base font-bold uppercase tracking-[0.2em] text-[#D97732] mb-4"
              />
              <GsapTextReveal
                as="h1"
                mode="chars"
                waitForSplash
                immediate
                delay={0.06}
                text="Built for precision. Ready for impact."
                lines={["Built for precision.", "Ready for impact."]}
                className="editorial-h1 text-[#20201D]"
              />
            </div>

            <div className="lg:col-span-4 space-y-6">
              <GsapTextReveal
                as="p"
                mode="words"
                waitForSplash
                immediate
                delay={0.16}
                text="From vivid large-format printing to precision cutting and custom fabrication, our in-house machinery brings creative ideas to life with control, consistency and scale."
                className="editorial-lead text-[#69665F]"
              />
              <FadeUpReveal
                immediate
                delay={0.26}
                className="flex flex-wrap items-center justify-between gap-4"
              >
                <CtaLink href="/work">
                  Explore Our Work
                </CtaLink>
                <span className="text-xs font-semibold uppercase tracking-[0.18em] text-[#20201D]">
                  Print · Fabricate · Deliver
                </span>
              </FadeUpReveal>
            </div>
          </div>

          <GsapImageReveal
            src="/images/projects/3d-signages/swiggy-insta-mart.jpeg"
            alt="Signage Solutions — 3D illuminated signage fabrication inside Aditya Outdoors workshop"
            direction="vertical"
            aspectClassName="aspect-[16/10] lg:aspect-[16/9]"
            sizes="(max-width: 768px) 100vw, 92vw"
            priority
            immediate
            delay={0.14}
            className="border border-[#E8E0D4]"
          />
        </div>
      </section>

      {/* 2. HOVER REVEAL CARDS — THE MACHINES BEHIND THE WORK */}
      <HoverRevealCards />

      {/* 3. CIRCULAR GALLERY — POWERED BY PRECISION. BUILT IN-HOUSE. */}
      <CircularGallery />

      {/* 4. FINAL CALL TO ACTION (#24231F) */}
      <section className="bg-[#24231F] text-[#FFFFFF] py-20 lg:py-28">
        <div className="mx-auto max-w-[1380px] px-6 sm:px-10 lg:px-14 flex flex-col lg:flex-row lg:items-center justify-between gap-8">
          <div className="max-w-2xl space-y-4">
            <GsapTextReveal
              as="h2"
              mode="lines"
              text="Let's make something remarkable."
              lines={["Let's make something", "remarkable."]}
              className="editorial-h2 text-[#FFFFFF]"
            />
            <FadeUpReveal delay={0.1}>
              <p className="text-base text-[#FFFFFF]/75 leading-relaxed">
                From large-format printing to precision fabrication, our
                in-house capabilities help turn ambitious ideas into impactful
                brand experiences.
              </p>
            </FadeUpReveal>
          </div>

          <FadeUpReveal delay={0.16}>
            <CtaLink href="/contact">Talk to Our Team</CtaLink>
          </FadeUpReveal>
        </div>
      </section>
    </>
  );
}
