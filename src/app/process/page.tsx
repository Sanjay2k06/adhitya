import type { Metadata } from "next";
import { GsapImageReveal, GsapTextReveal } from "@/components/motion/GsapReveals";
import { ProcessCircularSplitRoll } from "@/components/process/ProcessCircularSplitRoll";
import { CtaLink } from "@/components/common/CtaButton";

export const metadata: Metadata = {
  title: "How We Work",
  description:
    "Explore Aditya Outdoors' six-step execution methodology from discovery and structural strategy to in-house production, on-ground installation, and quality handover.",
};

export default function ProcessPage() {
  return (
    <>
      <section className="bg-[#FFFAF0] pt-12 pb-20 lg:pt-18 lg:pb-24 border-b border-[#E8E0D4]">
        <div className="mx-auto max-w-[1380px] px-6 sm:px-10 lg:px-14">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-end mb-14">
            <div className="lg:col-span-8">
              <GsapTextReveal
                as="p"
                mode="chars"
                waitForSplash
                immediate
                text="HOW WE WORK"
                className="text-xl sm:text-2xl lg:text-3xl font-bold uppercase tracking-[0.18em] text-[#D97732] mb-4"
              />
              <GsapTextReveal
                as="h1"
                mode="chars"
                waitForSplash
                immediate
                delay={0.06}
                text="Ideas to impact. In six thoughtful steps."
                lines={["Ideas to impact.", "In six thoughtful steps."]}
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
                text="Every outdoor campaign, retail rollout, and custom brand installation follows a transparent six-stage workflow managed under one roof."
                className="editorial-lead text-[#69665F]"
              />
            </div>
          </div>

          <GsapImageReveal
            src="/images/projects/corporate-events/corporate-events-12.jpeg"
            alt="Aditya Outdoors end-to-end event and brand environment execution"
            direction="vertical"
            aspectClassName="aspect-[16/9] lg:aspect-[21/9]"
            sizes="(max-width: 768px) 100vw, 92vw"
            priority
            immediate
            className="border border-[#E8E0D4]"
          />
        </div>
      </section>

      {/* Full-Page Circular Split Roll 6-Step Sequence */}
      <ProcessCircularSplitRoll />

      <section className="bg-[#FFFAF0] py-16 lg:py-20 border-b border-[#E8E0D4]">
        <div className="mx-auto max-w-[1380px] px-6 sm:px-10 lg:px-14 flex flex-wrap items-center justify-between gap-6">
          <p className="text-lg text-[#20201D] font-medium">
            Ready to initiate Discovery for your upcoming campaign?
          </p>
          <div className="flex flex-wrap gap-3.5">
            <CtaLink href="/contact">Start a Conversation</CtaLink>
            <CtaLink href="/our-machinery" variant="outline">
              Explore Our Machinery
            </CtaLink>
          </div>
        </div>
      </section>
    </>
  );
}
