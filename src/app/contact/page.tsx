import type { Metadata } from "next";
import { Clock, Mail, MapPin, Phone } from "lucide-react";
import { FadeUpReveal } from "@/components/motion/FadeUpReveal";
import { StaggeredTextReveal } from "@/components/motion/StaggeredTextReveal";
import { StaggerGrid, StaggerItem } from "@/components/motion/StaggerGrid";
import { ContactFormClient } from "@/components/contact/ContactFormClient";
import { StudioLocationMap } from "@/components/contact/StudioLocationMap";
import { SITE_INFO } from "@/lib/data";

export const metadata: Metadata = {
  title: "Contact Us",
  description:
    "Commission an architectural pavilion, OOH campaign, or campus signage rollout with Aditya Outdoors. Connect with our Lower Parel studio and Taloja plant.",
};

export default async function ContactPage({
  searchParams,
}: {
  searchParams: Promise<{ service?: string }>;
}) {
  const params = await searchParams;
  const defaultService = params?.service;

  return (
    <>
      {/* 1. SMOOTH HERO & CONTACT DETAILS ENTRANCE (#FFFAF0) */}
      <section className="bg-[#FFFAF0] pt-12 pb-20 lg:pt-18 lg:pb-24 border-b border-[#E8E0D4]">
        <div className="mx-auto max-w-[1380px] px-6 sm:px-10 lg:px-14">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-end mb-14">
            <div className="lg:col-span-8">
              <FadeUpReveal immediate>
                <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#D97732] mb-4">
                  Contact & Commissions
                </p>
              </FadeUpReveal>
              <StaggeredTextReveal
                as="h1"
                immediate
                delay={0.08}
                className="editorial-h1 text-[#20201D]"
                lines={[
                  "Let’s Build Something",
                  "Enduring in Public.",
                ]}
              />
            </div>

            <div className="lg:col-span-4">
              <FadeUpReveal immediate delay={0.2}>
                <p className="editorial-lead text-[#69665F]">
                  Share your project drawings, target cities, or launch dates.
                  Our estimating and structural leads respond within one
                  business day.
                </p>
              </FadeUpReveal>
            </div>
          </div>

          <StaggerGrid className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            <StaggerItem className="border border-[#E8E0D4] bg-[#FFFFFF] p-6">
              <MapPin className="h-5 w-5 text-[#D97732] mb-4" />
              <h2 className="text-xs font-semibold uppercase tracking-[0.16em] text-[#69665F] mb-2">
                Creative Studio HQ
              </h2>
              <p className="text-sm font-medium text-[#20201D] leading-relaxed">
                {SITE_INFO.hqAddress}
              </p>
            </StaggerItem>

            <StaggerItem className="border border-[#E8E0D4] bg-[#FFFFFF] p-6">
              <MapPin className="h-5 w-5 text-[#D97732] mb-4" />
              <h2 className="text-xs font-semibold uppercase tracking-[0.16em] text-[#69665F] mb-2">
                Fabrication Campus
              </h2>
              <p className="text-sm font-medium text-[#20201D] leading-relaxed">
                {SITE_INFO.plantAddress}
              </p>
            </StaggerItem>

            <StaggerItem className="border border-[#E8E0D4] bg-[#FFFFFF] p-6">
              <Phone className="h-5 w-5 text-[#D97732] mb-4" />
              <h2 className="text-xs font-semibold uppercase tracking-[0.16em] text-[#69665F] mb-2">
                New Business Desk
              </h2>
              <p className="text-sm font-medium text-[#20201D]">
                {SITE_INFO.phone}
              </p>
              <p className="mt-1 inline-flex items-center gap-1.5 text-xs text-[#69665F]">
                <Mail className="h-3.5 w-3.5 text-[#D97732]" />
                {SITE_INFO.email}
              </p>
            </StaggerItem>

            <StaggerItem className="border border-[#E8E0D4] bg-[#FFFFFF] p-6">
              <Clock className="h-5 w-5 text-[#D97732] mb-4" />
              <h2 className="text-xs font-semibold uppercase tracking-[0.16em] text-[#69665F] mb-2">
                Studio & Plant Hours
              </h2>
              <p className="text-sm font-medium text-[#20201D] leading-relaxed">
                {SITE_INFO.hours}
              </p>
            </StaggerItem>
          </StaggerGrid>
        </div>
      </section>

      {/* 2. PROJECT BRIEF FORM (#F5EFE3) */}
      <section className="bg-[#F5EFE3] py-20 lg:py-28 border-b border-[#E8E0D4]">
        <div className="mx-auto max-w-[1380px] px-6 sm:px-10 lg:px-14">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            <FadeUpReveal className="lg:col-span-4 space-y-5">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#D97732]">
                Start a Conversation
              </p>
              <h2 className="editorial-h2 text-[#20201D]">
                Brief Our Production Engineers.
              </h2>
              <p className="text-sm sm:text-base text-[#69665F] leading-relaxed">
                Whether you already have complete architectural CAD packs or an
                early-stage creative concept, we provide structural
                feasibility, material mockups, and transparent BOQ estimates.
              </p>
              <div className="border-t border-[#E8E0D4] pt-5 space-y-3 text-xs text-[#20201D]">
                <p>
                  <span className="font-semibold text-[#D97732]">01.</span>{" "}
                  Initial technical & schedule assessment within 24 hours
                </p>
                <p>
                  <span className="font-semibold text-[#D97732]">02.</span>{" "}
                  Detailed material & fabrication cost breakdown within 48 hours
                </p>
                <p>
                  <span className="font-semibold text-[#D97732]">03.</span>{" "}
                  Optional Taloja workshop walkthrough before commissioning
                </p>
              </div>
            </FadeUpReveal>

            <FadeUpReveal delay={0.1} className="lg:col-span-8">
              <ContactFormClient defaultService={defaultService} />
            </FadeUpReveal>
          </div>
        </div>
      </section>

      {/* 3. SUBTLE LOCATION MAP ENTRANCE (#FFFAF0) */}
      <section className="bg-[#FFFAF0] py-20 lg:py-24">
        <div className="mx-auto max-w-[1380px] px-6 sm:px-10 lg:px-14">
          <StudioLocationMap />
        </div>
      </section>
    </>
  );
}
