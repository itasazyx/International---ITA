import type { Metadata } from "next";
import { ArrowLeft, Check, ShieldCheck, Sparkles, X } from "lucide-react";
import { Navbar } from "@/components/Navbar";
import { SiteFooter } from "@/components/SiteFooter";
import { GlassActionLink } from "@/components/GlassControls";
import { AuraFrameOverlay, Reveal, SpotlightCard } from "@/components/MotionPrimitives";
import { siteConfig } from "@/data/site";

export const metadata: Metadata = {
  title: "Commercial License | ITA — International Technologies Agency",
  description:
    "Clear commercial licensing terms for ITA Ready-Made Next.js templates, interactive kits, and bespoke Custom Builds.",
};

export default function LicensePage() {
  return (
    <>
      <Navbar />
      <main
        data-text-fx="detail-blueprint"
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
          <p className="font-mono text-xs uppercase tracking-widest text-sky-400">
            Commercial Licensing · Plain English
          </p>
          <h1 className="mt-2 bg-gradient-to-b from-white via-white to-zinc-400 bg-clip-text text-3xl font-bold tracking-tight text-transparent sm:text-4xl">
            ITA Commercial License
          </h1>
          <p className="mt-3 text-sm leading-relaxed text-zinc-300/85">
            Every Ready-Made template and Custom Build from {siteConfig.brandFull} comes with
            straightforward commercial usage rights—no hidden royalties, no recurring seat fees.
          </p>
        </Reveal>

        {/* Allowed vs Restricted Grid */}
        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2">
          <Reveal variant="scale" delayMs={90}>
            <SpotlightCard auraVariant="item" className="h-full rounded-2xl p-6">
              <div className="relative z-10">
                <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-400/30 bg-emerald-400/10 px-3 py-1 font-mono text-[11px] font-semibold text-emerald-300">
                  <Check className="h-3.5 w-3.5" />
                  What You CAN Do
                </span>
                <ul className="mt-5 space-y-2.5 text-sm text-zinc-200">
                  {[
                    "Use the source code to launch a commercial website, startup, or SaaS product.",
                    "Customize colors, typography, layouts, animations, and 3D assets freely.",
                    "Deploy on Vercel, Netlify, Cloudflare, or your own custom infrastructure.",
                    "Use a Standard License for 1 commercial end-product (own brand or 1 client project).",
                    "Keep 100% ownership of all custom work delivered under a Custom Build contract.",
                  ].map((item) => (
                    <li key={item} className="flex items-start gap-2.5">
                      <Check className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </SpotlightCard>
          </Reveal>

          <Reveal variant="scale" delayMs={160}>
            <SpotlightCard auraVariant="section" className="h-full rounded-2xl p-6">
              <div className="relative z-10">
                <span className="inline-flex items-center gap-1.5 rounded-full border border-rose-400/30 bg-rose-400/10 px-3 py-1 font-mono text-[11px] font-semibold text-rose-300">
                  <X className="h-3.5 w-3.5" />
                  What You CANNOT Do
                </span>
                <ul className="mt-5 space-y-2.5 text-sm text-zinc-200">
                  {[
                    "Resell, redistribute, or publish the template source code on marketplaces or public GitHub repos.",
                    "Package ITA templates as a competing website builder, UI kit, or template library.",
                    "Share a single license file across multiple unrelated companies or client projects.",
                    "Claim third-party placeholder showcase visuals as your registered trademark.",
                  ].map((item) => (
                    <li key={item} className="flex items-start gap-2.5">
                      <X className="mt-0.5 h-4 w-4 shrink-0 text-rose-400" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </SpotlightCard>
          </Reveal>
        </div>

        {/* Interactive Showcase & Demo Assets Clarity */}
        <Reveal variant="up" delayMs={140} className="mt-8">
          <div
            data-aura="package"
            className="liquid-glass aura-host rounded-2xl p-6 sm:p-7"
          >
            <AuraFrameOverlay />
            <div className="relative z-10 space-y-4">
              <div className="flex items-center gap-2 text-sky-300">
                <Sparkles className="h-4 w-4" />
                <h2 className="text-lg font-semibold text-white">
                  Interactive Concepts &amp; Media Assets Notice
                </h2>
              </div>
              <p className="text-sm leading-relaxed text-zinc-300/90">
                Live previews across ITA demonstrate interactive engineering engines (WebCodecs
                scroll-film scrubbing, Three.js r187 real-time 3D viewers, WebGL shader tours, and
                Liquid Glass UI). All demo brand names, sample copy, and placeholder media clips
                are provided strictly for demonstration. When commissioning or purchasing a kit for
                production launch, your brand&apos;s own imagery, videos, 3D models, and copy are
                plugged into the clean codebase (or created bespoke under a Custom Build).
              </p>

              <div className="flex flex-wrap items-center justify-between gap-4 border-t border-white/10 pt-4">
                <span className="inline-flex items-center gap-2 text-xs text-emerald-300">
                  <ShieldCheck className="h-4 w-4" />
                  Need an Extended / Unlimited Agency License? Contact {siteConfig.contact.email}
                </span>
                <GlassActionLink
                  href="/#contact"
                  className="btn-glass-hero-primary btn-sheen rounded-full px-5 py-2 text-xs font-semibold text-black"
                >
                  <span className="relative z-10">Ask About Licensing</span>
                </GlassActionLink>
              </div>
            </div>
          </div>
        </Reveal>
      </main>
      <SiteFooter />
    </>
  );
}
