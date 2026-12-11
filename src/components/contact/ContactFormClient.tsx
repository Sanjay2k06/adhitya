"use client";

import * as React from "react";
import { useForm, Controller } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, CheckCircle2, RotateCcw } from "lucide-react";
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
import { SERVICES } from "@/lib/data";

const contactSchema = z.object({
  fullName: z
    .string()
    .trim()
    .min(2, "Please enter your full name (at least 2 characters).")
    .max(120, "Full name must be 120 characters or fewer."),
  company: z
    .string()
    .trim()
    .min(2, "Please enter your company or agency name.")
    .max(120, "Company name must be 120 characters or fewer."),
  email: z
    .string()
    .trim()
    .email("Please enter a valid work email address.")
    .max(160, "Email address must be 160 characters or fewer."),
  phone: z
    .string()
    .trim()
    .min(7, "Please enter a valid contact number.")
    .max(24, "Phone number must be 24 characters or fewer.")
    .regex(/^[+\d\s()-]{7,20}$/, "Phone number contains invalid characters."),
  service: z.string().min(1, "Please select a primary production discipline.").max(80),
  timeline: z.string().min(1, "Please select your target timeline.").max(80),
  city: z
    .string()
    .trim()
    .min(2, "Please enter the installation city or venue.")
    .max(120, "City name must be 120 characters or fewer."),
  brief: z
    .string()
    .trim()
    .min(
      20,
      "Please share at least 20 characters describing scope, footprint, or deliverables."
    )
    .max(2000, "Project brief must be 2000 characters or fewer."),
});

type ContactFormValues = z.infer<typeof contactSchema>;

