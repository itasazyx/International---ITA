"use client";

import { useEffect, useState, useMemo } from "react";
import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  Check,
  ChevronDown,
  Mail,
  MessageSquare,
  Send,
  ShieldCheck,
  SlidersHorizontal,
  Sparkles,
  Zap,
} from "lucide-react";
import { siteConfig } from "@/data/site";
import {
  templates,
  templateCategories,
  type TemplateCategory,
} from "@/data/templates";
import { customPackages } from "@/data/packages";
import { TemplatePreviewArt } from "./TemplatePreviewArt";
import { AuraFrameOverlay, Reveal, SpotlightCard } from "./MotionPrimitives";
import { ShowcaseSlider } from "./ShowcaseSlider";
import { SiteFooter } from "./SiteFooter";
import {
  GlassActionButton,
  GlassActionLink,
  GlassFlipCard,
  GlassSelect,
  trackButtonSpot,
} from "./GlassControls";

type SortTab = "featured" | "popular" | "recent";
type PriceFilter = "all" | "under-50" | "50-150";

const sortTabOrder: SortTab[] = ["featured", "popular", "recent"];

const SIGNATURE_ALL_SLUGS = [
  "matcha-craft-atelier",
  "maison-levain-bakery",
  "ember-bun-burger",
  "nibbo-protein-shop",
];

