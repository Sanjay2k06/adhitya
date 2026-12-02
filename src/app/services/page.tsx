import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { FadeUpReveal } from "@/components/motion/FadeUpReveal";
import {
  GsapImageReveal,
  GsapTextReveal,
} from "@/components/motion/GsapReveals";
import { CapabilitiesProductTimeline } from "@/components/services/CapabilitiesProductTimeline";
import { AtlTiltedGridStream } from "@/components/services/AtlTiltedGridStream";
import { BtlCollectionSurfer } from "@/components/services/BtlCollectionSurfer";
import { CtaLink } from "@/components/common/CtaButton";

export const metadata: Metadata = {
  title: "Our Services",
  description:
    "End-to-end ATL outdoor advertising and BTL brand experiences across printing, fabrication, installation, and pan-India execution.",
};

const ATL_ITEMS = [
  {
    title: "Hoardings & Billboards",
    description:
      "High-visibility outdoor display structures across arterial roads and urban corridors.",
    image: "/images/projects/real-estate/whatsapp-image-2026-07-07-at-1-44-11-pm-1.jpeg",
    imageAlt: "Illuminated outdoor real estate hoarding along metropolitan corridor",
  },
  {
    title: "Unipoles & Large Formats",
    description:
      "Elevated large-format steel structures built to command highway and skyline attention.",
    image: "/images/projects/3d-signages/ramaiah-hospital-1.jpeg",
    imageAlt: "Elevated structural steel frame and 3D rooftop signage for Ramaiah Hospital",
  },
  {
    title: "Transit Advertising",
    description:
      "Airport concourses, metro corridors, and transit branding reaching audiences on the move.",
    image: "/images/projects/vehicle-branding/renault-bus-4.jpeg",
    imageAlt: "Full-body commercial fleet transit vinyl wrap for Renault",
  },
  {
    title: "Building Wraps & Facades",
    description:
      "Architectural-scale exterior wraps and commercial facade branding across key districts.",
    image: "/images/projects/dnd/dnd.png",
    imageAlt: "Architectural glass elevation building wrap for DivyaSree Neighbourhood District",
  },
  {
    title: "Mall & Commercial Branding",
    description:
      "Atrium drops, glazing graphics, and commercial destination branding in high-footfall hubs.",
    image: "/images/projects/neelkanth-gold-diamonds/neelkanth-1.jpeg",
    imageAlt: "Grand commercial entrance arch branding for Neelkanth Gold & Diamonds",
  },
  {
    title: "Large-Format Printing",
    description:
      "Colour-accurate UV, solvent, and eco-solvent print output produced in-house at scale.",
    image: "/images/projects/renault/renault-branding-17.jpeg",
    imageAlt: "Large-format wall graphic printing and environmental finishing",
  },
];

const BTL_ITEMS = [
  {
    title: "Retail & In-Store Branding",
    description:
      "Storefront transformations, spatial graphics, and tactile retail brand environments.",
    image: "/images/projects/3d-signages/tasva.png",
    imageAlt: "Flagship luxury retail storefront elevation and illuminated 3D signage for Tasva",
  },
  {
    title: "POS Displays & Standees",
    description:
      "Precision point-of-sale totems, counter units, and modular display standees.",
    image: "/images/projects/euro-grip/eurogrip-in-shop.png",
    imageAlt: "Precision fabricated point-of-sale tyre rack and retail display for Eurogrip",
  },
  {
    title: "Mall Activations & Promotions",
    description:
      "Interactive atrium activations and on-ground pop-ups engineered for engagement.",
    image: "/images/projects/car-mela/car-mela-1.jpeg",
    imageAlt: "On-ground automotive MSME Car Mela pavilion and customer activation lounge",
  },
  {
    title: "Exhibition & Event Branding",
    description:
      "Bespoke exhibition pavilions, stage production, and delegate environments.",
    image: "/images/projects/corporate-events/corporate-events-12.jpeg",
    imageAlt: "Corporate convention corridor and thematic event staging installation",
  },
  {
    title: "Custom Fabrication",
    description:
      "Bespoke metal, timber, acrylic, and composite builds crafted inside our workshop.",
    image: "/images/projects/euro-grip/eurogrip-stall-1.png",
    imageAlt: "Custom fabricated exhibition booth and illuminated structural finishing",
  },
  {
    title: "Promotional Display Materials",
    description:
      "Campaign collateral, kiosk kits, and portable display systems for multi-city rollouts.",
    image: "/images/projects/glow-sign-boards/eurogrip-gsb-6.jpeg",
    imageAlt: "Illuminated retail dealer glow sign board and outdoor promotional display",
  },
];

