"use client";

import * as React from "react";
import Image from "next/image";
import { useForm, Controller } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowRight,
  ArrowUpRight,
  Calculator,
  Check,
  Copy,
  Globe,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  RotateCcw,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { GsapTextReveal } from "@/components/motion/GsapReveals";
import { TiltCard3D } from "@/components/motion/TiltCard3D";
import { cn } from "@/lib/utils";

const WHATSAPP_NUMBER = "919980048111";

const CONTACT_ITEMS = [
  {
    label: "EMAIL",
    value: "prasadcvs@adityaoutdoors.com",
    href: "mailto:prasadcvs@adityaoutdoors.com",
    icon: Mail,
    external: false,
  },
  {
    label: "PHONE",
    value: "+91 99800 48111",
    href: "tel:+919980048111",
    secondaryValue: "+91 96000 38138",
    secondaryHref: "tel:+919600038138",
    icon: Phone,
    external: false,
  },
  {
    label: "WEBSITE",
    value: "adityaoutdoors.com",
    href: "/",
    icon: Globe,
    external: false,
  },
  {
    label: "LOCATION",
    value: "Yeshwanthpur Suburb II Stage, Peenya 1st Stage, Bengaluru",
    href: "https://maps.google.com/?q=Yeshwanthpur+Suburb+II+Stage+Peenya+1st+Stage+Bengaluru",
    icon: MapPin,
    external: true,
  },
];

const HELP_OPTIONS = [
  "Outdoor Media & Billboards",
  "Corporate Events & Conferences",
  "Transit Advertising",
  "Retail & In-Store Branding",
  "Brand Activations",
  "Printing & Fabrication",
  "Custom Fabrication",
  "Installation & Execution",
  "Other",
] as const;

const PRINT_MATERIALS = [
  "Flex Banner",
  "Vinyl",
  "Star Flex",
  "One-way Vision",
  "Backlit Flex",
  "Sunboard",
  "Foam Board",
  "Other",
] as const;

/**
 * Configurable sample planning rates (INR).
 * These are clearly labeled as indicative sample estimates and can be updated
 * to confirmed in-house/vendor rate cards without altering calculator logic.
 */
const SAMPLE_RATE_CONFIG = {
  materialPerSqFt: {
    "Flex Banner": 28,
    Vinyl: 55,
    "Star Flex": 42,
    "One-way Vision": 75,
    "Backlit Flex": 68,
    Sunboard: 95,
    "Foam Board": 110,
    Other: 60,
  } as Record<(typeof PRINT_MATERIALS)[number], number>,
  laminationPerSqFt: 18,
  installationPerSqFt: 24,
  artworkAdaptationFlat: 1500,
  gstRate: 0.18,
};

const enquirySchema = z.object({
  name: z
    .string()
    .trim()
    .min(2, "Please enter your name (at least 2 characters)."),
  company: z.string().trim().optional(),
  email: z.string().trim().email("Please enter a valid work email address."),
  phone: z
    .string()
    .trim()
    .optional()
    .refine((val) => {
      const cleaned = (val ?? "").replace(/\s+/g, " ").trim();
      if (!cleaned || cleaned === "+91") return true;
      return /^(\+91[\s-]?)?[6-9]\d{9}$|^[+\d\s()-]{8,18}$/.test(cleaned);
    }, "Please enter a valid phone number (e.g. +91 99800 48111)."),
  service: z.string().min(1, "Please select what we can help with."),
  projectDetails: z
    .string()
    .trim()
    .min(
      15,
      "Please share a few details about your project (at least 15 characters)."
    ),
});

type EnquiryValues = z.infer<typeof enquirySchema>;

function formatINR(value: number): string {
  return new Intl.NumberFormat("en-IN", {
    maximumFractionDigits: 0,
  }).format(Math.round(value));
}

