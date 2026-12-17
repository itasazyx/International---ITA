"use client";

import { useState } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  ArrowUpRight,
  Check,
  ExternalLink,
  Layers,
  Monitor,
  Palette,
  ShieldCheck,
  Smartphone,
  Sparkles,
  Tablet,
  Zap,
} from "lucide-react";
import { templates, type TemplateItem } from "@/data/templates";
import { TemplatePreviewArt } from "./TemplatePreviewArt";
import { GlassActionLink, trackButtonSpot } from "./GlassControls";
import { AuraFrameOverlay, Reveal, SpotlightCard } from "./MotionPrimitives";

type ViewportMode = "desktop" | "tablet" | "mobile";

export function TemplateDetailClient({ template }: { template: TemplateItem }) {
  const [viewport, setViewport] = useState<ViewportMode>("desktop");

  const related = templates
    .filter((t) => t.slug !== template.slug)
    .sort((a, b) => {
      const aSame = a.category === template.category ? 1 : 0;
      const bSame = b.category === template.category ? 1 : 0;
      return bSame - aSame;
    })
    .slice(0, 3);

  return (
    <main
      data-text-fx="detail-blueprint"
      className="mx-auto max-w-6xl px-4 py-10 sm:px-6 lg:px-8"
    >
      {/* Top Bar: Back Pill + Responsive Viewport Preview Switcher */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <GlassActionLink
          href="/#ready-made"
          className="optical-glass-pill btn-glass-back group inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs font-medium text-zinc-200 transition hover:text-white"
        >
          <ArrowLeft className="relative z-10 h-3.5 w-3.5 transition-transform duration-200 group-hover:-translate-x-1" />
          <span className="relative z-10">Back to Ready-Made Gallery</span>
        </GlassActionLink>

        <div className="liquid-glass inline-flex items-center gap-1 rounded-full p-1">
          {(
            [
              { id: "desktop", label: "Desktop", icon: Monitor },
              { id: "tablet", label: "Tablet", icon: Tablet },
              { id: "mobile", label: "Mobile", icon: Smartphone },
            ] as const
          ).map(({ id, label, icon: Icon }) => (
            <button
              key={id}
              type="button"
              onClick={() => setViewport(id)}
              data-active={viewport === id ? "true" : "false"}
              data-cursor-zone="button"
              className="btn-glass-sort relative z-10 inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-[11px] font-semibold text-zinc-300 hover:text-white"
            >
              <Icon className="h-3.5 w-3.5" />
              <span className="hidden sm:inline">{label}</span>
            </button>
          ))}
        </div>
      </div>

      <div className="mt-7 grid grid-cols-1 gap-10 lg:grid-cols-12">
        {/* LEFT COLUMN: Interactive Preview + Scroll-Revealed Deep Walkthrough */}
        <div className="space-y-8 lg:col-span-7">
          {/* Interactive Responsive Preview Frame */}
          <Reveal variant="scale">
            <div className="liquid-glass rounded-3xl p-3 sm:p-4">
              <div className="relative z-10 flex justify-center">
                <div
                  className={`transition-all duration-500 ease-out ${
                    viewport === "desktop"
                      ? "w-full"
                      : viewport === "tablet"
                      ? "w-[78%] max-w-[540px]"
                      : "w-[56%] max-w-[330px]"
                  }`}
                >
                  <TemplatePreviewArt template={template} large />
                </div>
              </div>
            </div>
          </Reveal>

          {/* Scroll-Reveal #1: Key Highlights & Speed Proof */}
          <Reveal delayMs={60}>
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
              {template.highlights.map((h, idx) => (
                <Reveal key={h.label} delayMs={idx * 70}>
                  <SpotlightCard className="h-full rounded-2xl p-4">
                    <div className="relative z-10">
                      <p className="font-mono text-[10px] uppercase tracking-wider text-sky-400">
                        {h.label}
                      </p>
                      <p className="tx-metric mt-1.5 font-mono text-lg font-bold text-white">
                        {h.value}
                      </p>
                      <p className="mt-1 text-xs leading-relaxed text-zinc-300/80">
                        {h.detail}
                      </p>
                    </div>
                  </SpotlightCard>
                </Reveal>
              ))}
            </div>
          </Reveal>

          {/* Scroll-Reveal #2: Overview Story */}
          <Reveal delayMs={80}>
            <div className="liquid-glass rounded-2xl p-6 sm:p-7">
              <div className="relative z-10">
                <p className="font-mono text-[11px] uppercase tracking-widest text-sky-400">
                  Overview
                </p>
                <h2 className="mt-1.5 text-xl font-bold tracking-tight text-white">
                  Built to Convert &amp; Impress Immediately
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-zinc-300/90">
                  {template.description}
                </p>
              </div>
            </div>
          </Reveal>

          {/* Scroll-Reveal #3: Section-by-Section Architecture Blueprint */}
          <div className="space-y-4">
            <Reveal>
              <div className="flex items-center justify-between">
                <div>
                  <p className="font-mono text-[11px] uppercase tracking-widest text-sky-400">
                    Inside This Template
                  </p>
                  <h2 className="mt-1 text-xl font-bold tracking-tight text-white">
                    Section-by-Section Breakdown
                  </h2>
                </div>
                <span className="inline-flex items-center gap-1.5 rounded-full border border-white/12 bg-white/[0.04] px-3 py-1 font-mono text-[11px] text-zinc-300">
                  <Layers className="h-3.5 w-3.5 text-sky-400" />
                  {template.sections.length} Core Modules
                </span>
              </div>
            </Reveal>

            <div className="space-y-3.5">
              {template.sections.map((sec, idx) => (
                <Reveal key={sec.code} delayMs={idx * 80}>
                  <SpotlightCard className="rounded-2xl p-5">
                    <div className="relative z-10 flex flex-col gap-2 sm:flex-row sm:items-start sm:justify-between">
                      <div className="flex items-start gap-3.5">
                        <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl border border-sky-400/30 bg-sky-400/12 font-mono text-xs font-bold text-sky-300">
                          {sec.code}
                        </span>
                        <div>
                          <h3 className="text-sm font-semibold text-white sm:text-base">
                            {sec.title}
                          </h3>
                          <p className="mt-1 text-xs leading-relaxed text-zinc-300/85 sm:text-sm">
                            {sec.summary}
                          </p>
                        </div>
                      </div>
                      <span className="ml-11 shrink-0 self-start rounded-full border border-purple-400/25 bg-purple-400/10 px-2.5 py-1 font-mono text-[10px] text-purple-200 sm:ml-2">
                        {sec.interaction}
                      </span>
                    </div>
                  </SpotlightCard>
                </Reveal>
              ))}
            </div>
          </div>

          {/* Scroll-Reveal #4: Design Tokens & Palette */}
          <Reveal delayMs={60}>
            <div className="liquid-glass rounded-2xl p-6 sm:p-7">
              <div className="relative z-10">
                <div className="flex items-center gap-2">
                  <Palette className="h-4 w-4 text-sky-400" />
                  <h2 className="text-base font-semibold text-white">
                    Color System &amp; Deliverables
                  </h2>
                </div>

                <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-4">
                  {template.palette.map((swatch) => (
                    <div
                      key={swatch.name}
                      className="rounded-xl border border-white/10 bg-black/35 p-2.5"
                    >
                      <div
                        className="h-9 w-full rounded-lg border border-white/15"
                        style={{ backgroundColor: swatch.hex }}
                      />
                      <p className="mt-2 text-xs font-medium text-white">{swatch.name}</p>
                      <p className="font-mono text-[10px] text-zinc-400">{swatch.hex}</p>
                    </div>
                  ))}
                </div>

                <h3 className="mt-7 text-sm font-semibold text-white">
                  What&apos;s Included in Your License
                </h3>
                <ul className="mt-3 space-y-2.5">
                  {template.included.map((item) => (
                    <li key={item} className="flex items-start gap-2.5 text-sm text-zinc-200">
                      <Check className="mt-0.5 h-4 w-4 shrink-0 text-sky-400" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </Reveal>
        </div>

        {/* RIGHT COLUMN: Sticky Liquid Glass Purchase & Spec Card */}
        <div className="lg:col-span-5">
          <div className="sticky top-24">
            <Reveal variant="right" delayMs={90}>
              <div
                data-aura="package"
                className="liquid-glass aura-host rounded-3xl p-6 sm:p-7"
              >
            <AuraFrameOverlay />
            <div className="relative z-10">
              <div className="flex items-center justify-between gap-2">
                <span className="rounded-full border border-white/15 bg-white/[0.06] px-3 py-1 text-xs font-medium text-sky-200 backdrop-blur-md">
                  {template.category}
                </span>
                <span className="inline-flex items-center gap-1 rounded-full border border-emerald-400/25 bg-emerald-400/10 px-2.5 py-1 font-mono text-xs text-emerald-300">
                  <Zap className="h-3.5 w-3.5" />
                  {template.lighthouseScore}/100 Speed
                </span>
              </div>

              <h1 className="mt-4 text-2xl font-bold tracking-tight text-white sm:text-3xl">
                {template.name}
              </h1>
              <p className="mt-2 text-sm leading-relaxed text-zinc-300/85">
                {template.tagline}
              </p>

              <div className="mt-6 flex items-baseline justify-between border-y border-white/10 py-4">
                <div className="flex items-baseline gap-2">
                  <span className="tx-price inline-block font-mono text-3xl font-bold text-white">
                    ${template.price}
                  </span>
                  <span className="text-xs text-zinc-400">USD · One-time license</span>
                </div>
                <span className="font-mono text-[11px] text-zinc-400">
                  {template.bundleSize}
                </span>
              </div>

              <div className="mt-5 flex flex-wrap gap-1.5">
                {template.techStack.map((tech) => (
                  <span
                    key={tech}
                    className="tx-chip rounded-lg border border-white/12 bg-black/35 px-2.5 py-1 font-mono text-[11px] text-zinc-200"
                  >
                    {tech}
                  </span>
                ))}
              </div>

              <div className="mt-5 flex items-start gap-2.5 rounded-xl border border-white/10 bg-white/[0.04] p-3.5 text-xs text-zinc-200">
                <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400" />
                <span>{template.support}</span>
              </div>

              <div className="mt-6 space-y-3">
                <GlassActionLink
                  href={`/preview/${template.slug}`}
                  className="btn-glass-package-featured btn-sheen group flex w-full items-center justify-center gap-2 rounded-full py-3.5 text-center text-sm font-semibold text-black"
                >
                  <ExternalLink className="relative z-10 h-4 w-4 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                  <span className="relative z-10">Open Live Preview</span>
                </GlassActionLink>

                {template.checkoutUrl ? (
                  <GlassActionLink
                    href={template.checkoutUrl}
                    external
                    className="btn-glass-hero-primary btn-sheen block w-full rounded-full py-3.5 text-center text-sm font-semibold text-black"
                  >
                    <span className="relative z-10">Buy Now (${template.price})</span>
                  </GlassActionLink>
                ) : (
                  <GlassActionLink
                    href={`/?track=ready-made&template=${encodeURIComponent(template.slug)}#contact`}
                    className="btn-glass-package block w-full rounded-full py-3.5 text-center text-sm font-semibold text-white"
                  >
                    <span className="relative z-10">Get This Template (${template.price})</span>
                  </GlassActionLink>
                )}

                <GlassActionLink
                  href={`/?track=custom&template=${encodeURIComponent(template.slug)}#contact`}
                  className="btn-glass-hero-secondary group flex w-full items-center justify-center gap-2 rounded-full py-3.5 text-center text-sm font-semibold text-white"
                >
                  <Sparkles className="relative z-10 h-4 w-4 text-sky-300 transition-transform duration-300 group-hover:rotate-12" />
                  <span className="relative z-10">Customize This For My Brand</span>
                </GlassActionLink>
              </div>
            </div>
              </div>
            </Reveal>
          </div>
        </div>
      </div>

      {/* Scroll-Reveal #5: Explore Related Templates */}
      <section className="mt-20 border-t border-white/8 pt-14">
        <Reveal>
          <div className="flex items-end justify-between gap-4">
            <div>
              <p className="font-mono text-xs uppercase tracking-widest text-sky-400">
                Continue Exploring
              </p>
              <h2 className="mt-1 text-2xl font-bold tracking-tight text-white">
                More Ready-Made Templates
              </h2>
            </div>
            <GlassActionLink
              href="/#ready-made"
              className="btn-glass-tab rounded-full px-4 py-1.5 text-xs font-medium text-zinc-200 hover:text-white"
            >
              <span className="relative z-10">View All {templates.length}</span>
            </GlassActionLink>
          </div>
        </Reveal>

        <div className="mt-7 grid grid-cols-1 gap-6 sm:grid-cols-3">
          {related.map((item, idx) => (
            <Reveal key={item.slug} variant="scale" delayMs={idx * 85}>
              <SpotlightCard auraVariant="item" className="h-full rounded-2xl">
                <Link
                  href={`/templates/${item.slug}`}
                  data-cursor-zone="card"
                  className="group relative z-10 flex h-full flex-col p-3"
                >
                  <div className="relative overflow-hidden rounded-xl">
                    <TemplatePreviewArt template={item} />
                    <span className="optical-glass-pill absolute right-2.5 top-2.5 z-20 rounded-full px-2.5 py-0.5 text-[10px] font-semibold text-white">
                      <span className="relative z-10">{item.badge}</span>
                    </span>
                  </div>

                  <div className="mt-3 flex items-start justify-between gap-2 px-1">
                    <div>
                      <h3 className="text-sm font-semibold text-white transition-colors group-hover:text-sky-300">
                        {item.name}
                      </h3>
                      <p className="text-xs text-zinc-400">{item.category}</p>
                    </div>
                    <span className="rounded-lg border border-white/15 bg-white/[0.07] px-2 py-0.5 font-mono text-xs font-semibold text-white">
                      ${item.price}
                    </span>
                  </div>

                  <div className="mt-auto pt-3.5 px-1">
                    <span
                      data-magnetic="true"
                      onMouseMove={trackButtonSpot}
                      className="btn-glass-card btn-sheen inline-flex w-full items-center justify-between rounded-xl px-3 py-1.5 text-xs font-semibold text-zinc-100"
                    >
                      <span className="relative z-10">Inspect Template</span>
                      <ArrowUpRight className="relative z-10 h-3.5 w-3.5 text-sky-300" />
                    </span>
                  </div>
                </Link>
              </SpotlightCard>
            </Reveal>
          ))}
        </div>
      </section>
    </main>
  );
}
