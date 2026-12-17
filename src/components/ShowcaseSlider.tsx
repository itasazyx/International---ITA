"use client";

import { useEffect, useState } from "react";
import {
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
  Pause,
  Play,
  Sparkles,
  Zap,
} from "lucide-react";
import { templates } from "@/data/templates";
import { TemplatePreviewArt } from "./TemplatePreviewArt";
import { GlassActionLink } from "./GlassControls";
import { AuraFrameOverlay, Reveal } from "./MotionPrimitives";

const spotlightSlugs = [
  "matcha-craft-atelier",
  "maison-levain-bakery",
  "ember-bun-burger",
  "nibbo-protein-shop",
];

const spotlightSlides = spotlightSlugs
  .map((slug) => templates.find((t) => t.slug === slug))
  .filter((t): t is NonNullable<typeof t> => Boolean(t));

export function ShowcaseSlider() {
  const [index, setIndex] = useState(0);
  const [direction, setDirection] = useState<"next" | "prev">("next");
  const [paused, setPaused] = useState(false);
  const [hovered, setHovered] = useState(false);

  const total = spotlightSlides.length;
  const active = spotlightSlides[index];

  const goNext = () => {
    setDirection("next");
    setIndex((prev) => (prev + 1) % total);
  };

  const goPrev = () => {
    setDirection("prev");
    setIndex((prev) => (prev - 1 + total) % total);
  };

  const goTo = (nextIdx: number) => {
    if (nextIdx === index) return;
    setDirection(nextIdx > index ? "next" : "prev");
    setIndex(nextIdx);
  };

  useEffect(() => {
    if (paused || hovered) return;
    const id = window.setInterval(() => {
      setDirection("next");
      setIndex((prev) => (prev + 1) % total);
    }, 5200);
    return () => window.clearInterval(id);
  }, [paused, hovered, total]);

  return (
    <section data-text-fx="spotlight-lens" className="border-b border-white/8 py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header bar with counter + glass prev/next controls */}
        <Reveal variant="up" className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="tx-eyebrow font-mono text-xs uppercase tracking-widest text-sky-400">
              Featured Spotlight · 4 Signature Interactive Builds
            </p>
            <h2 className="mt-1.5 text-2xl font-bold tracking-tight text-white sm:text-3xl">
              Explore Our Flagship Builds
            </h2>
          </div>

          <div className="flex items-center gap-2.5">
            <span className="optical-glass-pill rounded-full px-3.5 py-1.5 font-mono text-xs text-zinc-200">
              <span className="relative z-10">
                {String(index + 1).padStart(2, "0")} / {String(total).padStart(2, "0")}
              </span>
            </span>

            <button
              type="button"
              onClick={() => setPaused((p) => !p)}
              aria-label={paused ? "Resume slideshow" : "Pause slideshow"}
              data-cursor-zone="button"
              className="btn-glass-tab flex h-9 w-9 items-center justify-center rounded-full text-zinc-200 hover:text-white"
            >
              {paused ? (
                <Play className="relative z-10 h-3.5 w-3.5" />
              ) : (
                <Pause className="relative z-10 h-3.5 w-3.5" />
              )}
            </button>

            <button
              type="button"
              onClick={goPrev}
              aria-label="Previous slide"
              data-cursor-zone="button"
              className="btn-glass-tab flex h-9 w-9 items-center justify-center rounded-full text-zinc-200 hover:text-white"
            >
              <ChevronLeft className="relative z-10 h-4 w-4" />
            </button>

            <button
              type="button"
              onClick={goNext}
              aria-label="Next slide"
              data-cursor-zone="button"
              className="btn-glass-tab flex h-9 w-9 items-center justify-center rounded-full text-zinc-200 hover:text-white"
            >
              <ChevronRight className="relative z-10 h-4 w-4" />
            </button>
          </div>
        </Reveal>

        {/* Main Showcase Stage — Optical Aperture Wipe + Lens Focus Dissolve */}
        <div
          onMouseEnter={() => setHovered(true)}
          onMouseLeave={() => setHovered(false)}
          className="mt-7"
        >
          <Reveal variant="scale" delayMs={80}>
            <div
              data-aura="item"
              className="liquid-glass aura-host rounded-3xl p-4 sm:p-6"
            >
            <AuraFrameOverlay corners />
            <div className="relative z-10 grid grid-cols-1 items-center gap-6 lg:grid-cols-12 lg:gap-8">
              {/* Left: Optical Curtain Wipe Preview */}
              <div className="lg:col-span-7">
                <div
                  key={`media-${active.slug}`}
                  className={`relative overflow-hidden rounded-2xl ${
                    direction === "next" ? "showcase-media-next" : "showcase-media-prev"
                  }`}
                >
                  <TemplatePreviewArt template={active} large />
                  <span className="optical-glass-pill absolute right-3.5 top-3.5 z-20 rounded-full px-3 py-1 text-[11px] font-semibold text-white">
                    <span className="relative z-10">{active.badge}</span>
                  </span>
                </div>
              </div>

              {/* Right: Optical Focus-Blur Staggered Content */}
              <div
                key={`copy-${active.slug}`}
                className="showcase-copy-in flex flex-col justify-between lg:col-span-5"
              >
                <div>
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="rounded-full border border-white/15 bg-white/[0.06] px-3 py-1 text-xs font-medium text-sky-200 backdrop-blur-md">
                      {active.category}
                    </span>
                    <span className="inline-flex items-center gap-1 rounded-full border border-emerald-400/25 bg-emerald-400/10 px-2.5 py-1 font-mono text-[11px] text-emerald-300">
                      <Zap className="h-3 w-3" />
                      {active.lighthouseScore}/100 Speed
                    </span>
                  </div>

                  <h3 className="mt-4 text-2xl font-bold tracking-tight text-white sm:text-3xl">
                    {active.name}
                  </h3>

                  <p className="mt-2.5 text-sm leading-relaxed text-zinc-300/85">
                    {active.description}
                  </p>

                  <div className="mt-5 flex flex-wrap gap-1.5">
                    {active.techStack.map((tech) => (
                      <span
                        key={tech}
                        className="tx-chip rounded-lg border border-white/10 bg-black/35 px-2.5 py-1 font-mono text-[11px] text-zinc-200"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  <div className="mt-6 flex items-baseline gap-2 border-t border-white/10 pt-4">
                    <span className="tx-price inline-block font-mono text-2xl font-bold text-white">
                      ${active.price}
                    </span>
                    <span className="text-xs text-zinc-400">
                      USD · Ready-Made License · {active.support}
                    </span>
                  </div>
                </div>

                <div className="mt-6 flex flex-col gap-3 sm:flex-row">
                  <GlassActionLink
                    href={`/preview/${active.slug}`}
                    className="btn-glass-hero-primary btn-sheen group inline-flex flex-1 items-center justify-center gap-2 rounded-full px-5 py-3 text-sm font-semibold text-black"
                  >
                    <span className="relative z-10">Live Preview</span>
                    <ArrowUpRight className="relative z-10 h-4 w-4 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                  </GlassActionLink>

                  <GlassActionLink
                    href={`/templates/${active.slug}`}
                    className="btn-glass-hero-secondary group inline-flex flex-1 items-center justify-center gap-2 rounded-full px-5 py-3 text-sm font-semibold text-white"
                  >
                    <Sparkles className="relative z-10 h-4 w-4 text-sky-300 transition-transform duration-300 group-hover:rotate-12" />
                    <span className="relative z-10">Inspect Specs</span>
                  </GlassActionLink>
                </div>
              </div>
            </div>
            </div>
          </Reveal>

          {/* Interactive Slide Selector Dock (4 Glass Pill Tabs + Live Progress Line) */}
          <Reveal variant="up" delayMs={150} className="mt-5 grid grid-cols-2 gap-2.5 sm:grid-cols-4">
            {spotlightSlides.map((slide, idx) => {
              const isCurrent = idx === index;
              return (
                <button
                  key={slide.slug}
                  type="button"
                  onClick={() => goTo(idx)}
                  data-active={isCurrent ? "true" : "false"}
                  data-cursor-zone="button"
                  className="btn-glass-tab group relative flex flex-col items-start overflow-hidden rounded-xl px-3.5 py-2.5 text-left"
                >
                  <div className="relative z-10 flex w-full items-center justify-between">
                    <span className="font-mono text-[10px] text-sky-300">
                      {String(idx + 1).padStart(2, "0")}
                    </span>
                    <span className="font-mono text-[10px] text-zinc-400">
                      ${slide.price}
                    </span>
                  </div>
                  <span className="relative z-10 mt-1 line-clamp-1 text-xs font-semibold text-white">
                    {slide.name}
                  </span>

                  {/* Animated optical progress bar on active slide */}
                  {isCurrent && !paused && !hovered && (
                    <span
                      key={`prog-${index}`}
                      className="showcase-progress-fill pointer-events-none absolute bottom-0 left-0 right-0 h-[2px] bg-gradient-to-r from-sky-400 via-white to-purple-400"
                    />
                  )}
                </button>
              );
            })}
          </Reveal>
        </div>
      </div>
    </section>
  );
}
