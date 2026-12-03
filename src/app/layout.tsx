import type { Metadata } from "next";
import { Inter, Manrope, Plus_Jakarta_Sans } from "next/font/google";
import { MotionProvider } from "@/components/motion/MotionProvider";
import { PageTransition } from "@/components/motion/PageTransition";
import { RouteSplashTransition } from "@/components/motion/RouteSplashTransition";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { SiteFooter } from "@/components/layout/SiteFooter";
import "./globals.css";

const manrope = Manrope({
  variable: "--font-manrope",
  subsets: ["latin"],
  weight: ["500", "600", "700", "800"],
  display: "swap",
});

const plusJakarta = Plus_Jakarta_Sans({
  variable: "--font-jakarta",
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  display: "swap",
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "Aditya Outdoors — Creative Production & Architectural Brand Environments",
    template: "%s | Aditya Outdoors",
  },
  description:
    "Bengaluru-headquartered BTL, corporate events, and outdoor advertising agency powered by in-house UV printing, CNC, laser, and custom fabrication machinery across India.",
  icons: {
    icon: "/images/aditya-outdoors-logo.png",
    shortcut: "/images/aditya-outdoors-logo.png",
    apple: "/images/aditya-outdoors-logo.png",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${manrope.variable} ${plusJakarta.variable} ${inter.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-[#FFFAF0] text-[#20201D]">
        <MotionProvider>
          <RouteSplashTransition />
          <SiteHeader />
          <PageTransition>
            <main className="flex-1">{children}</main>
          </PageTransition>
          <SiteFooter />
        </MotionProvider>
      </body>
    </html>
  );
}
