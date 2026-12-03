import type { Metadata } from "next";
import { FadeUpReveal } from "@/components/motion/FadeUpReveal";
import { CtaLink } from "@/components/common/CtaButton";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: "Privacy Policy for Aditya Outdoors.",
};

export default function PrivacyPolicyPage() {
  return (
    <section className="bg-[#FFFAF0] py-16 lg:py-24">
      <div className="mx-auto max-w-3xl px-6 sm:px-10 space-y-8">
        <FadeUpReveal immediate>
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#D97732] mb-3">
            Legal
          </p>
          <h1 className="editorial-h2 text-[#20201D]">Privacy Policy</h1>
          <p className="mt-4 text-sm text-[#69665F]">
            Effective Year: 2026 • Aditya Outdoors
          </p>
        </FadeUpReveal>

        <div className="space-y-5 text-sm sm:text-base text-[#20201D]/85 leading-relaxed border-t border-[#E8E0D4] pt-8">
          <p>
            Aditya Outdoors respects the confidentiality of every campaign
            brief, architectural drawing, and contact inquiry submitted through
            this website.
          </p>
          <p>
            Information shared via our project intake forms—such as your name,
            company details, email address, phone number, and project scope—is
            used solely to evaluate feasibility, prepare quotations, and respond
            to your request.
          </p>
          <p>
            For questions regarding submitted project inquiries or data removal,
            write to{" "}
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