export function HomeClient() {
  // Ready-Made filters
  const [sortTab, setSortTab] = useState<SortTab>("featured");
  const [category, setCategory] = useState<"All" | TemplateCategory>("All");
  const [priceFilter, setPriceFilter] = useState<PriceFilter>("all");
  const [showAllTemplates, setShowAllTemplates] = useState(false);

  // FAQ state
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const [copiedDiscord, setCopiedDiscord] = useState(false);

  // Inquiry form state (2-sided 180° 3D Flip Card)
  const [track, setTrack] = useState<"custom" | "ready-made">("custom");
  const [customPackageItem, setCustomPackageItem] = useState<string>("Full Business / Agency Site");
  const [readyTemplateItem, setReadyTemplateItem] = useState<string>(templates[0].name);
  const [budget, setBudget] = useState<string>("$1,000–$2,500");
  const [licenseOption, setLicenseOption] = useState<string>("Standard Source License");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [brief, setBrief] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [submitState, setSubmitState] = useState<"idle" | "success" | "error">("idle");
  const [inquiryCode, setInquiryCode] = useState("");
  const [errorMsg, setErrorMsg] = useState("");
  const [prefilledNote, setPrefilledNote] = useState<string | null>(null);

  // Auto-fill & 3D-flip Contact card when linked from any Template Detail or Live Preview CTA
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const qTrack = params.get("track");
    const qTemplate = params.get("template");
    const qPackage = params.get("package");
    if (!qTrack && !qTemplate && !qPackage) return;

    const matchedTemplate = qTemplate
      ? templates.find(
          (t) =>
            t.slug.toLowerCase() === qTemplate.toLowerCase() ||
            t.name.toLowerCase() === qTemplate.toLowerCase()
        )
      : undefined;

    if (qTrack === "ready-made") {
      setTrack("ready-made");
      if (matchedTemplate) {
        setReadyTemplateItem(matchedTemplate.name);
        setPrefilledNote(`Ready-Made · ${matchedTemplate.name} ($${matchedTemplate.price})`);
      }
    } else if (qTrack === "custom") {
      setTrack("custom");
      if (qPackage) {
        const matchedPkg = customPackages.find(
          (p) => p.id === qPackage || p.name.toLowerCase() === qPackage.toLowerCase()
        );
        if (matchedPkg) {
          setCustomPackageItem(matchedPkg.name);
          setPrefilledNote(`Custom Build · ${matchedPkg.name}`);
        }
      } else if (matchedTemplate) {
        setCustomPackageItem("Interactive Product Showcase");
        setBrief(
          `Hi ITA, I'd like a custom website inspired by "${matchedTemplate.name}" tailored for my brand. Here are my goals and timeline:`
        );
        setPrefilledNote(`Custom Build inspired by ${matchedTemplate.name}`);
      }
    }

    if (window.location.hash === "#contact") {
      window.setTimeout(() => {
        document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" });
      }, 220);
    }
  }, []);

  function handleSortChange(nextTab: SortTab) {
    setSortTab(nextTab);
  }

  function handleCategoryChange(nextCat: "All" | TemplateCategory) {
    setCategory(nextCat);
    if (nextCat === "All") {
      setShowAllTemplates(false);
    }
  }

  const filteredTemplates = useMemo(() => {
    const matched = templates.filter((t) => {
      const matchCategory = category === "All" || t.category === category;
      const matchPrice =
        priceFilter === "all" ||
        (priceFilter === "under-50" && t.price < 50) ||
        (priceFilter === "50-150" && t.price >= 50 && t.price <= 150);
      return matchCategory && matchPrice;
    });

    const isDefaultAll = category === "All" && priceFilter === "all";

    return [...matched].sort((a, b) => {
      // Pin the 4 signature builds first in the "All" view
      if (isDefaultAll) {
        const aSig = SIGNATURE_ALL_SLUGS.indexOf(a.slug);
        const bSig = SIGNATURE_ALL_SLUGS.indexOf(b.slug);
        if (aSig !== -1 && bSig !== -1) return aSig - bSig;
        if (aSig !== -1) return -1;
        if (bSig !== -1) return 1;
      }

      const aMatch = a.sortTags.includes(sortTab) ? 1 : 0;
      const bMatch = b.sortTags.includes(sortTab) ? 1 : 0;
      if (bMatch !== aMatch) return bMatch - aMatch;
      if (sortTab === "popular") return b.price - a.price;
      if (sortTab === "recent") return templates.indexOf(b) - templates.indexOf(a);
      return templates.indexOf(a) - templates.indexOf(b);
    });
  }, [sortTab, category, priceFilter]);

  const isGatedAll = category === "All" && priceFilter === "all";
  const visibleTemplates =
    isGatedAll && !showAllTemplates
      ? filteredTemplates.slice(0, SIGNATURE_ALL_SLUGS.length)
      : filteredTemplates;
  const hiddenCount = Math.max(0, filteredTemplates.length - visibleTemplates.length);

  function handleSelectPackage(pkgName: string) {
    setTrack("custom");
    setCustomPackageItem(pkgName);
    setSubmitState("idle");
    document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" });
  }

  async function handleSubmit(e: React.FormEvent, activeTrack: "custom" | "ready-made") {
    e.preventDefault();
    setSubmitting(true);
    setSubmitState("idle");
    setErrorMsg("");

    const selectedItem =
      activeTrack === "custom" ? customPackageItem : readyTemplateItem;
    const budgetOrLicense =
      activeTrack === "custom" ? budget : licenseOption;

    try {
      const res = await fetch("/api/inquiry", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          track: activeTrack,
          selectedItem,
          budget: budgetOrLicense,
          name,
          email,
          brief,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || "Something went wrong.");
      }
      setSubmitState("success");
      setInquiryCode(data.code || "");
      setName("");
      setEmail("");
      setBrief("");
    } catch (err) {
      setSubmitState("error");
      setErrorMsg(err instanceof Error ? err.message : "Failed to send inquiry.");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <main>
      {/* HERO */}
      <section
        data-text-fx="hero-prism"
        className="relative overflow-hidden border-b border-white/8 pt-16 pb-20 sm:pt-24 sm:pb-28"
      >
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-3xl text-center">
            <Reveal variant="fade">
              <div className="optical-glass-pill mb-7 inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-xs font-medium text-zinc-200">
                <span className="relative flex h-2 w-2">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
                </span>
                <span className="relative z-10">{siteConfig.availability}</span>
              </div>
            </Reveal>

            <Reveal variant="up" delayMs={70}>
              <h1 className="bg-gradient-to-b from-white via-white to-zinc-400 bg-clip-text text-4xl font-bold tracking-tight text-transparent sm:text-5xl lg:text-6xl">
                Fast, High-Converting Websites &amp; Interactive Templates.
              </h1>

              <p className="mx-auto mt-6 max-w-2xl text-base leading-relaxed text-zinc-300/85 sm:text-lg">
                Launch today with our zero-lag <strong className="text-white">Ready-Made</strong>{" "}
                templates—or commission a <strong className="text-white">Custom Build</strong>{" "}
                engineered from scratch for your brand, backed by dedicated post-launch support.
              </p>
            </Reveal>

            <Reveal variant="up" delayMs={150}>
              <div className="mt-9 flex flex-col items-center justify-center gap-4 sm:flex-row">
                <GlassActionLink
                  href="#ready-made"
                  className="btn-glass-hero-primary btn-sheen group inline-flex w-full items-center justify-center gap-2 rounded-full px-7 py-3.5 text-sm font-semibold text-black sm:w-auto"
                >
                  <span className="relative z-10">Browse Ready-Made</span>
                  <ArrowRight className="relative z-10 h-4 w-4 transition-transform duration-300 group-hover:translate-x-1.5" />
                </GlassActionLink>
                <GlassActionLink
                  href="#custom-build"
                  className="btn-glass-hero-secondary group inline-flex w-full items-center justify-center gap-2 rounded-full px-7 py-3.5 text-sm font-semibold text-white sm:w-auto"
                >
                  <Sparkles className="relative z-10 h-4 w-4 text-sky-300 transition-transform duration-300 group-hover:rotate-12 group-hover:scale-110" />
                  <span className="relative z-10">Order Custom Build</span>
                </GlassActionLink>
              </div>
            </Reveal>

            {/* Optical Refraction Trust Dock */}
            <Reveal variant="scale" delayMs={230}>
              <div className="optical-glass-pill mx-auto mt-12 inline-flex flex-wrap items-center justify-center gap-x-6 gap-y-2.5 rounded-2xl px-5 py-3 text-xs text-zinc-200 sm:rounded-full">
                {siteConfig.trustPoints.map((point) => (
                  <span
                    key={point}
                    className="tx-trust-item relative z-10 inline-flex items-center gap-1.5"
                  >
                    <Zap className="h-3.5 w-3.5 text-sky-400" />
                    {point}
                  </span>
                ))}
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* FEATURED INTERACTIVE SHOWCASE SLIDER (4 Signature Flagship Slides) */}
      <ShowcaseSlider />

      {/* SECTION 1: READY-MADE GALLERY (motionsites.ai-inspired + Liquid Glass) */}
      <section
        id="ready-made"
        data-text-fx="gallery-crystal"
        className="border-b border-white/8 py-20"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal variant="up" className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div>
              <p className="font-mono text-xs uppercase tracking-widest text-sky-400">
                01 / Ready-Made
              </p>
              <h2 className="mt-2 text-2xl font-bold tracking-tight text-white sm:text-3xl">
                Ready-Made Templates &amp; Interactive Kits
              </h2>
              <p className="tx-sub mt-2 max-w-xl text-sm text-zinc-400">
                Production-ready Next.js, Tailwind &amp; interactive film templates. Lightweight,
                60fps, and ready to deploy in minutes.
              </p>
            </div>
            <div className="font-mono text-xs text-zinc-400">
              Showing {visibleTemplates.length} of {filteredTemplates.length} templates
            </div>
          </Reveal>

          {/* Liquid Glass Filter Bar */}
          <Reveal variant="up" delayMs={80} className="mt-8 flex flex-wrap items-center justify-between gap-3">
            {/* Sort pills — Liquid Bubble Pop */}
            <div className="liquid-glass inline-flex items-center gap-1 rounded-full p-1">
              {sortTabOrder.map((tab) => (
                <button
                  key={tab}
                  onClick={() => handleSortChange(tab)}
                  data-active={sortTab === tab ? "true" : "false"}
                  data-cursor-zone="button"
                  className="btn-glass-sort relative z-10 rounded-full px-4 py-1.5 text-xs font-semibold capitalize text-zinc-300 hover:text-white"
                >
                  {tab}
                </button>
              ))}
            </div>

            {/* Category pills — Spring Lens Zoom + Horizon Beam */}
            <div className="flex flex-wrap items-center gap-2">
              {templateCategories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => handleCategoryChange(cat)}
                  data-active={category === cat ? "true" : "false"}
                  data-cursor-zone="button"
                  className="btn-glass-tab rounded-full px-3.5 py-1.5 text-xs font-medium text-zinc-200 hover:text-white"
                >
                  <span className="relative z-10">{cat}</span>
                </button>
              ))}
            </div>

            {/* Liquid Glass Price Dropdown */}
            <GlassSelect
              ariaLabel="Filter by price"
              variant="pill"
              accent="sky"
              minMenuWidth={256}
              icon={<SlidersHorizontal className="h-3.5 w-3.5" />}
              value={priceFilter}
              onChange={(val) => setPriceFilter(val as PriceFilter)}
              options={[
                {
                  value: "all",
                  label: "All Prices",
                  hint: "Full Ready-Made catalog",
                  badge: String(templates.length),
                },
                {
                  value: "under-50",
                  label: "Under $50",
                  hint: "Fast launch & waitlist kits",
                  badge: String(templates.filter((t) => t.price < 50).length),
                },
                {
                  value: "50-150",
                  label: "$50 – $150",
                  hint: "3D, interactive & flagship films",
                  badge: String(
                    templates.filter((t) => t.price >= 50 && t.price <= 150).length
                  ),
                },
              ]}
            />
          </Reveal>

          {/* Responsive Liquid Glass gallery grid — Scroll Reveal + Staggered Cascade */}
          {visibleTemplates.length === 0 ? (
            <div className="liquid-glass gallery-card-pop mt-10 rounded-2xl p-12 text-center">
              <p className="relative z-10 text-sm text-zinc-300">
                No templates match that filter combination.
              </p>
              <GlassActionButton
                onClick={() => {
                  setSortTab("featured");
                  setCategory("All");
                  setPriceFilter("all");
                  setShowAllTemplates(false);
                }}
                className="btn-glass-hero-primary btn-sheen relative z-10 mt-4 rounded-full px-5 py-2 text-xs font-semibold text-black"
              >
                <span className="relative z-10">Reset Filters</span>
              </GlassActionButton>
            </div>
          ) : (
            <>
              <div
                key={`${sortTab}-${category}-${priceFilter}-${showAllTemplates ? "all" : "top4"}`}
                className={`mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 ${
                  isGatedAll && !showAllTemplates ? "lg:grid-cols-2" : "lg:grid-cols-3"
                }`}
              >
                {visibleTemplates.map((template, idx) => (
                  <Reveal
                    key={template.slug}
                    variant="scale"
                    delayMs={(idx % (isGatedAll && !showAllTemplates ? 2 : 3)) * 85}
                    className="h-full"
                  >
                    <SpotlightCard auraVariant="item" className="h-full rounded-2xl">
                      <Link
                        href={`/templates/${template.slug}`}
                        data-cursor-zone="card"
                        className="group relative z-10 flex h-full flex-col p-3"
                      >
                        <div className="relative overflow-hidden rounded-xl transition-transform duration-300 group-hover:scale-[1.015]">
                          <TemplatePreviewArt
                            template={template}
                            large={isGatedAll && !showAllTemplates}
                          />
                          <span className="optical-glass-pill absolute right-2.5 top-2.5 z-20 rounded-full px-2.5 py-0.5 text-[10px] font-semibold text-white">
                            <span className="relative z-10">{template.badge}</span>
                          </span>
                        </div>

                        <div className="mt-3.5 flex items-start justify-between gap-2 px-1">
                          <div>
                            <h3 className="text-sm font-semibold text-white transition-colors group-hover:text-sky-300">
                              {template.name}
                            </h3>
                            <p className="tx-cat mt-0.5 text-xs text-zinc-400">{template.category}</p>
                          </div>
                          <span className="tx-card-price rounded-lg border border-white/15 bg-white/[0.07] px-2.5 py-1 font-mono text-xs font-semibold text-white backdrop-blur-md">
                            ${template.price}
                          </span>
                        </div>

                        <p className="tx-tagline mt-2 line-clamp-2 px-1 text-xs leading-relaxed text-zinc-400">
                          {template.tagline}
                        </p>

                        {/* Card Liquid Glass Action Pill */}
                        <div className="mt-auto px-1 pt-4">
                          <span
                            data-magnetic="true"
                            onMouseMove={trackButtonSpot}
                            className="btn-glass-card btn-sheen inline-flex w-full items-center justify-between rounded-xl px-3.5 py-2 text-xs font-semibold text-zinc-100"
                          >
                            <span className="relative z-10">Inspect Template</span>
                            <ArrowUpRight className="relative z-10 h-3.5 w-3.5 text-sky-300 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                          </span>
                        </div>
                      </Link>
                    </SpotlightCard>
                  </Reveal>
                ))}
              </div>

              {/* Show More / Show Less Glass Button for "All" tab */}
              {isGatedAll && filteredTemplates.length > SIGNATURE_ALL_SLUGS.length && (
                <Reveal variant="up" delayMs={100} className="mt-10 flex justify-center">
                  <GlassActionButton
                    onClick={() => setShowAllTemplates((prev) => !prev)}
                    className="btn-glass-hero-secondary group inline-flex items-center gap-2.5 rounded-full px-7 py-3.5 text-sm font-semibold text-white"
                  >
                    <Sparkles className="relative z-10 h-4 w-4 text-sky-300 transition-transform duration-300 group-hover:rotate-12" />
                    <span className="relative z-10">
                      {showAllTemplates
                        ? "Show Less (Top 4 Featured)"
                        : `Show More Templates (+${hiddenCount} More)`}
                    </span>
                    <ChevronDown
                      className={`relative z-10 h-4 w-4 text-sky-300 transition-transform duration-300 ${
                        showAllTemplates ? "rotate-180" : "group-hover:translate-y-0.5"
                      }`}
                    />
                  </GlassActionButton>
                </Reveal>
              )}
            </>
          )}
        </div>
      </section>

      {/* SECTION 2: CUSTOM BUILD SERVICES */}
      <section
        id="custom-build"
        data-text-fx="package-magnetic"
        className="border-b border-white/8 py-20"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal variant="up" className="max-w-2xl">
            <p className="font-mono text-xs uppercase tracking-widest text-sky-400">
              02 / Custom Build
            </p>
            <h2 className="mt-2 text-2xl font-bold tracking-tight text-white sm:text-3xl">
              Need a Website Built Exclusively for Your Brand?
            </h2>
            <p className="tx-sub mt-2 text-sm text-zinc-400">
              Clear USD pricing, fast turnaround, and real post-launch support included in every
              package.
            </p>
          </Reveal>

          <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-3">
            {customPackages.map((pkg, idx) => (
              <Reveal key={pkg.id} variant="scale" delayMs={idx * 90} className="h-full">
                <SpotlightCard
                  auraVariant="package"
                  className={`flex h-full flex-col justify-between rounded-2xl p-6 ${
                    pkg.featured
                      ? "bg-gradient-to-b from-sky-400/[0.12] via-indigo-500/[0.07] to-purple-500/[0.08] shadow-[0_0_50px_-20px_rgba(56,189,248,0.45)]"
                      : ""
                  }`}
                >
                  <div data-cursor-zone="package" className="relative z-10">
                    <div className="flex items-center justify-between gap-2">
                      <h3 className="text-lg font-semibold text-white">{pkg.name}</h3>
                      {pkg.badge && (
                        <span className="rounded-full border border-sky-300/30 bg-sky-400/15 px-2.5 py-0.5 text-[11px] font-semibold text-sky-200 backdrop-blur-md">
                          {pkg.badge}
                        </span>
                      )}
                    </div>

                    <div className="mt-4 flex items-baseline gap-2">
                      <span className="tx-price inline-block font-mono text-2xl font-bold text-white">
                        {pkg.priceFrom}
                      </span>
                      <span className="tx-turnaround inline-block text-xs text-zinc-400">
                        · {pkg.turnaround}
                      </span>
                    </div>

                    <p className="tx-desc mt-3 text-sm leading-relaxed text-zinc-300/85">
                      {pkg.description}
                    </p>

                    <ul className="mt-6 space-y-1.5">
                      {pkg.deliverables.map((item) => (
                        <li key={item} className="flex items-start gap-2.5 text-sm text-zinc-200">
                          <Check className="mt-0.5 h-4 w-4 shrink-0 text-sky-400" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="relative z-10 mt-6 border-t border-white/10 pt-5">
                    <div className="tx-support mb-4 flex items-start gap-2 rounded-xl border border-white/10 bg-white/[0.04] p-3 text-xs text-zinc-200 backdrop-blur-md">
                      <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400" />
                      <span>{pkg.supportIncluded}</span>
                    </div>

                    <GlassActionButton
                      onClick={() => handleSelectPackage(pkg.name)}
                      className={`group inline-flex w-full items-center justify-center gap-2 rounded-full py-2.5 text-sm font-semibold ${
                        pkg.featured
                          ? "btn-glass-package-featured btn-sheen text-black"
                          : "btn-glass-package text-white"
                      }`}
                    >
                      <span className="relative z-10">Request This Package</span>
                      <ArrowRight className="relative z-10 h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
                    </GlassActionButton>
                  </div>
                </SpotlightCard>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 3: PROCESS & SUPPORT GUARANTEE */}
      <section
        id="process"
        data-text-fx="process-telemetry"
        className="border-b border-white/8 py-20"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal variant="up" className="max-w-2xl">
            <p className="font-mono text-xs uppercase tracking-widest text-sky-400">
              03 / Process &amp; Support
            </p>
            <h2 className="mt-2 text-2xl font-bold tracking-tight text-white sm:text-3xl">
              Simple Process. Zero Guesswork.
            </h2>
          </Reveal>

          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
            {[
              {
                step: "01",
                title: "Brief & Fixed Quote (24h)",
                desc: "Share your goals, references, or chosen template. Within 12–24 hours we send a clear scope, fixed USD price, and delivery date.",
              },
              {
                step: "02",
                title: "Fast Build with Live Staging",
                desc: "We design and engineer your site in Next.js + Tailwind. You review a live staging URL as we build—no surprises.",
              },
              {
                step: "03",
                title: "Launch & Post-Launch Support",
                desc: "We deploy to Vercel, connect your custom domain, verify 60fps mobile speed, and stay on hand for fixes and updates.",
              },
            ].map((item, idx) => (
              <Reveal key={item.step} delayMs={idx * 70}>
                <SpotlightCard className="h-full rounded-2xl p-6">
                  <div className="relative z-10">
                    <span className="tx-step-badge inline-block rounded-full border border-sky-400/30 bg-sky-400/10 px-2.5 py-0.5 font-mono text-[11px] font-semibold text-sky-300">
                      STEP {item.step}
                    </span>
                    <h3 className="mt-4 text-base font-semibold text-white">{item.title}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-zinc-300/80">{item.desc}</p>
                  </div>
                </SpotlightCard>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 4: FAQ */}
      <section id="faq" data-text-fx="faq-ripple" className="border-b border-white/8 py-20">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
          <Reveal variant="up">
            <p className="font-mono text-xs uppercase tracking-widest text-sky-400">
              04 / FAQ
            </p>
            <h2 className="mt-2 text-2xl font-bold tracking-tight text-white sm:text-3xl">
              Common Questions
            </h2>
          </Reveal>

          <Reveal variant="scale" delayMs={80}>
            <div
              data-aura="section"
              className="liquid-glass aura-host mt-8 divide-y divide-white/10 rounded-2xl"
            >
              <AuraFrameOverlay />
              {siteConfig.faqs.map((item, idx) => {
                const isOpen = openFaq === idx;
                return (
                  <div key={item.q} className="relative z-10 p-5">
                    <button
                      onClick={() => setOpenFaq(isOpen ? null : idx)}
                      data-cursor-zone="button"
                      data-magnetic-orb-host="true"
                      className="group flex w-full items-center justify-between gap-4 text-left"
                    >
                      <span className="tx-faq-q text-sm font-semibold text-white transition-colors group-hover:text-sky-200 sm:text-base">
                        {item.q}
                      </span>
                      <span className="btn-glass-faq-orb flex h-7 w-7 shrink-0 items-center justify-center rounded-full">
                        <ChevronDown
                          className={`h-4 w-4 text-zinc-300 transition-transform duration-300 ${
                            isOpen ? "rotate-180 text-sky-300" : "group-hover:text-white"
                          }`}
                        />
                      </span>
                    </button>
                    {isOpen && (
                      <p className="tx-faq-a mt-3 text-sm leading-relaxed text-zinc-300/85">
                        {item.a}
                      </p>
                    )}
                  </div>
                );
              })}
            </div>
          </Reveal>
        </div>
      </section>

      {/* SECTION 5: INQUIRY FORM & DIRECT CONTACT */}
      <section id="contact" data-text-fx="contact-aurora" className="py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
            <Reveal variant="left" className="lg:col-span-5">
              <p className="font-mono text-xs uppercase tracking-widest text-sky-400">
                05 / Start a Project
              </p>
              <h2 className="mt-2 text-2xl font-bold tracking-tight text-white sm:text-3xl">
                Ready to Build or Buy a Template?
              </h2>
              <p className="tx-sub mt-3 text-sm leading-relaxed text-zinc-300/85">
                Tell us what you need in 60 seconds. {siteConfig.responseTime} with a clear plan
                and transparent USD quote.
              </p>

              <div className="mt-8 space-y-3">
                <a
                  href={`mailto:${siteConfig.contact.email}`}
                  data-cursor-zone="button"
                  className="liquid-glass btn-glass-card flex items-center justify-between gap-3 rounded-xl p-4 text-sm text-zinc-200 transition hover:text-white"
                >
                  <span className="tx-contact-line relative z-10 flex items-center gap-3">
                    <Mail className="h-4 w-4 text-sky-400" />
                    <span>{siteConfig.contact.email}</span>
                  </span>
                  <span className="relative z-10 font-mono text-[10px] text-zinc-400">
                    MAIL
                  </span>
                </a>
                <button
                  type="button"
                  onClick={() => {
                    navigator.clipboard?.writeText(siteConfig.contact.discord);
                    setCopiedDiscord(true);
                    window.setTimeout(() => setCopiedDiscord(false), 1800);
                  }}
                  data-cursor-zone="button"
                  className="liquid-glass btn-glass-card flex w-full items-center justify-between gap-3 rounded-xl p-4 text-left text-sm text-zinc-200 transition hover:text-white"
                >
                  <span className="tx-contact-line relative z-10 flex items-center gap-3">
                    <MessageSquare className="h-4 w-4 text-sky-400" />
                    <span>Discord: {siteConfig.contact.discord}</span>
                  </span>
                  <span className="relative z-10 font-mono text-[10px] text-sky-300">
                    {copiedDiscord ? "COPIED!" : "COPY"}
                  </span>
                </button>
                <div className="liquid-glass flex items-center gap-3 rounded-xl p-4 text-sm text-zinc-200">
                  <Sparkles className="relative z-10 h-4 w-4 text-emerald-400" />
                  <span className="tx-contact-line relative z-10">{siteConfig.responseTime}</span>
                </div>
              </div>
            </Reveal>

            <Reveal variant="right" delayMs={100} className="lg:col-span-7">
              <GlassFlipCard
                flipped={track === "ready-made"}
                front={
                  <form
                    onSubmit={(e) => handleSubmit(e, "custom")}
                    data-aura="section"
                    className="liquid-glass aura-host rounded-2xl p-6 sm:p-8"
                  >
                    <AuraFrameOverlay />
                    <div className="relative z-10">
                      {/* 2-Tab 3D Flip Switch Header (Front: Custom Build) */}
                      <div className="mb-6 grid grid-cols-2 gap-2 rounded-xl border border-white/12 bg-black/35 p-1.5 backdrop-blur-md">
                        <button
                          type="button"
                          onClick={() => {
                            setTrack("custom");
                            setSubmitState("idle");
                          }}
                          data-active="true"
                          data-cursor-zone="button"
                          className="btn-glass-track rounded-lg py-2 text-xs font-semibold text-zinc-300 hover:text-white sm:text-sm"
                        >
                          Custom Build
                        </button>
                        <button
                          type="button"
                          onClick={() => {
                            setTrack("ready-made");
                            setSubmitState("idle");
                          }}
                          data-active="false"
                          data-cursor-zone="button"
                          className="btn-glass-track rounded-lg py-2 text-xs font-semibold text-zinc-300 hover:text-white sm:text-sm"
                        >
                          Ready-Made Purchase
                        </button>
                      </div>

                      <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
                        <span className="font-mono text-[11px] uppercase tracking-widest text-sky-300">
                          {prefilledNote && track === "custom"
                            ? prefilledNote
                            : "Bespoke Agency Build"}
                        </span>
                        <span className="rounded-full border border-sky-400/30 bg-sky-400/10 px-2.5 py-0.5 font-mono text-[10px] text-sky-200">
                          3–14 Day Delivery
                        </span>
                      </div>

                      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                        <div>
                          <label className="mb-1.5 block text-xs font-medium text-zinc-300">
                            Your Name
                          </label>
                          <input
                            required
                            value={name}
                            onChange={(e) => setName(e.target.value)}
                            placeholder="Alex Chen"
                            className="w-full rounded-xl border border-white/12 bg-black/35 px-3.5 py-2.5 text-sm text-white backdrop-blur-md outline-none transition focus:border-sky-400/70"
                          />
                        </div>
                        <div>
                          <label className="mb-1.5 block text-xs font-medium text-zinc-300">
                            Email Address
                          </label>
                          <input
                            required
                            type="email"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            placeholder="alex@company.com"
                            className="w-full rounded-xl border border-white/12 bg-black/35 px-3.5 py-2.5 text-sm text-white backdrop-blur-md outline-none transition focus:border-sky-400/70"
                          />
                        </div>
                      </div>

                      <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
                        <div>
                          <label className="mb-1.5 block text-xs font-medium text-zinc-300">
                            Select Package
                          </label>
                          <GlassSelect
                            ariaLabel="Select Package"
                            variant="field"
                            accent="sky"
                            value={customPackageItem}
                            onChange={setCustomPackageItem}
                            options={customPackages.map((p) => ({
                              value: p.name,
                              label: p.name,
                              badge: p.priceFrom,
                              hint: p.turnaround,
                            }))}
                          />
                        </div>

                        <div>
                          <label className="mb-1.5 block text-xs font-medium text-zinc-300">
                            Estimated Budget (USD)
                          </label>
                          <GlassSelect
                            ariaLabel="Estimated Budget (USD)"
                            variant="field"
                            accent="sky"
                            value={budget}
                            onChange={setBudget}
                            options={[
                              {
                                value: "$500–$1,000",
                                label: "$500 – $1,000",
                                badge: "Starter",
                                hint: "Landing page & fast turnaround",
                              },
                              {
                                value: "$1,000–$2,500",
                                label: "$1,000 – $2,500",
                                badge: "Popular",
                                hint: "Multi-page brand or interactive build",
                              },
                              {
                                value: "$2,500+",
                                label: "$2,500+",
                                badge: "Flagship",
                                hint: "Custom 3D, WebGL & full agency suite",
                              },
                            ]}
                          />
                        </div>
                      </div>

                      <div className="mt-4">
                        <label className="mb-1.5 block text-xs font-medium text-zinc-300">
                          Project Details / Goals
                        </label>
                        <textarea
                          required
                          rows={4}
                          value={brief}
                          onChange={(e) => setBrief(e.target.value)}
                          placeholder="Tell us about your brand, pages needed, references, and target launch date..."
                          className="w-full rounded-xl border border-white/12 bg-black/35 px-3.5 py-2.5 text-sm text-white backdrop-blur-md outline-none transition focus:border-sky-400/70"
                        />
                      </div>

                      {submitState === "success" && track === "custom" && (
                        <div className="mt-4 rounded-xl border border-emerald-400/35 bg-emerald-500/15 p-3.5 text-xs text-emerald-200 backdrop-blur-md">
                          Custom Build request {inquiryCode ? `(${inquiryCode}) ` : ""}received! We
                          will reply to your email within 12 hours.
                        </div>
                      )}

                      {submitState === "error" && track === "custom" && (
                        <div className="mt-4 rounded-xl border border-red-400/35 bg-red-500/15 p-3.5 text-xs text-red-200 backdrop-blur-md">
                          {errorMsg}
                        </div>
                      )}

                      <GlassActionButton
                        type="submit"
                        disabled={submitting}
                        className="btn-glass-submit btn-sheen group mt-5 inline-flex w-full items-center justify-center gap-2 rounded-full py-3.5 text-sm font-semibold text-black disabled:opacity-60"
                      >
                        <Send className="relative z-10 h-4 w-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-1 group-hover:-rotate-12" />
                        <span className="relative z-10">
                          {submitting ? "Sending..." : "Send Custom Inquiry"}
                        </span>
                      </GlassActionButton>
                    </div>
                  </form>
                }
                back={
                  <form
                    onSubmit={(e) => handleSubmit(e, "ready-made")}
                    data-aura="package"
                    className="liquid-glass aura-host rounded-2xl bg-gradient-to-br from-purple-500/[0.08] via-transparent to-emerald-500/[0.07] p-6 sm:p-8"
                  >
                    <AuraFrameOverlay />
                    <div className="relative z-10">
                      {/* 2-Tab 3D Flip Switch Header (Back: Ready-Made Purchase) */}
                      <div className="mb-6 grid grid-cols-2 gap-2 rounded-xl border border-white/12 bg-black/35 p-1.5 backdrop-blur-md">
                        <button
                          type="button"
                          onClick={() => {
                            setTrack("custom");
                            setSubmitState("idle");
                          }}
                          data-active="false"
                          data-cursor-zone="button"
                          className="btn-glass-track rounded-lg py-2 text-xs font-semibold text-zinc-300 hover:text-white sm:text-sm"
                        >
                          Custom Build
                        </button>
                        <button
                          type="button"
                          onClick={() => {
                            setTrack("ready-made");
                            setSubmitState("idle");
                          }}
                          data-active="true"
                          data-cursor-zone="button"
                          className="btn-glass-track rounded-lg py-2 text-xs font-semibold text-zinc-300 hover:text-white sm:text-sm"
                        >
                          Ready-Made Purchase
                        </button>
                      </div>

                      <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
                        <span className="font-mono text-[11px] uppercase tracking-widest text-purple-300">
                          {prefilledNote && track === "ready-made"
                            ? prefilledNote
                            : "Instant Template Delivery"}
                        </span>
                        <span className="rounded-full border border-emerald-400/30 bg-emerald-400/10 px-2.5 py-0.5 font-mono text-[10px] text-emerald-200">
                          Full Source Code
                        </span>
                      </div>

                      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                        <div>
                          <label className="mb-1.5 block text-xs font-medium text-zinc-300">
                            Your Name
                          </label>
                          <input
                            required
                            value={name}
                            onChange={(e) => setName(e.target.value)}
                            placeholder="Alex Chen"
                            className="w-full rounded-xl border border-white/12 bg-black/35 px-3.5 py-2.5 text-sm text-white backdrop-blur-md outline-none transition focus:border-purple-400/70"
                          />
                        </div>
                        <div>
                          <label className="mb-1.5 block text-xs font-medium text-zinc-300">
                            Delivery Email
                          </label>
                          <input
                            required
                            type="email"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            placeholder="alex@company.com"
                            className="w-full rounded-xl border border-white/12 bg-black/35 px-3.5 py-2.5 text-sm text-white backdrop-blur-md outline-none transition focus:border-purple-400/70"
                          />
                        </div>
                      </div>

                      <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
                        <div>
                          <label className="mb-1.5 block text-xs font-medium text-zinc-300">
                            Select Ready-Made Template
                          </label>
                          <GlassSelect
                            ariaLabel="Select Ready-Made Template"
                            variant="field"
                            accent="purple"
                            value={readyTemplateItem}
                            onChange={setReadyTemplateItem}
                            options={templates.map((t) => ({
                              value: t.name,
                              label: t.name,
                              badge: `$${t.price}`,
                              hint: t.category,
                            }))}
                          />
                        </div>

                        <div>
                          <label className="mb-1.5 block text-xs font-medium text-zinc-300">
                            License &amp; Setup
                          </label>
                          <GlassSelect
                            ariaLabel="License and Setup"
                            variant="field"
                            accent="purple"
                            value={licenseOption}
                            onChange={setLicenseOption}
                            options={[
                              {
                                value: "Standard Source License",
                                label: "Standard Source License",
                                badge: "Base",
                                hint: "Full source code + setup guide",
                              },
                              {
                                value: "License + Brand Setup (+$120)",
                                label: "License + Brand Setup",
                                badge: "+$120",
                                hint: "Custom copy, colors & Vercel deploy",
                              },
                            ]}
                          />
                        </div>
                      </div>

                      <div className="mt-4">
                        <label className="mb-1.5 block text-xs font-medium text-zinc-300">
                          Notes / Customization Requests
                        </label>
                        <textarea
                          required
                          rows={4}
                          value={brief}
                          onChange={(e) => setBrief(e.target.value)}
                          placeholder="Let us know your preferred payment method or any branding tweaks you want..."
                          className="w-full rounded-xl border border-white/12 bg-black/35 px-3.5 py-2.5 text-sm text-white backdrop-blur-md outline-none transition focus:border-purple-400/70"
                        />
                      </div>

                      {submitState === "success" && track === "ready-made" && (
                        <div className="mt-4 rounded-xl border border-emerald-400/35 bg-emerald-500/15 p-3.5 text-xs text-emerald-200 backdrop-blur-md">
                          Template purchase request {inquiryCode ? `(${inquiryCode}) ` : ""}
                          received! We will email your delivery details within 12 hours.
                        </div>
                      )}

                      {submitState === "error" && track === "ready-made" && (
                        <div className="mt-4 rounded-xl border border-red-400/35 bg-red-500/15 p-3.5 text-xs text-red-200 backdrop-blur-md">
                          {errorMsg}
                        </div>
                      )}

                      <GlassActionButton
                        type="submit"
                        disabled={submitting}
                        className="btn-glass-package-featured btn-sheen group mt-5 inline-flex w-full items-center justify-center gap-2 rounded-full py-3.5 text-sm font-semibold text-black disabled:opacity-60"
                      >
                        <Sparkles className="relative z-10 h-4 w-4 transition-transform duration-300 group-hover:rotate-12 group-hover:scale-110" />
                        <span className="relative z-10">
                          {submitting ? "Sending..." : "Request Ready-Made Template"}
                        </span>
                      </GlassActionButton>
                    </div>
                  </form>
                }
              />
            </Reveal>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <SiteFooter />
    </main>
  );
}
