import type { Metadata } from "next";
import { PanIndiaMapSection } from "@/components/home/PanIndiaMapSection";

export const metadata: Metadata = {
  title: "Pan-India Reach",
  description:
    "Explore Aditya Outdoors' execution coverage across Delhi NCR, Jaipur, Ahmedabad, Mumbai, Pune, Bengaluru, Chennai, Hyderabad, Kochi, Kolkata, Lucknow, and Guwahati.",
};

export default function ReachPage() {
  return <PanIndiaMapSection variant="reach" />;
}