export function ContactFormClient({
  defaultService,
}: {
  defaultService?: string;
}) {
  const [submittedRefId, setSubmittedRefId] = React.useState<string | null>(
    null
  );
  const [submittedName, setSubmittedName] = React.useState<string>("");

  const {
    register,
    control,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<ContactFormValues>({
    resolver: zodResolver(contactSchema),
    defaultValues: {
      fullName: "",
      company: "",
      email: "",
      phone: "",
      service: defaultService || "",
      timeline: "",
      city: "",
      brief: "",
    },
  });

  const onSubmit = async (data: ContactFormValues) => {
    await new Promise((resolve) => setTimeout(resolve, 450));
    const seed = Array.from(`${data.email}:${data.company}`).reduce(
      (acc, ch) => (acc * 31 + ch.charCodeAt(0)) % 9000,
      1000
    );
    const code = `AO-2026-${1000 + seed}`;
    setSubmittedName(data.fullName);
    setSubmittedRefId(code);
  };

  const handleReset = () => {
    setSubmittedRefId(null);
    reset();
  };

  return (
    <div className="bg-[#FFFFFF] border border-[#E8E0D4] p-7 sm:p-10 lg:p-12">
      <AnimatePresence mode="wait">
        {submittedRefId ? (
          <motion.div
            key="submitted"
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            className="py-10 text-center max-w-lg mx-auto space-y-5"
          >
            <div className="mx-auto inline-flex h-14 w-14 items-center justify-center rounded-full bg-[#D97732]/12 text-[#D97732]">
              <CheckCircle2 className="h-7 w-7" />
            </div>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#D97732]">
              Brief Logged • Reference {submittedRefId}
            </p>
            <h3 className="editorial-h3 text-[#20201D]">
              Thank You, {submittedName}. Your Production Brief Is With Our
              Estimating Desk.
            </h3>
            <p className="text-sm text-[#69665F] leading-relaxed">
              A senior project director from our Lower Parel studio will review
              your scope and reply within one business day with feasibility
              notes and next steps.
            </p>
            <div className="pt-4">
              <Button
                type="button"
                variant="outline"
                onClick={handleReset}
                className="gap-2"
              >
                <RotateCcw className="h-4 w-4" />
                <span>Submit Another Brief</span>
              </Button>
            </div>
          </motion.div>
        ) : (
          <motion.form
            key="form"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onSubmit={handleSubmit(onSubmit)}
            noValidate
            className="space-y-6"
          >
            <div className="border-b border-[#E8E0D4] pb-5">
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#D97732] mb-1.5">
                Project Intake Form
              </p>
              <h2 className="editorial-h3 text-[#20201D]">
                Share Your Spatial & Production Requirements
              </h2>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div>
                <Label htmlFor="fullName">Full Name *</Label>
                <Input
                  id="fullName"
                  placeholder="Rohan Deshmukh"
                  aria-invalid={Boolean(errors.fullName)}
                  {...register("fullName")}
                />
                {errors.fullName && (
                  <p className="mt-1.5 text-xs text-[#A64B27]">
                    {errors.fullName.message}
                  </p>
                )}
              </div>

              <div>
                <Label htmlFor="company">Company / Brand *</Label>
                <Input
                  id="company"
                  placeholder="Vanguard Mobility India"
                  aria-invalid={Boolean(errors.company)}
                  {...register("company")}
                />
                {errors.company && (
                  <p className="mt-1.5 text-xs text-[#A64B27]">
                    {errors.company.message}
                  </p>
                )}
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div>
                <Label htmlFor="email">Work Email *</Label>
                <Input
                  id="email"
                  type="email"
                  placeholder="rohan@company.in"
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
                <Label htmlFor="phone">Phone Number *</Label>
                <Input
                  id="phone"
                  type="tel"
                  placeholder="+91 98200 12345"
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

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
              <div>
                <Label htmlFor="service-select">Production Discipline *</Label>
                <Controller
                  control={control}
                  name="service"
                  render={({ field }) => (
                    <Select
                      onValueChange={field.onChange}
                      value={field.value}
                    >
                      <SelectTrigger
                        id="service-select"
                        aria-invalid={Boolean(errors.service)}
                      >
                        <SelectValue placeholder="Select discipline" />
                      </SelectTrigger>
                      <SelectContent>
                        {SERVICES.map((s) => (
                          <SelectItem key={s.id} value={s.slug}>
                            {s.shortTitle}
                          </SelectItem>
                        ))}
                        <SelectItem value="multi-discipline">
                          Multi-Discipline Turnkey
                        </SelectItem>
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

              <div>
                <Label htmlFor="timeline-select">Target Timeline *</Label>
                <Controller
                  control={control}
                  name="timeline"
                  render={({ field }) => (
                    <Select
                      onValueChange={field.onChange}
                      value={field.value}
                    >
                      <SelectTrigger
                        id="timeline-select"
                        aria-invalid={Boolean(errors.timeline)}
                      >
                        <SelectValue placeholder="Select window" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="under-3-weeks">
                          Urgent (Under 3 Weeks)
                        </SelectItem>
                        <SelectItem value="1-2-months">1 – 2 Months</SelectItem>
                        <SelectItem value="quarter-plus">
                          3+ Months / Annual Rollout
                        </SelectItem>
                      </SelectContent>
                    </Select>
                  )}
                />
                {errors.timeline && (
                  <p className="mt-1.5 text-xs text-[#A64B27]">
                    {errors.timeline.message}
                  </p>
                )}
              </div>

              <div>
                <Label htmlFor="city">Target City / Venue *</Label>
                <Input
                  id="city"
                  placeholder="Mumbai • Jio World"
                  aria-invalid={Boolean(errors.city)}
                  {...register("city")}
                />
                {errors.city && (
                  <p className="mt-1.5 text-xs text-[#A64B27]">
                    {errors.city.message}
                  </p>
                )}
              </div>
            </div>

            <div>
              <Label htmlFor="brief">Project Scope & Footprint *</Label>
              <Textarea
                id="brief"
                placeholder="Share approximate dimensions (sq. m), indoor/outdoor site conditions, key deliverables, or whether architectural drawings are ready..."
                aria-invalid={Boolean(errors.brief)}
                {...register("brief")}
              />
              {errors.brief && (
                <p className="mt-1.5 text-xs text-[#A64B27]">
                  {errors.brief.message}
                </p>
              )}
            </div>

            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-2">
              <p className="text-xs text-[#69665F]">
                NDA-protected review available upon request for unreleased
                product launches.
              </p>
              <Button
                type="submit"
                size="lg"
                disabled={isSubmitting}
                className="shrink-0"
              >
                <span>
                  {isSubmitting ? "Submitting Brief..." : "Submit Project Brief"}
                </span>
                <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
              </Button>
            </div>
          </motion.form>
        )}
      </AnimatePresence>
    </div>
  );
}