export default function ServicesPage() {
  return (
    <>
      {/* 1. SERVICES HERO SECTION (#FFFAF0) */}
      <section className="bg-[#FFFAF0] pt-12 pb-20 lg:pt-18 lg:pb-28 border-b border-[#E8E0D4]">
        <div className="mx-auto max-w-[1380px] px-6 sm:px-10 lg:px-14">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-end mb-12 lg:mb-16">
            <div className="lg:col-span-8">
              <GsapTextReveal
                as="p"
                mode="chars"
                waitForSplash
                immediate
                text="OUR SERVICES"
                className="text-xl sm:text-2xl lg:text-3xl font-bold italic uppercase tracking-[0.16em] text-[#D97732] mb-4"
              />
              <GsapTextReveal
                as="h1"
                mode="chars"
                waitForSplash
                immediate
                delay={0.06}
                text="Brand Experiences Across Every Touchpoint."
                lines={["Brand Experiences", "Across Every Touchpoint."]}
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
                text="End-to-end branding and advertising solutions that build visibility, create engagement and bring your brand closer to people."
                className="editorial-lead text-[#69665F]"
              />
              <FadeUpReveal immediate delay={0.26}>
                <CtaLink href="/work">Explore Our Work</CtaLink>
              </FadeUpReveal>
            </div>
          </div>

          <GsapImageReveal
            src="/images/projects/dnd/dnd.png"
            alt="Large-scale architectural brand environment crafted by Aditya Outdoors"
            direction="vertical"
            aspectClassName="aspect-[16/9] lg:aspect-[21/9]"
            sizes="(max-width: 768px) 100vw, 92vw"
            priority
            immediate
            delay={0.14}
            className="border border-[#E8E0D4]"
          />
        </div>
      </section>

      {/* 2. PRODUCT TIMELINE — FROM VISIBILITY TO EXPERIENCE (#F5EFE3) */}
      <CapabilitiesProductTimeline />

      {/* 3. ABOVE THE LINE — ATL (TILTED GRID STREAM WITH POPUP & MINUS) (#FFFAF0) */}
      <section
        id="atl"
        className="relative bg-[#FFFAF0] py-20 lg:py-28 border-b border-[#E8E0D4] scroll-mt-20 overflow-hidden"
      >
        <span id="atl-btl" aria-hidden="true" className="absolute -top-20 left-0" />
        <div className="mx-auto max-w-[1380px] px-6 sm:px-10 lg:px-14">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end mb-12 border-b border-[#E8E0D4] pb-10">
            <div className="lg:col-span-7">
              <FadeUpReveal>
                <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#D97732] mb-3">
                  ABOVE THE LINE
                </p>
              </FadeUpReveal>
              <GsapTextReveal
                as="h2"
                mode="lines"
                text="Big Visibility. Bigger Impact."
                lines={["Big Visibility.", "Bigger Impact."]}
                className="editorial-h2 text-[#20201D]"
              />
            </div>

            <div className="lg:col-span-5 space-y-5">
              <FadeUpReveal delay={0.1}>
                <p className="text-base text-[#69665F] leading-relaxed">
                  We deliver large-scale outdoor advertising solutions that help
                  brands reach wider audiences and command attention across
                  high-visibility locations.
                </p>
              </FadeUpReveal>
              <FadeUpReveal delay={0.16}>
                <CtaLink
                  href="/work?category=Signage+%26+Outdoor"
                  variant="outline"
                >
                  Explore ATL Services
                </CtaLink>
              </FadeUpReveal>
            </div>
          </div>

          <AtlTiltedGridStream items={ATL_ITEMS} />
        </div>
      </section>

      {/* 4. BELOW THE LINE — BTL (COLLECTION SURFER) (#F5EFE3) */}
      <section
        id="btl"
        className="bg-[#F5EFE3] py-20 lg:py-28 border-b border-[#E8E0D4] scroll-mt-20 overflow-hidden"
      >
        <div className="mx-auto max-w-[1380px] px-6 sm:px-10 lg:px-14">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end mb-12 border-b border-[#E8E0D4] pb-10">
            <div className="lg:col-span-7">
              <FadeUpReveal>
                <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#D97732] mb-3">
                  BELOW THE LINE
                </p>
              </FadeUpReveal>
              <GsapTextReveal
                as="h2"
                mode="lines"
                text="Bring Your Brand Closer to People."
                lines={["Bring Your Brand", "Closer to People."]}
                className="editorial-h2 text-[#20201D]"
              />
            </div>

            <div className="lg:col-span-5 space-y-5">
              <FadeUpReveal delay={0.1}>
                <p className="text-base text-[#69665F] leading-relaxed">
                  We create meaningful brand interactions in the spaces where
                  people shop, gather, discover and connect.
                </p>
              </FadeUpReveal>
              <FadeUpReveal delay={0.16}>
                <CtaLink href="/work?category=Retail" variant="outline">
                  Explore BTL Services
                </CtaLink>
              </FadeUpReveal>
            </div>
          </div>

          <BtlCollectionSurfer items={BTL_ITEMS} />
        </div>
      </section>

      {/* 5. FINAL CALL TO ACTION (#FFFAF0 Warm Cream Band contrasting against #F5EFE3 & Dark Footer) */}
      <section className="relative bg-[#FFFAF0] text-[#20201D] overflow-hidden py-24 lg:py-32">
        <div className="absolute inset-0 opacity-12">
          <Image
            src="/images/projects/3d-signages/tasva.png"
            alt="Aditya Outdoors architectural illuminated retail execution"
            fill
            sizes="100vw"
            loading="lazy"
            className="object-cover"
          />
        </div>
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-[#FFFAF0] via-[#FFFAF0]/92 to-[#FFFAF0]/78"
        />

        <div className="relative z-10 mx-auto max-w-[1380px] px-6 sm:px-10 lg:px-14">
          <div className="max-w-2xl space-y-6">
            <GsapTextReveal
              as="h2"
              mode="lines"
              text="Let's Build Your Next Brand Experience."
              lines={["Let's Build Your Next", "Brand Experience."]}
              className="editorial-h2 text-[#20201D]"
            />
            <FadeUpReveal delay={0.12}>
              <p className="text-base sm:text-lg text-[#69665F] leading-relaxed">
                From large-scale visibility to on-ground engagement, we bring
                the ideas, capabilities and execution expertise to make your
                brand stand out.
              </p>
            </FadeUpReveal>
            <FadeUpReveal delay={0.2} className="pt-2">
              <Link
                href="/contact"
                className="group inline-flex items-center gap-2.5 rounded-sm bg-[#D97732] px-7 py-3.5 text-sm font-semibold tracking-wide text-[#FFFFFF] transition-colors duration-300 hover:bg-[#A64B27]"
              >
                <span>Talk to Our Team</span>
                <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
              </Link>
            </FadeUpReveal>
          </div>
        </div>
      </section>
    </>
  );
}