export function ContactExperienceClient() {
  // Calculator state
  const [material, setMaterial] =
    React.useState<(typeof PRINT_MATERIALS)[number]>("Flex Banner");
  const [widthInput, setWidthInput] = React.useState<string>("10");
  const [heightInput, setHeightInput] = React.useState<string>("5");
  const [quantityInput, setQuantityInput] = React.useState<string>("1");
  const [printSides, setPrintSides] = React.useState<"single" | "double">(
    "single"
  );
  const [includeLamination, setIncludeLamination] = React.useState(false);
  const [includeInstallation, setIncludeInstallation] = React.useState(false);
  const [includeArtwork, setIncludeArtwork] = React.useState(false);
  const [estimateAddedNotice, setEstimateAddedNotice] = React.useState(false);

  // Enquiry submission state
  const [preparedWhatsappUrl, setPreparedWhatsappUrl] = React.useState<
    string | null
  >(null);
  const [preparedMailto, setPreparedMailto] = React.useState<string | null>(
    null
  );
  const [preparedSummary, setPreparedSummary] = React.useState<string>("");
  const [copiedSummary, setCopiedSummary] = React.useState(false);

  const {
    register,
    control,
    handleSubmit,
    getValues,
    setValue,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<EnquiryValues>({
    resolver: zodResolver(enquirySchema),
    defaultValues: {
      name: "",
      company: "",
      email: "",
      phone: "+91 ",
      service: "",
      projectDetails: "",
    },
  });

  // Validated numeric values for calculator
  const parsedWidth = Number(widthInput);
  const parsedHeight = Number(heightInput);
  const parsedQty = Number(quantityInput);

  const widthValid =
    Number.isFinite(parsedWidth) && parsedWidth > 0 && parsedWidth <= 500;
  const heightValid =
    Number.isFinite(parsedHeight) && parsedHeight > 0 && parsedHeight <= 500;
  const qtyValid =
    Number.isFinite(parsedQty) &&
    Number.isInteger(parsedQty) &&
    parsedQty >= 1 &&
    parsedQty <= 10000;

  const safeWidth = widthValid ? parsedWidth : 0;
  const safeHeight = heightValid ? parsedHeight : 0;
  const safeQty = qtyValid ? parsedQty : 0;

  const areaPerPiece = safeWidth * safeHeight;
  const sideMultiplier = printSides === "double" ? 2 : 1;
  const totalArea = areaPerPiece * safeQty * sideMultiplier;

  const rate = SAMPLE_RATE_CONFIG.materialPerSqFt[material];
  const printingCost = totalArea * rate;
  const finishingCost = includeLamination
    ? totalArea * SAMPLE_RATE_CONFIG.laminationPerSqFt
    : 0;
  const installationAndArtworkCost =
    (includeInstallation
      ? totalArea * SAMPLE_RATE_CONFIG.installationPerSqFt
      : 0) +
    (includeArtwork && totalArea > 0
      ? SAMPLE_RATE_CONFIG.artworkAdaptationFlat
      : 0);

  const subtotal = printingCost + finishingCost + installationAndArtworkCost;
  const gstAmount = subtotal * SAMPLE_RATE_CONFIG.gstRate;
  const estimatedTotal = subtotal + gstAmount;

  const isPrintOnly =
    !includeLamination && !includeInstallation && !includeArtwork;

  const handlePrintOnly = () => {
    setIncludeLamination(false);
    setIncludeInstallation(false);
    setIncludeArtwork(false);
  };

  const handleAddEstimateToEnquiry = () => {
    if (!widthValid || !heightValid || !qtyValid) return;

    const selectedOptions: string[] = [];
    if (isPrintOnly) {
      selectedOptions.push("Print only");
    } else {
      if (includeLamination)
        selectedOptions.push("Lamination / protective finish");
      if (includeInstallation) selectedOptions.push("Installation");
      if (includeArtwork) selectedOptions.push("Artwork adaptation");
    }

    const estimateBlock = [
      "--- Indicative Print & Fabrication Estimate ---",
      `Material: ${material} (Sample rate: ₹${rate}/sq.ft.)`,
      `Dimensions: ${safeWidth} ft × ${safeHeight} ft (${areaPerPiece.toFixed(
        1
      )} sq.ft./piece)`,
      `Quantity: ${safeQty} | Sides: ${printSides === "single" ? "Single-sided" : "Double-sided"
      }`,
      `Total Printable Area: ${totalArea.toFixed(1)} sq.ft.`,
      `Options: ${selectedOptions.join(", ")}`,
      `Printing: ₹${formatINR(printingCost)} | Finishing: ₹${formatINR(
        finishingCost
      )} | Installation & Artwork: ₹${formatINR(
        installationAndArtworkCost
      )} | GST (18%): ₹${formatINR(gstAmount)}`,
      `Estimated Project Value (Indicative): ₹${formatINR(estimatedTotal)}`,
    ].join("\n");

    const existingDetails = (getValues("projectDetails") || "").trim();
    const updatedDetails = existingDetails
      ? `${existingDetails}\n\n${estimateBlock}`
      : estimateBlock;

    setValue("projectDetails", updatedDetails, {
      shouldDirty: true,
      shouldValidate: true,
    });

    if (!getValues("service")) {
      setValue("service", "Printing & Fabrication", {
        shouldDirty: true,
        shouldValidate: true,
      });
    }

    setEstimateAddedNotice(true);
    window.setTimeout(() => setEstimateAddedNotice(false), 3500);

    const formEl = document.getElementById("enquiry-form");
    if (formEl) {
      formEl.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  const onSubmit = async (data: EnquiryValues) => {
    if (isSubmitting) return;

    const cleanName = data.name.replace(/\s+/g, " ").trim();
    const cleanCompany = (data.company ?? "").replace(/\s+/g, " ").trim();
    const cleanEmail = data.email.trim().toLowerCase();
    const rawPhone = (data.phone ?? "").replace(/\s+/g, " ").trim();
    const cleanPhone =
      !rawPhone || rawPhone === "+91" ? "Not provided" : rawPhone;
    const cleanService = data.service.trim();
    const cleanDetails = data.projectDetails
      .replace(/\r\n/g, "\n")
      .replace(/\n{3,}/g, "\n\n")
      .trim();

    const whatsappText = [
      "*New Project Enquiry — Aditya Outdoors*",
      "",
      `*Name:* ${cleanName}`,
      `*Company:* ${cleanCompany || "Not provided"}`,
      `*Work Email:* ${cleanEmail}`,
      `*Phone Number:* ${cleanPhone}`,
      `*Service:* ${cleanService}`,
      "",
      "*Project Details:*",
      cleanDetails,
    ].join("\n");

    const whatsappUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
      whatsappText
    )}`;

    const subject = encodeURIComponent(
      `Campaign Enquiry: ${cleanService} — ${cleanName}${cleanCompany ? ` (${cleanCompany})` : ""
      }`
    );

    const emailBody = [
      `Name: ${cleanName}`,
      `Company: ${cleanCompany || "Not provided"}`,
      `Work Email: ${cleanEmail}`,
      `Phone: ${cleanPhone}`,
      `Service Category: ${cleanService}`,
      "",
      "Project Details:",
      cleanDetails,
    ].join("\n");

    const mailtoUrl = `mailto:prasadcvs@adityaoutdoors.com?subject=${subject}&body=${encodeURIComponent(
      emailBody
    )}`;

    setPreparedSummary(emailBody);
    setPreparedWhatsappUrl(whatsappUrl);
    setPreparedMailto(mailtoUrl);

    const popup = window.open(whatsappUrl, "_blank", "noopener,noreferrer");
    if (!popup) {
      window.location.assign(whatsappUrl);
    }
  };

  const handleCopySummary = async () => {
    if (!preparedSummary) return;
    try {
      await navigator.clipboard.writeText(preparedSummary);
      setCopiedSummary(true);
      window.setTimeout(() => setCopiedSummary(false), 2500);
    } catch {
      // Clipboard API unavailable
    }
  };

  const handleResetEnquiry = () => {
    setPreparedWhatsappUrl(null);
    setPreparedMailto(null);
    setPreparedSummary("");
    setCopiedSummary(false);
    reset();
  };

  return (
    <>
      {/* 2 & 3 & 4 COMBINED: CONTACT WITH GLOBE (Contact Info + South India Network + Animated Wireframe Globe + Enquiry Form) (#F5EFE3) */}
      <section
        id="enquiry-form"
        className="bg-[#F5EFE3] py-20 lg:py-28 border-b border-[#E8E0D4] scroll-mt-24"
      >
        <div className="mx-auto max-w-[1380px] px-6 sm:px-10 lg:px-14">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-stretch">
            {/* LEFT COLUMN: Intro + Prominent Wireframe Globe + Contact Links */}
            <div className="lg:col-span-6 flex flex-col justify-between gap-8">
              <div className="space-y-3">
                <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#D97732]">
                  GET IN TOUCH
                </p>
                <GsapTextReveal
                  as="h2"
                  mode="lines"
                  text="We're ready when you are."
                  lines={["We're ready when", "you are."]}
                  className="editorial-h2 text-[#20201D]"
                />
                <p className="max-w-xl text-sm sm:text-base text-[#69665F] leading-relaxed">
                  Reach out to our team to discuss a project, request a quote
                  or explore how we can support your next brand experience.
                </p>
              </div>

              {/* East-to-West Rotating Transparent Golden World Globe */}
              <div
                className="flex flex-1 items-center justify-center py-4"
                style={{ perspective: "1200px" }}
              >
                <motion.div
                  animate={{ rotateY: [0, -360] }}
                  transition={{
                    repeat: Infinity,
                    duration: 22,
                    ease: "linear",
                  }}
                  className="relative h-[320px] w-[320px] sm:h-[380px] sm:w-[380px] lg:h-[440px] lg:w-[440px] will-change-transform"
                >
                  <Image
                    src="/images/contact-world-globe.png"
                    alt="Aditya Outdoors global geometric world globe"
                    fill
                    sizes="(max-width: 640px) 320px, (max-width: 1024px) 380px, 440px"
                    priority
                    className="object-contain select-none"
                  />
                </motion.div>
              </div>

              {/* Four Contact Links */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {CONTACT_ITEMS.map((item) => {
                  const Icon = item.icon;
                  if ("secondaryValue" in item && item.secondaryValue) {
                    return (
                      <div
                        key={item.label}
                        className="flex flex-col justify-between gap-4 border border-[#E8E0D4] bg-[#FFFFFF] p-5 transition-colors duration-300 hover:border-[#D97732]"
                      >
                        <div className="flex items-center justify-between">
                          <span className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#69665F]">
                            {item.label}
                          </span>
                          <Icon
                            className="h-4 w-4 text-[#D97732]"
                            strokeWidth={1.75}
                          />
                        </div>
                        <div className="flex flex-col gap-1">
                          <a
                            href={item.href}
                            className="text-sm font-medium text-[#20201D] hover:text-[#A64B27] transition-colors leading-relaxed"
                          >
                            {item.value}
                          </a>
                          <a
                            href={item.secondaryHref}
                            className="text-sm font-medium text-[#20201D] hover:text-[#A64B27] transition-colors leading-relaxed"
                          >
                            {item.secondaryValue}
                          </a>
                        </div>
                      </div>
                    );
                  }
                  return (
                    <a
                      key={item.label}
                      href={item.href}
                      target={item.external ? "_blank" : undefined}
                      rel={item.external ? "noopener noreferrer" : undefined}
                      className="group flex flex-col justify-between gap-4 border border-[#E8E0D4] bg-[#FFFFFF] p-5 transition-colors duration-300 hover:border-[#D97732]"
                    >
                      <div className="flex items-center justify-between">
                        <span className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#69665F]">
                          {item.label}
                        </span>
                        <Icon
                          className="h-4 w-4 text-[#D97732]"
                          strokeWidth={1.75}
                        />
                      </div>
                      <span className="text-sm font-medium text-[#20201D] group-hover:text-[#A64B27] transition-colors leading-relaxed break-words">
                        {item.value}
                      </span>
                    </a>
                  );
                })}
              </div>
            </div>

            {/* RIGHT COLUMN: Message / Contact Enquiry Form (Equal stretched height to left column) */}
            <div className="lg:col-span-6 flex">
              <div className="w-full bg-[#FFFFFF] border border-[#E8E0D4] p-7 sm:p-10 flex flex-col justify-between gap-6">
                <div className="border-b border-[#E8E0D4] pb-5">
                  <GsapTextReveal
                    as="h2"
                    mode="lines"
                    text="Start a conversation."
                    lines={["Start a conversation."]}
                    className="editorial-h3 text-[#20201D]"
                  />
                  <p className="mt-2 text-sm text-[#69665F]">
                    Share a few details and we&apos;ll take it from there.
                  </p>
                </div>

                <AnimatePresence mode="wait">
                  {preparedWhatsappUrl ? (
                    <motion.div
                      key="whatsapp-ready"
                      initial={{ opacity: 0, y: 16 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0 }}
                      transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                      className="space-y-6 py-4"
                    >
                      <div className="inline-flex h-12 w-12 items-center justify-center rounded-sm bg-[#D97732]/12 text-[#D97732]">
                        <MessageCircle className="h-6 w-6" />
                      </div>
                      <div className="space-y-2">
                        <h3 className="editorial-h3 text-[#20201D]">
                          Your WhatsApp enquiry is formatted &amp; ready.
                        </h3>
                        <p className="text-sm text-[#69665F] leading-relaxed">
                          We opened WhatsApp for{" "}
                          <span className="font-semibold text-[#20201D]">
                            +91 99800 48111
                          </span>{" "}
                          with your formatted project enquiry. If WhatsApp did
                          not open automatically, use the direct options below
                          or send via{" "}
                          <span className="font-semibold text-[#20201D]">
                            prasadcvs@adityaoutdoors.com
                          </span>
                          .
                        </p>
                      </div>

                      <div className="flex flex-wrap gap-3">
                        <a
                          href={preparedWhatsappUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-2 rounded-sm bg-[#D97732] px-5 py-3 text-xs font-semibold uppercase tracking-[0.14em] text-[#FFFFFF] hover:bg-[#A64B27] transition-colors"
                        >
                          <span>Open WhatsApp Chat</span>
                          <ArrowUpRight className="h-4 w-4" />
                        </a>

                        {preparedMailto && (
                          <a
                            href={preparedMailto}
                            className="inline-flex items-center gap-2 rounded-sm border border-[#E8E0D4] bg-[#FFFAF0] px-5 py-3 text-xs font-semibold uppercase tracking-[0.14em] text-[#20201D] hover:border-[#D97732] transition-colors"
                          >
                            <span>Send via Email</span>
                            <Mail className="h-4 w-4 text-[#D97732]" />
                          </a>
                        )}

                        <Button
                          type="button"
                          variant="outline"
                          onClick={handleCopySummary}
                          className="gap-2"
                        >
                          {copiedSummary ? (
                            <>
                              <Check className="h-4 w-4 text-[#D97732]" />
                              <span>Copied Enquiry Text</span>
                            </>
                          ) : (
                            <>
                              <Copy className="h-4 w-4" />
                              <span>Copy Enquiry Details</span>
                            </>
                          )}
                        </Button>

                        <Button
                          type="button"
                          variant="ghost"
                          onClick={handleResetEnquiry}
                          className="gap-2"
                        >
                          <RotateCcw className="h-4 w-4" />
                          <span>Edit Enquiry</span>
                        </Button>
                      </div>
                    </motion.div>
                  ) : (
                    <motion.form
                      key="enquiry-form-body"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      onSubmit={handleSubmit(onSubmit)}
                      noValidate
                      className="flex-1 flex flex-col justify-between gap-5"
                    >
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                        <div>
                          <Label htmlFor="enquiry-name">Your Name *</Label>
                          <Input
                            id="enquiry-name"
                            placeholder="Full name"
                            aria-invalid={Boolean(errors.name)}
                            {...register("name")}
                          />
                          {errors.name && (
                            <p className="mt-1.5 text-xs text-[#A64B27]">
                              {errors.name.message}
                            </p>
                          )}
                        </div>

                        <div>
                          <Label htmlFor="enquiry-company">Company</Label>
                          <Input
                            id="enquiry-company"
                            placeholder="Company name"
                            {...register("company")}
                          />
                        </div>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                        <div>
                          <Label htmlFor="enquiry-email">Work Email *</Label>
                          <Input
                            id="enquiry-email"
                            type="email"
                            placeholder="you@company.com"
                            aria-invalid={Boolean(errors.email)}
                            {...register("email")}
                          />
                          {errors.email && (
                            <p className="mt-1.5 text-xs text-[#A64B27]">
                              {errors.email.message}
                            </p>
                          )}
                        </div>

                        <div>
                          <Label htmlFor="enquiry-phone">Phone Number</Label>
                          <Input
                            id="enquiry-phone"
                            type="tel"
                            placeholder="+91 99800 48111"
                            aria-invalid={Boolean(errors.phone)}
                            {...register("phone")}
                          />
                          {errors.phone && (
                            <p className="mt-1.5 text-xs text-[#A64B27]">
                              {errors.phone.message}
                            </p>
                          )}
                        </div>
                      </div>

                      <div>
                        <Label htmlFor="enquiry-service">
                          What can we help with? *
                        </Label>
                        <Controller
                          control={control}
                          name="service"
                          render={({ field }) => (
                            <Select
                              onValueChange={field.onChange}
                              value={field.value}
                            >
                              <SelectTrigger
                                id="enquiry-service"
                                aria-invalid={Boolean(errors.service)}
                              >
                                <SelectValue placeholder="Select a service" />
                              </SelectTrigger>
                              <SelectContent>
                                {HELP_OPTIONS.map((opt) => (
                                  <SelectItem key={opt} value={opt}>
                                    {opt}
                                  </SelectItem>
                                ))}
                              </SelectContent>
                            </Select>
                          )}
                        />
                        {errors.service && (
                          <p className="mt-1.5 text-xs text-[#A64B27]">
                            {errors.service.message}
                          </p>
                        )}
                      </div>

                      <div className="flex-1 flex flex-col">
                        <Label htmlFor="enquiry-details">
                          Tell us about your project *
                        </Label>
                        <Textarea
                          id="enquiry-details"
                          rows={7}
                          placeholder="Campaign goals, locations, timelines, or anything else we should know..."
                          aria-invalid={Boolean(errors.projectDetails)}
                          className="flex-1 min-h-[160px]"
                          {...register("projectDetails")}
                        />
                        {errors.projectDetails && (
                          <p className="mt-1.5 text-xs text-[#A64B27]">
                            {errors.projectDetails.message}
                          </p>
                        )}
                        {estimateAddedNotice && (
                          <p className="mt-2 text-xs font-medium text-[#D97732]">
                            Indicative print &amp; fabrication estimate added to
                            your project details.
                          </p>
                        )}
                      </div>

                      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-2">
                        <p className="text-xs text-[#69665F]">
                          Your enquiry will be addressed to our team.
                        </p>
                        <Button
                          type="submit"
                          size="lg"
                          disabled={isSubmitting}
                          className="shrink-0"
                        >
                          <span>Send Enquiry</span>
                          <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                        </Button>
                      </div>
                    </motion.form>
                  )}
                </AnimatePresence>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* PRINTING & FABRICATION COST CALCULATOR (#FFFAF0) */}
      <section
        id="cost-calculator"
        className="bg-[#FFFAF0] py-20 lg:py-28 border-b border-[#E8E0D4]"
      >
        <div className="mx-auto max-w-[1380px] px-6 sm:px-10 lg:px-14">
          <div className="max-w-2xl mb-14 space-y-4">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#D97732]">
              QUICK PROJECT ESTIMATE
            </p>
            <GsapTextReveal
              as="h2"
              mode="lines"
              text="Printing & fabrication cost calculator."
              lines={["Printing & fabrication", "cost calculator."]}
              className="editorial-h2 text-[#20201D]"
            />
            <p className="text-base text-[#69665F] leading-relaxed">
              Build an indicative estimate based on size, quantity, print
              material and finishing requirements.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
            {/* Calculator Inputs */}
            <div className="lg:col-span-7 border border-[#E8E0D4] bg-[#FFFFFF] p-7 sm:p-10 space-y-7">
              <div>
                <Label htmlFor="calc-material">Print Material</Label>
                <Select
                  value={material}
                  onValueChange={(val) =>
                    setMaterial(val as (typeof PRINT_MATERIALS)[number])
                  }
                >
                  <SelectTrigger id="calc-material">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {PRINT_MATERIALS.map((mat) => (
                      <SelectItem key={mat} value={mat}>
                        {mat} (Sample rate: ₹
                        {SAMPLE_RATE_CONFIG.materialPerSqFt[mat]}/sq.ft.)
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
                <div>
                  <Label htmlFor="calc-width">Width (feet)</Label>
                  <Input
                    id="calc-width"
                    type="number"
                    min={1}
                    max={500}
                    step="0.5"
                    value={widthInput}
                    onChange={(e) => setWidthInput(e.target.value)}
                    aria-invalid={!widthValid}
                  />
                  {!widthValid && (
                    <p className="mt-1 text-xs text-[#A64B27]">
                      Enter width between 1 and 500 ft.
                    </p>
                  )}
                </div>

                <div>
                  <Label htmlFor="calc-height">Height (feet)</Label>
                  <Input
                    id="calc-height"
                    type="number"
                    min={1}
                    max={500}
                    step="0.5"
                    value={heightInput}
                    onChange={(e) => setHeightInput(e.target.value)}
                    aria-invalid={!heightValid}
                  />
                  {!heightValid && (
                    <p className="mt-1 text-xs text-[#A64B27]">
                      Enter height between 1 and 500 ft.
                    </p>
                  )}
                </div>

                <div>
                  <Label htmlFor="calc-qty">Quantity</Label>
                  <Input
                    id="calc-qty"
                    type="number"
                    min={1}
                    max={10000}
                    step="1"
                    value={quantityInput}
                    onChange={(e) => setQuantityInput(e.target.value)}
                    aria-invalid={!qtyValid}
                  />
                  {!qtyValid && (
                    <p className="mt-1 text-xs text-[#A64B27]">
                      Enter whole quantity (min 1).
                    </p>
                  )}
                </div>
              </div>

              <div>
                <Label>Print Sides</Label>
                <div className="grid grid-cols-2 gap-3">
                  {[
                    { id: "single" as const, label: "Single-sided" },
                    { id: "double" as const, label: "Double-sided" },
                  ].map((option) => (
                    <button
                      key={option.id}
                      type="button"
                      onClick={() => setPrintSides(option.id)}
                      className={cn(
                        "border px-4 py-3 text-sm font-medium transition-colors cursor-pointer text-left",
                        printSides === option.id
                          ? "border-[#20201D] bg-[#20201D] text-[#FFFFFF]"
                          : "border-[#E8E0D4] bg-[#FFFAF0] text-[#20201D] hover:border-[#D97732]"
                      )}
                    >
                      {option.label}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <Label>Fabrication / Mounting</Label>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <button
                    type="button"
                    onClick={handlePrintOnly}
                    className={cn(
                      "border px-4 py-3 text-sm font-medium transition-colors cursor-pointer text-left flex items-center justify-between",
                      isPrintOnly
                        ? "border-[#D97732] bg-[#FFFAF0] text-[#20201D]"
                        : "border-[#E8E0D4] bg-[#FFFFFF] text-[#69665F] hover:border-[#D97732]"
                    )}
                  >
                    <span>Print only</span>
                    {isPrintOnly && (
                      <Check className="h-4 w-4 text-[#D97732]" />
                    )}
                  </button>

                  <button
                    type="button"
                    onClick={() => setIncludeLamination((v) => !v)}
                    className={cn(
                      "border px-4 py-3 text-sm font-medium transition-colors cursor-pointer text-left flex items-center justify-between",
                      includeLamination
                        ? "border-[#D97732] bg-[#FFFAF0] text-[#20201D]"
                        : "border-[#E8E0D4] bg-[#FFFFFF] text-[#69665F] hover:border-[#D97732]"
                    )}
                  >
                    <span>Add lamination / protective finish</span>
                    {includeLamination && (
                      <Check className="h-4 w-4 text-[#D97732]" />
                    )}
                  </button>

                  <button
                    type="button"
                    onClick={() => setIncludeInstallation((v) => !v)}
                    className={cn(
                      "border px-4 py-3 text-sm font-medium transition-colors cursor-pointer text-left flex items-center justify-between",
                      includeInstallation
                        ? "border-[#D97732] bg-[#FFFAF0] text-[#20201D]"
                        : "border-[#E8E0D4] bg-[#FFFFFF] text-[#69665F] hover:border-[#D97732]"
                    )}
                  >
                    <span>Include installation</span>
                    {includeInstallation && (
                      <Check className="h-4 w-4 text-[#D97732]" />
                    )}
                  </button>

                  <button
                    type="button"
                    onClick={() => setIncludeArtwork((v) => !v)}
                    className={cn(
                      "border px-4 py-3 text-sm font-medium transition-colors cursor-pointer text-left flex items-center justify-between",
                      includeArtwork
                        ? "border-[#D97732] bg-[#FFFAF0] text-[#20201D]"
                        : "border-[#E8E0D4] bg-[#FFFFFF] text-[#69665F] hover:border-[#D97732]"
                    )}
                  >
                    <span>Include artwork adaptation</span>
                    {includeArtwork && (
                      <Check className="h-4 w-4 text-[#D97732]" />
                    )}
                  </button>
                </div>
              </div>
            </div>

            {/* Live Estimate Breakdown */}
            <div className="lg:col-span-5">
              <TiltCard3D maxTilt={3.5}>
                <div className="border border-[#E8E0D4] bg-[#F5EFE3] p-7 sm:p-9 space-y-6">
                  <div className="flex items-start justify-between gap-4 border-b border-[#E8E0D4] pb-6">
                    <div>
                      <span className="inline-flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.18em] text-[#D97732] mb-2">
                        <Calculator className="h-3.5 w-3.5" />
                        Indicative Planning Estimate
                      </span>
                      <p className="text-xs text-[#69665F]">
                        Estimated project value
                      </p>
                      <motion.p
                        key={Math.round(estimatedTotal)}
                        initial={{ opacity: 0.65, y: 4 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.2 }}
                        className="mt-1 font-heading text-3xl sm:text-4xl font-bold text-[#20201D] tabular-nums"
                      >
                        ₹ {formatINR(estimatedTotal)}
                      </motion.p>
                    </div>
                  </div>

                  <dl className="space-y-3 text-sm">
                    <div className="flex items-center justify-between">
                      <dt className="text-[#69665F]">Area per piece</dt>
                      <dd className="font-medium text-[#20201D] tabular-nums">
                        {areaPerPiece.toFixed(1)} sq. ft.
                      </dd>
                    </div>
                    <div className="flex items-center justify-between">
                      <dt className="text-[#69665F]">Total area</dt>
                      <dd className="font-medium text-[#20201D] tabular-nums">
                        {totalArea.toFixed(1)} sq. ft.
                      </dd>
                    </div>
                    <div className="flex items-center justify-between border-t border-[#E8E0D4] pt-3">
                      <dt className="text-[#69665F]">Printing</dt>
                      <dd className="font-medium text-[#20201D] tabular-nums">
                        ₹ {formatINR(printingCost)}
                      </dd>
                    </div>
                    <div className="flex items-center justify-between">
                      <dt className="text-[#69665F]">Finishing &amp; fabrication</dt>
                      <dd className="font-medium text-[#20201D] tabular-nums">
                        ₹ {formatINR(finishingCost)}
                      </dd>
                    </div>
                    <div className="flex items-center justify-between">
                      <dt className="text-[#69665F]">Installation &amp; artwork</dt>
                      <dd className="font-medium text-[#20201D] tabular-nums">
                        ₹ {formatINR(installationAndArtworkCost)}
                      </dd>
                    </div>
                    <div className="flex items-center justify-between">
                      <dt className="text-[#69665F]">GST (18%)</dt>
                      <dd className="font-medium text-[#20201D] tabular-nums">
                        ₹ {formatINR(gstAmount)}
                      </dd>
                    </div>
                  </dl>

                  <Button
                    type="button"
                    size="lg"
                    disabled={!widthValid || !heightValid || !qtyValid}
                    onClick={handleAddEstimateToEnquiry}
                    className="w-full justify-between"
                  >
                    <span>Add Estimate to Enquiry</span>
                    <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </Button>

                  <p className="text-xs text-[#69665F] leading-relaxed border-t border-[#E8E0D4] pt-4">
                    Indicative planning estimate only. Final pricing depends on
                    material grade, site conditions, artwork, wastage and
                    confirmed specifications. Rates are sample estimates and can
                    be tuned to actual vendor or in-house pricing.
                  </p>
                </div>
              </TiltCard3D>
            </div>
          </div>
        </div>
      </section>

      {/* FINAL CTA (#24231F) */}
      <section className="bg-[#24231F] text-[#FFFFFF] py-20 lg:py-24">
        <div className="mx-auto max-w-[1380px] px-6 sm:px-10 lg:px-14 flex flex-col lg:flex-row lg:items-center justify-between gap-8">
          <div className="space-y-2">
            <h2 className="editorial-h2 text-[#FFFFFF]">
              Have a campaign in mind?
            </h2>
            <p className="text-lg sm:text-xl text-[#FFFFFF]/75">
              Let&apos;s bring it to life.
            </p>
          </div>

          <a
            href="#enquiry-form"
            className="group inline-flex items-center gap-2.5 rounded-sm bg-[#D97732] px-7 py-3.5 text-sm font-semibold tracking-wide text-[#FFFFFF] transition-colors duration-300 hover:bg-[#A64B27] self-start lg:self-auto"
          >
            <span>Talk to Our Team</span>
            <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
          </a>
        </div>
      </section>
    </>
  );
}
