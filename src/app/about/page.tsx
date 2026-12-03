import type { Metadata } from "next";
import { Award, Building2, Shield } from "lucide-react";
import { FadeUpReveal } from "@/components/motion/FadeUpReveal";
import { GsapTextReveal } from "@/components/motion/GsapReveals";
import { ImageReveal } from "@/components/motion/ImageReveal";
import { IntegratedModelSequence } from "@/components/motion/IntegratedModelSequence";
import { AboutScrollPortraitWall } from "@/components/about/AboutScrollPortraitWall";
import { AboutMilestonesScroll } from "@/components/about/AboutMilestonesScroll";
import { SectorsSlideshow } from "@/components/about/SectorsSlideshow";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "Discover the architectural philosophy, integrated studio-to-plant operating model, and decade-long track record of Aditya Outdoors.",
};

export default function AboutPage() {
  return (
    <>
      {/* 1. EDITORIAL HERO + COMPANY STUDIO IMAGE (#FFFAF0) */}
      <section className="bg-[#FFFAF0] pt-12 pb-20 lg:pt-18 lg:pb-28 border-b border-[#E8E0D4]">
        <div className="mx-auto max-w-[1380px] px-6 sm:px-10 lg:px-14">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-end mb-14">
            <div className="lg:col-span-8">
              <GsapTextReveal
                as="p"
                mode="chars"
                waitForSplash
                immediate
                text="About Aditya Outdoors"
                className="text-xs font-semibold uppercase tracking-[0.22em] text-[#D97732] mb-4"
              />
              <GsapTextReveal
                as="h1"
                mode="chars"
                waitForSplash
                immediate
                delay={0.08}
                text="A Studio Mindset Anchored in Heavy Fabrication."
                className="editorial-h1 text-[#20201D]"
                lines={[
                  "A Studio Mindset",
                  "Anchored in Heavy",
                  "Fabrication.",
                ]}
              />
            </div>

            <div className="lg:col-span-4">
              <GsapTextReveal
                as="p"
                mode="words"
                waitForSplash
                immediate
                delay={0.18}
                text="An integrated BTL, corporate events, branding and in-house production agency — uniting UV, CNC and laser machinery with pan-India execution under one roof."
                className="editorial-lead text-[#69665F]"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            <div className="lg:col-span-7">
              <ImageReveal
                src="/images/projects/3d-signages/ramaiah-hospital-1.jpeg"
                alt="Structural steel rigging and illuminated 3D signage installation by Aditya Outdoors"
                aspectClassName="aspect-[4/3]"
                sizes="(max-width: 1024px) 100vw, 56vw"
                priority
                immediate
                delay={0.18}
                className="border border-[#E8E0D4]"
              />
            </div>

            <div className="lg:col-span-5 space-y-6">
              <FadeUpReveal delay={0.12}>
                <h2 className="editorial-h2 text-[#20201D]">
                  Built to Close the Gap Between Concept & Concrete.
                </h2>
              </FadeUpReveal>
              <FadeUpReveal delay={0.18}>
                <p className="text-base sm:text-lg text-[#69665F] leading-relaxed">
                  Great campaigns lose momentum when split across disconnected
                  vendors. Aditya Outdoors unites creative concepting, dedicated
                  project management, and our own in-house machinery plant—delivering
                  large-format printing, CNC &amp; laser fabrication, 3D signage,
                  corporate events &amp; conferences, and retail rollouts under one
                  accountable team.
                </p>
              </FadeUpReveal>
              <FadeUpReveal delay={0.24}>
                <div className="border-t border-[#E8E0D4] pt-6 space-y-3.5 text-base sm:text-lg font-medium text-[#20201D]">
                  <div className="flex items-center gap-3">
                    <Building2 className="h-5 w-5 text-[#D97732] shrink-0" />
                    <span>In-House Print, CNC &amp; Fabrication Plant • Bengaluru</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <Shield className="h-5 w-5 text-[#D97732] shrink-0" />
                    <span>Corporate Events, Stage Production &amp; Conference Décor</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <Award className="h-5 w-5 text-[#D97732] shrink-0" />
                    <span>
                      4 lakh+ sq. ft. monthly capacity &amp; Pan-India execution crews
                    </span>
                  </div>
                </div>
              </FadeUpReveal>
            </div>
          </div>
        </div>
      </section>

      {/* 2. SCROLL PORTRAIT WALL (Sticky mix-blend-exclusion title + scrubbed scale 0->1->0 portraits) */}
      <AboutScrollPortraitWall />

      {/* 3. INTEGRATED BUSINESS MODEL (#FFFAF0 - No numbers, continuous custody animation) */}
      <section className="bg-[#FFFAF0] py-20 lg:py-28 border-b border-[#E8E0D4]">
        <div className="mx-auto max-w-[1380px] px-6 sm:px-10 lg:px-14">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end mb-14">
            <FadeUpReveal className="lg:col-span-7">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#D97732] mb-3">
                Integrated Business Model
              </p>
              <h2 className="editorial-h2 text-[#20201D]">
                One Continuous Chain of Custody From Sketch to Site.
              </h2>
            </FadeUpReveal>
            <FadeUpReveal delay={0.1} className="lg:col-span-5">
              <p className="text-sm text-[#69665F] leading-relaxed">
                By keeping CAD engineering, steelwork, CNC millwork, print, and
                fleet dispatch internal, we eliminate vendor handoff delays and
                protect finish consistency.
              </p>
            </FadeUpReveal>
          </div>

          <IntegratedModelSequence />
        </div>
      </section>

      {/* 4. COMPANY MILESTONES (Fixed Left Heading + Scrollable Milestones) */}
      <AboutMilestonesScroll />

      {/* 5. SECTORS WE PARTNER WITH (Animated Slideshow) */}
      <SectorsSlideshow />
    </>
  );
}
