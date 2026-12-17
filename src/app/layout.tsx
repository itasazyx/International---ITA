import type { Metadata } from "next";
import { Inter, Plus_Jakarta_Sans, JetBrains_Mono } from "next/font/google";
import {
  OpticalGlassDefs,
  OpticalBackdrop,
  LiquidGlassCursor,
  DragToScroll,
  LiquidGlassScrollbar,
} from "@/components/OpticalGlassSystem";
import { ScrollProgressBar } from "@/components/MotionPrimitives";
import { MagneticButtonEngine } from "@/components/MagneticButtonEngine";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-jakarta",
});

const jetbrains = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
});

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3005"),
  title: "ITA — International Technologies Agency | Custom Websites & Ready-Made Templates",
  description:
    "Fast, zero-lag, high-converting websites and interactive templates for international startups and modern brands. Buy ready-made or commission a custom build.",
  openGraph: {
    title: "ITA — International Technologies Agency",
    description:
      "Fast, 60fps Liquid Glass websites & Ready-Made Next.js templates built for international startups and modern brands.",
    siteName: "International Technologies Agency",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "ITA — International Technologies Agency",
    description:
      "Launch fast with Ready-Made Next.js templates ($45–$129) or commission a bespoke Custom Build from $500.",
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
      className={`${inter.variable} ${jakarta.variable} ${jetbrains.variable}`}
    >
      <body className="min-h-screen text-zinc-50 antialiased selection:bg-sky-500/30 selection:text-white">
        <OpticalGlassDefs />
        <OpticalBackdrop />
        <ScrollProgressBar />
        <MagneticButtonEngine />
        <LiquidGlassCursor />
        <DragToScroll />
        <LiquidGlassScrollbar />
        {children}
      </body>
    </html>
  );
}
