import type { Metadata } from "next";
import { Award, Building2, CheckCircle2, Shield } from "lucide-react";
import { FadeUpReveal } from "@/components/motion/FadeUpReveal";
import { StaggeredTextReveal } from "@/components/motion/StaggeredTextReveal";
import { ImageReveal } from "@/components/motion/ImageReveal";
import { StaggerGrid, StaggerItem } from "@/components/motion/StaggerGrid";
import { IntegratedModelSequence } from "@/components/motion/IntegratedModelSequence";
import { CtaLink } from "@/components/common/CtaButton";
import { CLIENT_SECTORS, MILESTONES, PHILOSOPHY_PILLARS } from "@/lib/data";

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
              <FadeUpReveal immediate>
                <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#D97732] mb-4">
                  About Aditya Outdoors
                </p>
              </FadeUpReveal>
              <StaggeredTextReveal
                as="h1"
                immediate
                delay={0.08}
                className="editorial-h1 text-[#20201D]"
                lines={[
                  "A Studio Mindset",
                  "Anchored in Heavy",
                  "Fabrication.",
                ]}
              />
            </div>

            <div className="lg:col-span-4">
              <FadeUpReveal immediate delay={0.22}>
                <p className="editorial-lead text-[#69665F]">
                  Founded in 2012, Aditya Outdoors brings architectural rigor,
                  structural engineering, and industrial-scale craft together
                  for India’s most demanding brands.
                </p>
              </FadeUpReveal>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-8">
              <ImageReveal
                src="/images/about-studio.jpg"
                alt="Creative production directors and structural engineers reviewing CAD blueprints and material samples"
                aspectClassName="aspect-[16/10]"
                sizes="(max-width: 1024px) 100vw, 64vw"
                priority
                immediate
                delay={0.18}
                className="border border-[#E8E0D4]"
              />
            </div>

            <div className="lg:col-span-4 space-y-6">
              <FadeUpReveal delay={0.12}>
                <h2 className="editorial-h3 text-[#20201D]">
                  Built to Close the Gap Between Concept & Concrete.
                </h2>
              </FadeUpReveal>
              <FadeUpReveal delay={0.18}>
                <p className="text-sm text-[#69665F] leading-relaxed">
                  Great spatial ideas routinely degrade when handed across
                  disconnected vendors. Our founders structured Aditya Outdoors
                  as a single accountable organization—uniting environmental
                  designers, structural engineers, master fabricators, and
                  certified rigging crews.
                </p>
              </FadeUpReveal>
              <FadeUpReveal delay={0.24}>
                <div className="border-t border-[#E8E0D4] pt-5 space-y-2.5 text-sm text-[#20201D]">
                  <div className="flex items-center gap-2.5">
                    <Building2 className="h-4 w-4 text-[#D97732]" />
                    <span>Lower Parel Design Studio + Taloja MIDC Plant</span>
                  </div>
                  <div className="flex items-center gap-2.5">
                    <Shield className="h-4 w-4 text-[#D97732]" />
                    <span>ISO-aligned structural & site safety governance</span>
                  </div>
                  <div className="flex items-center gap-2.5">
                    <Award className="h-4 w-4 text-[#D97732]" />
                    <span>140+ full-time engineers, fabricators & riggers</span>
                  </div>
                </div>
              </FadeUpReveal>
            </div>
          </div>
        </div>
      </section>

      {/* 2. STAGGERED PHILOSOPHY CARDS (#F5EFE3) */}
      <section className="bg-[#F5EFE3] py-20 lg:py-28 border-b border-[#E8E0D4]">
        <div className="mx-auto max-w-[1380px] px-6 sm:px-10 lg:px-14">
          <FadeUpReveal className="max-w-2xl mb-14">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#D97732] mb-3">
              Operating Philosophy
            </p>
            <h2 className="editorial-h2 text-[#20201D]">
              Four Principles That Govern Every Square Millimetre.
            </h2>
          </FadeUpReveal>

          <StaggerGrid className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {PHILOSOPHY_PILLARS.map((pillar) => (
              <StaggerItem
                key={pillar.number}
                className="bg-[#FFFFFF] border border-[#E8E0D4] p-8 sm:p-10"
              >
                <span className="inline-block font-heading text-sm font-bold tracking-[0.2em] text-[#D97732] mb-4">
                  {pillar.number}
                </span>
                <h3 className="editorial-h3 text-[#20201D] mb-3">
                  {pillar.title}
                </h3>
                <p className="text-sm sm:text-base text-[#69665F] leading-relaxed">
                  {pillar.description}
                </p>
              </StaggerItem>
            ))}
          </StaggerGrid>
        </div>
      </section>

      {/* 3. INTEGRATED BUSINESS MODEL (#FFFAF0 - GSAP ScrollTrigger) */}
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

      {/* 4. MILESTONES TIMELINE (#24231F) */}
      <section className="bg-[#24231F] text-[#FFFFFF] py-20 lg:py-28">
        <div className="mx-auto max-w-[1380px] px-6 sm:px-10 lg:px-14">
          <FadeUpReveal className="max-w-2xl mb-14">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#D97732] mb-3">
              Company Milestones
            </p>
            <h2 className="editorial-h2 text-[#FFFFFF]">
              Over a Decade of Building Iconic Physical Presence.
            </h2>
          </FadeUpReveal>

          <div className="divide-y divide-[#FFFFFF]/12 border-y border-[#FFFFFF]/12">
            {MILESTONES.map((milestone, idx) => (
              <FadeUpReveal key={milestone.year} delay={idx * 0.06}>
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 lg:gap-8 py-8 items-baseline">
                  <div className="lg:col-span-3">
                    <span className="font-heading text-3xl sm:text-4xl font-bold text-[#D97732]">
                      {milestone.year}
                    </span>
                  </div>
                  <div className="lg:col-span-4">
                    <h3 className="text-xl font-semibold text-[#FFFFFF]">
                      {milestone.title}
                    </h3>
                  </div>
                  <div className="lg:col-span-5">
                    <p className="text-sm text-[#FFFFFF]/75 leading-relaxed">
                      {milestone.detail}
                    </p>
                  </div>
                </div>
              </FadeUpReveal>
            ))}
          </div>
        </div>
      </section>

      {/* 5. SECTORS & CLOSING CTA (#FFFAF0) */}
      <section className="bg-[#FFFAF0] py-20 lg:py-24">
        <div className="mx-auto max-w-[1380px] px-6 sm:px-10 lg:px-14">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <FadeUpReveal className="lg:col-span-6 space-y-5">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#D97732]">
                Sectors We Partner With
              </p>
              <h2 className="editorial-h2 text-[#20201D]">
                Trusted by Enterprise Leaders Across Eight Verticals.
              </h2>
              <p className="text-base text-[#69665F] leading-relaxed">
                Whether launching a flagship mobility concept or standardizing
                wayfinding across a 30-acre corporate campus, our teams integrate
                seamlessly with brand, procurement, and architectural consultants.
              </p>
              <div className="pt-2">
                <CtaLink href="/contact">Discuss an Upcoming Brief</CtaLink>
              </div>
            </FadeUpReveal>

            <StaggerGrid className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-3.5">
              {CLIENT_SECTORS.map((sector) => (
                <StaggerItem
                  key={sector}
                  className="flex items-center gap-3 border border-[#E8E0D4] bg-[#F5EFE3]/60 px-5 py-4 text-sm font-medium text-[#20201D]"
                >
                  <CheckCircle2 className="h-4 w-4 text-[#D97732] shrink-0" />
                  <span>{sector}</span>
                </StaggerItem>
              ))}
            </StaggerGrid>
          </div>
        </div>
      </section>
    </>
  );
}
