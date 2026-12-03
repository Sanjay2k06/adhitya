import type { Metadata } from "next";
import { FadeUpReveal } from "@/components/motion/FadeUpReveal";
import { CtaLink } from "@/components/common/CtaButton";

export const metadata: Metadata = {
  title: "Terms & Conditions",
  description: "Terms & Conditions for Aditya Outdoors.",
};

export default function TermsPage() {
  return (
    <section className="bg-[#FFFAF0] py-16 lg:py-24">
      <div className="mx-auto max-w-3xl px-6 sm:px-10 space-y-8">
        <FadeUpReveal immediate>
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#D97732] mb-3">
            Legal
          </p>
          <h1 className="editorial-h2 text-[#20201D]">
            Terms &amp; Conditions
          </h1>
          <p className="mt-4 text-sm text-[#69665F]">
            Effective Year: 2026 • Aditya Outdoors
          </p>
        </FadeUpReveal>

        <div className="space-y-5 text-sm sm:text-base text-[#20201D]/85 leading-relaxed border-t border-[#E8E0D4] pt-8">
          <p>
            All project photography, technical specifications, and creative
            materials presented on this website remain the intellectual property
            of Aditya Outdoors or respective commissioning clients.
          </p>
          <p>
            Project timelines, structural clearances, and production deliverables
            are governed exclusively by mutually signed commercial statements of
            work and municipal or venue approvals.
          </p>
          <p>
            For formal terms or NDA documentation, contact{" "}
            <a
              href="mailto:prasadcvs@adityaoutdoors.com"
              className="text-[#D97732] underline underline-offset-4"
            >
              prasadcvs@adityaoutdoors.com
            </a>
            .
          </p>
        </div>

        <div className="pt-4">
          <CtaLink href="/contact" variant="outline">
            Contact Our Team
          </CtaLink>
        </div>
      </div>
    </section>
  );
}
