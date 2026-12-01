import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { HeroGeometricAccent } from "@/components/home/HeroGeometricAccent";
import { HeroHomeMotionWrap } from "@/components/home/HeroHomeMotionWrap";
import { HeroScrollRevealImage } from "@/components/home/HeroScrollRevealImage";
import { SmoothScrollCapabilitiesHero } from "@/components/home/SmoothScrollCapabilitiesHero";
import { AboutFlyingPosters } from "@/components/home/AboutFlyingPosters";
import { InHouseProductionSection } from "@/components/home/InHouseProductionSection";
import { HowWeWorkSection } from "@/components/home/HowWeWorkSection";
import { AtlFlexCarousel } from "@/components/home/AtlFlexCarousel";
import { ClientPortfolioMarquee } from "@/components/home/ClientPortfolioMarquee";
import { PanIndiaMapSection } from "@/components/home/PanIndiaMapSection";
import {
  GsapImageReveal,
  GsapTextReveal,
} from "@/components/motion/GsapReveals";
import { NumberTicker } from "@/components/motion/NumberTicker";
import { TiltCard3D } from "@/components/motion/TiltCard3D";
import { FadeUpReveal } from "@/components/motion/FadeUpReveal";
import { CtaLink } from "@/components/common/CtaButton";
import { BTL_SERVICES, HOME_STATS } from "@/lib/homepage-data";

