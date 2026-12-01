import type { Metadata } from "next";
import { FadeUpReveal } from "@/components/motion/FadeUpReveal";
import { GsapTextReveal } from "@/components/motion/GsapReveals";
import { CtaLink } from "@/components/common/CtaButton";
import { ContactExperienceClient } from "@/components/contact/ContactExperienceClient";

export const metadata: Metadata = {
  title: "Contact Us",
  description:
    "Get in touch with Aditya Outdoors to discuss outdoor media, retail branding, activations, printing, fabrication, and request an indicative project estimate.",
};

export default function ContactPage() {
  return (
    <>
      {/* 1. CONTACT HERO (#FFFAF0) */}
      <section className="bg-[#FFFAF0] pt-12 pb-20 lg:pt-18 lg:pb-24 border-b border-[#E8E0D4]">
        <div className="mx-auto max-w-[1380px] px-6 sm:px-10 lg:px-14">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-end">
            <div className="lg:col-span-8">
              <GsapTextReveal
                as="p"
                mode="chars"
                waitForSplash
                immediate
                text="GET IN TOUCH"
                className="text-xs font-semibold uppercase tracking-[0.22em] text-[#D97732] mb-4"
              />
              <GsapTextReveal
                as="h1"
                mode="chars"
                waitForSplash
                immediate
                delay={0.06}
                text="Let's make something remarkable."
                lines={["Let's make something", "remarkable."]}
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
                text="Tell us about your next campaign. We'll help you bring your brand to life — outdoors, in-store and across India."
                className="editorial-lead text-[#69665F]"
              />
              <FadeUpReveal immediate delay={0.26}>
                <CtaLink href="#enquiry-form">Start a Conversation</CtaLink>
              </FadeUpReveal>
            </div>
          </div>
        </div>
      </section>

      {/* 2. COMBINED CONTACT WITH GLOBE, SOUTH INDIA NETWORK, CALCULATOR & CTA */}
      <ContactExperienceClient />
    </>
  );
}
