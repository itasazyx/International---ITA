import type { Metadata } from "next";
import { ArrowLeft, ShieldCheck } from "lucide-react";
import { Navbar } from "@/components/Navbar";
import { SiteFooter } from "@/components/SiteFooter";
import { GlassActionLink } from "@/components/GlassControls";
import { AuraFrameOverlay, Reveal } from "@/components/MotionPrimitives";
import { siteConfig } from "@/data/site";

export const metadata: Metadata = {
  title: "Privacy Policy | ITA — International Technologies Agency",
  description:
    "How International Technologies Agency collects, protects, and minimizes client inquiry and portal data.",
};

const sections = [
  {
    num: "01",
    title: "Minimal Data Collection",
    body: "We collect only the information you actively submit: your name, email address, selected package or template, and project brief when sending an inquiry, plus your encrypted login credentials if you create a Client Portal account.",
  },
  {
    num: "02",
    title: "How We Use Your Information",
    body: "Your details are used strictly to send your project quote, deliver purchased template source code, provide technical support, and manage active staging links inside the ITA Client Portal. We never sell, rent, or trade your email to third parties.",
  },
  {
    num: "03",
    title: "Security & Cookies",
    body: "Passwords are salted and hashed with Node.js scrypt. Sessions use signed HttpOnly cookies (ita_session) solely to keep you signed in to the Client Portal. ITA does not load invasive third-party advertising trackers.",
  },
  {
    num: "04",
    title: "Data Access & Deletion Requests",
    body: `You may request a copy of your stored inquiries or permanent deletion of your account and records at any time by emailing ${siteConfig.contact.email}. Requests are honored within 48 hours.`,
  },
];

export default function PrivacyPage() {
  return (
    <>
      <Navbar />
      <main
        data-text-fx="portal-orbit"
        className="mx-auto max-w-4xl px-4 py-12 sm:px-6 lg:px-8"
      >
        <Reveal variant="fade">
          <GlassActionLink
            href="/"
            className="optical-glass-pill btn-glass-back group inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs font-medium text-zinc-200 hover:text-white"
          >
            <ArrowLeft className="relative z-10 h-3.5 w-3.5 transition-transform duration-200 group-hover:-translate-x-1" />
            <span className="relative z-10">Back to ITA Home</span>
          </GlassActionLink>
        </Reveal>

        <Reveal variant="up" delayMs={60} className="mt-8">
          <div className="optical-glass-pill mb-4 inline-flex items-center gap-2 rounded-full px-3.5 py-1 text-xs font-medium text-emerald-300">
            <ShieldCheck className="relative z-10 h-3.5 w-3.5" />
            <span className="relative z-10">Zero Ad Trackers · Privacy First</span>
          </div>
          <h1 className="bg-gradient-to-b from-white via-white to-zinc-400 bg-clip-text text-3xl font-bold tracking-tight text-transparent sm:text-4xl">
            Privacy Policy
          </h1>
          <p className="mt-3 text-sm leading-relaxed text-zinc-300/85">
            {siteConfig.brandFull} respects your privacy and keeps data collection lean and
            transparent.
          </p>
        </Reveal>

        <div className="mt-10 space-y-4">
          {sections.map((s, idx) => (
            <Reveal key={s.num} variant="up" delayMs={idx * 65}>
              <div
                data-aura="section"
                className="liquid-glass aura-host rounded-2xl p-6"
              >
                <AuraFrameOverlay />
                <div className="relative z-10 flex items-start gap-4">
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl border border-purple-400/30 bg-purple-400/12 font-mono text-xs font-bold text-purple-300">
                    {s.num}
                  </span>
                  <div>
                    <h2 className="text-base font-semibold text-white">{s.title}</h2>
                    <p className="mt-2 text-sm leading-relaxed text-zinc-300/85">{s.body}</p>
                  </div>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </main>
      <SiteFooter />
    </>
  );
}