export default function HomePage() {
  return (
    <>
      {/* 1. HERO / BRAND INTRODUCTION (#FFFAF0 - Zoom-in & Right-to-Left entrance synced with splash) */}
      <section className="bg-[#FFFAF0] pt-10 lg:pt-14 border-b border-[#E8E0D4] overflow-hidden">
        <HeroHomeMotionWrap>
          <div className="mx-auto max-w-[1380px] px-6 sm:px-10 lg:px-14 pb-10 lg:pb-12">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-end">
              <div className="lg:col-span-8">
                <div className="flex items-center justify-between gap-4 mb-4">
                  <GsapTextReveal
                    as="p"
                    mode="chars"
                    waitForSplash
                    immediate
                    text="ADITYA OUTDOORS"
                    className="text-lg sm:text-xl lg:text-2xl font-bold uppercase tracking-[0.18em] text-[#D97732]"
                  />
                  <div className="hidden sm:block lg:hidden">
                    <HeroGeometricAccent />
                  </div>
                </div>

                <GsapTextReveal
                  as="h1"
                  mode="chars"
                  waitForSplash
                  immediate
                  delay={0.08}
                  text="Brands. Beyond Spaces."
                  lines={["Brands.", "Beyond Spaces."]}
                  className="editorial-h1 text-[#20201D]"
                />
              </div>

              <div className="lg:col-span-4 space-y-6">
                <div className="flex items-start justify-between gap-4">
                  <GsapTextReveal
                    as="p"
                    mode="words"
                    waitForSplash
                    immediate
                    delay={0.18}
                    text="Outdoor media, print, fabrication and brand experiences — brought together under one roof."
                    className="editorial-lead text-[#69665F]"
                  />
                  <div className="hidden lg:block">
                    <HeroGeometricAccent />
                  </div>
                </div>

                <FadeUpReveal
                  immediate
                  delay={0.3}
                  className="flex flex-wrap gap-3.5"
                >
                  <CtaLink href="/services">Explore Our Services</CtaLink>
                  <CtaLink href="/contact" variant="outline">
                    Get in Touch
                  </CtaLink>
                </FadeUpReveal>
              </div>
            </div>
          </div>

          {/* Full-bleed Hero Visual */}
          <HeroScrollRevealImage />
        </HeroHomeMotionWrap>
      </section>

      {/* 2. OUR CAPABILITIES — SMOOTH SCROLL PARALLAX HERO (#F5EFE3) */}
      <SmoothScrollCapabilitiesHero />

      {/* 3. COMPANY STATISTICS — NUMBER TICKER (#FFFAF0) */}
      <section className="bg-[#FFFAF0] py-20 lg:py-24 border-b border-[#E8E0D4]">
        <div className="mx-auto max-w-[1380px] px-6 sm:px-10 lg:px-14">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-px bg-[#E8E0D4] border border-[#E8E0D4]">
            {HOME_STATS.map((stat) => (
              <div
                key={stat.label}
                className="bg-[#FFFAF0] p-7 sm:p-10 flex flex-col justify-between"
              >
                <p className="font-heading text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-[#20201D]">
                  <NumberTicker
                    target={stat.target}
                    suffix={stat.suffix}
                    fallbackDisplay={stat.displayLabel}
                  />
                </p>
                <p className="mt-4 text-sm text-[#69665F] leading-snug">
                  {stat.label}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. WHO WE ARE — FULL-SPACE AUTO FLYING POSTERS (#F5EFE3) */}
      <section className="bg-[#F5EFE3] min-h-[82vh] lg:min-h-[90vh] flex items-center py-16 lg:py-24 border-b border-[#E8E0D4]">
        <div className="mx-auto w-full max-w-[1380px] px-6 sm:px-10 lg:px-14">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            <div className="lg:col-span-5 space-y-7">
              <div>
                <p className="text-lg sm:text-xl lg:text-2xl font-bold italic uppercase tracking-[0.16em] text-[#D97732] mb-4">
                  OUR CRAFT &amp; CAPABILITY
                </p>
                <GsapTextReveal
                  as="h2"
                  mode="lines"
                  text="We bring brands to life in the real world."
                  lines={["We bring brands to life", "in the real world."]}
                  className="editorial-h2 text-[#20201D]"
                />
              </div>

              <FadeUpReveal delay={0.1}>
                <p className="editorial-lead text-[#69665F]">
                  Aditya Outdoors delivers end-to-end outdoor advertising, brand
                  activations, retail branding, printing and fabrication
                  solutions.
                </p>
              </FadeUpReveal>

              <FadeUpReveal delay={0.16}>
                <CtaLink href="/about" variant="dark">
                  Our Story
                </CtaLink>
              </FadeUpReveal>
            </div>

            <div className="lg:col-span-7">
              <AboutFlyingPosters />
            </div>
          </div>
        </div>
      </section>

      {/* 5. IN-HOUSE PRODUCTION — FLIPPING SCREENSHOT DECK (#24231F) */}
      <InHouseProductionSection />

      {/* 6. HOW WE WORK — SCATTERED STEP DECK (#FFFAF0) */}
      <HowWeWorkSection />

      {/* 7. OUR SERVICES (#F5EFE3) */}
      <section className="bg-[#F5EFE3] py-20 lg:py-28 border-b border-[#E8E0D4]">
        <div className="mx-auto max-w-[1380px] px-6 sm:px-10 lg:px-14 space-y-20 lg:space-y-24">
          {/* ATL ADVERTISING (Number removed, larger heading) */}
          <div>
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end mb-12 border-b border-[#E8E0D4] pb-10">
              <div className="lg:col-span-7">
                <p className="text-lg sm:text-xl lg:text-2xl font-bold uppercase tracking-[0.18em] text-[#D97732] mb-3">
                  ATL ADVERTISING
                </p>
                <GsapTextReveal
                  as="h2"
                  mode="lines"
                  text="Big Visibility. Bigger Impact."
                  lines={["Big Visibility.", "Bigger Impact."]}
                  className="editorial-h2 text-[#20201D]"
                />
              </div>
              <div className="lg:col-span-5 space-y-5">
                <p className="text-base text-[#69665F] leading-relaxed">
                  High-impact outdoor advertising solutions that make brands
                  impossible to ignore.
                </p>
                <CtaLink href="/services#atl" variant="outline">
                  Explore ATL Services
                </CtaLink>
              </div>
            </div>

            <AtlFlexCarousel />
          </div>

          {/* 02 — BTL ADVERTISING (Increased size) */}
          <div>
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end mb-12 border-b border-[#E8E0D4] pb-10">
              <div className="lg:col-span-7">
                <p className="text-lg sm:text-xl lg:text-2xl font-bold uppercase tracking-[0.18em] text-[#D97732] mb-3">
                  02 — BTL ADVERTISING
                </p>
                <GsapTextReveal
                  as="h2"
                  mode="lines"
                  text="Closer Connections. Meaningful Engagement."
                  lines={["Closer Connections.", "Meaningful Engagement."]}
                  className="editorial-h2 text-[#20201D]"
                />
              </div>
              <div className="lg:col-span-5 space-y-5">
                <p className="text-base text-[#69665F] leading-relaxed">
                  Creative retail environments and brand experiences that
                  connect businesses with people.
                </p>
                <CtaLink href="/services#btl" variant="outline">
                  Explore BTL Services
                </CtaLink>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
              {BTL_SERVICES.map((service, idx) => (
                <TiltCard3D key={service.title} maxTilt={5}>
                  <Link
                    href={service.href}
                    className="group block bg-[#FFFFFF] border border-[#E8E0D4] transition-colors duration-300 hover:border-[#D97732]"
                  >
                    <GsapImageReveal
                      src={service.image}
                      alt={service.imageAlt}
                      direction={idx % 2 === 0 ? "horizontal" : "vertical"}
                      aspectClassName="aspect-[4/3]"
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 31vw"
                      imageClassName="transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                    />
                    <div className="flex items-center justify-between gap-3 px-6 py-5">
                      <h3 className="text-base font-semibold text-[#20201D] group-hover:text-[#A64B27] transition-colors">
                        {service.title}
                      </h3>
                      <ArrowRight className="h-4 w-4 shrink-0 text-[#D97732] transition-transform duration-300 group-hover:translate-x-1" />
                    </div>
                  </Link>
                </TiltCard3D>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 8. CLIENT PORTFOLIO — EXTRACTED CLIENT MARQUEE (#FFFAF0) */}
      <ClientPortfolioMarquee />

      {/* 9. PAN-INDIA PRESENCE (#F5EFE3) */}
      <PanIndiaMapSection />
    </>
  );
}
