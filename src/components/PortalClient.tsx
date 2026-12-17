"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import {
  ArrowUpRight,
  Inbox,
  Layers,
  LogOut,
  Mail,
  MessageSquare,
  ShieldCheck,
  Sparkles,
} from "lucide-react";
import type { PublicUser } from "@/lib/auth";
import type { StoredInquiry } from "@/lib/inquiries";
import { siteConfig } from "@/data/site";
import { GlassActionButton, GlassActionLink } from "./GlassControls";
import { AuraFrameOverlay, Reveal, SpotlightCard } from "./MotionPrimitives";

export function PortalClient({
  user,
  isOwner,
  inquiries,
}: {
  user: PublicUser;
  isOwner: boolean;
  inquiries: StoredInquiry[];
}) {
  const router = useRouter();
  const [signingOut, setSigningOut] = useState(false);
  const [copiedDiscord, setCopiedDiscord] = useState(false);

  async function handleLogout() {
    setSigningOut(true);
    await fetch("/api/auth/logout", { method: "POST" });
    router.push("/");
    router.refresh();
  }

  return (
    <main
      data-text-fx="portal-orbit"
      className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8"
    >
      {/* Header Banner */}
      <Reveal>
        <div
          data-aura={isOwner ? "package" : "section"}
          className="liquid-glass aura-host rounded-3xl p-6 sm:p-8"
        >
          <AuraFrameOverlay />
          <div className="relative z-10 flex flex-col justify-between gap-6 sm:flex-row sm:items-center">
            <div>
              <div className="inline-flex items-center gap-2 rounded-full border border-emerald-400/30 bg-emerald-400/10 px-3 py-1 font-mono text-[11px] text-emerald-300">
                <ShieldCheck className="h-3.5 w-3.5" />
                {isOwner ? "AGENCY OWNER · LIVE LEAD INBOX" : "SIGNED IN · ITA CLIENT PORTAL"}
              </div>
              <h1 className="mt-3 text-2xl font-bold tracking-tight text-white sm:text-3xl">
                Welcome back, {user.name}
              </h1>
              <p className="mt-1 text-sm text-zinc-400">
                {user.email} · Focus:{" "}
                <span className="text-sky-300">
                  {user.purpose === "ready-made"
                    ? "Ready-Made Templates"
                    : "Custom Agency Build"}
                </span>
              </p>
            </div>

            <GlassActionButton
              onClick={handleLogout}
              disabled={signingOut}
              className="btn-glass-hero-secondary group inline-flex items-center justify-center gap-2 rounded-full px-5 py-2.5 text-xs font-semibold text-white"
            >
              <LogOut className="relative z-10 h-3.5 w-3.5 text-rose-300" />
              <span className="relative z-10">
                {signingOut ? "Signing Out..." : "Sign Out"}
              </span>
            </GlassActionButton>
          </div>
        </div>
      </Reveal>

      {/* Portal Action Grid */}
      <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-3">
        <Reveal delayMs={60}>
          <SpotlightCard auraVariant="item" className="flex h-full flex-col justify-between rounded-2xl p-6">
            <div className="relative z-10">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-sky-400/30 bg-sky-400/12">
                <Layers className="h-5 w-5 text-sky-300" />
              </div>
              <h2 className="mt-4 text-lg font-semibold text-white">
                Ready-Made Templates
              </h2>
              <p className="mt-2 text-sm text-zinc-300/85">
                Browse all 12 production-ready Next.js + Tailwind templates and inspect live
                interactive demos.
              </p>
            </div>
            <div className="relative z-10 mt-6">
              <GlassActionLink
                href="/#ready-made"
                className="btn-glass-card btn-sheen inline-flex w-full items-center justify-between rounded-xl px-4 py-2.5 text-xs font-semibold text-white"
              >
                <span className="relative z-10">Explore 15 Templates</span>
                <ArrowUpRight className="relative z-10 h-4 w-4 text-sky-300" />
              </GlassActionLink>
            </div>
          </SpotlightCard>
        </Reveal>

        <Reveal variant="scale" delayMs={120}>
          <SpotlightCard auraVariant="package" className="flex h-full flex-col justify-between rounded-2xl p-6">
            <div className="relative z-10">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-purple-400/30 bg-purple-400/12">
                <Sparkles className="h-5 w-5 text-purple-300" />
              </div>
              <h2 className="mt-4 text-lg font-semibold text-white">
                Start a Custom Build
              </h2>
              <p className="mt-2 text-sm text-zinc-300/85">
                Commission a bespoke website tailored to your brand with transparent USD
                pricing and post-launch support.
              </p>
            </div>
            <div className="relative z-10 mt-6">
              <GlassActionLink
                href="/#contact"
                className="btn-glass-package-featured btn-sheen inline-flex w-full items-center justify-between rounded-xl px-4 py-2.5 text-xs font-semibold text-black"
              >
                <span className="relative z-10">Submit Project Brief</span>
                <ArrowUpRight className="relative z-10 h-4 w-4" />
              </GlassActionLink>
            </div>
          </SpotlightCard>
        </Reveal>

        <Reveal variant="scale" delayMs={180}>
          <SpotlightCard auraVariant="section" className="flex h-full flex-col justify-between rounded-2xl p-6">
            <div className="relative z-10">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-emerald-400/30 bg-emerald-400/12">
                <MessageSquare className="h-5 w-5 text-emerald-300" />
              </div>
              <h2 className="mt-4 text-lg font-semibold text-white">
                Direct Agency Concierge
              </h2>
              <p className="mt-2 text-sm text-zinc-300/85">
                Need faster turnaround, custom invoice, or live support? Message ITA directly.
              </p>
            </div>
            <div className="relative z-10 mt-6 space-y-2">
              <a
                href={`mailto:${siteConfig.contact.email}`}
                data-cursor-zone="button"
                className="btn-glass-card flex items-center justify-between rounded-xl px-3.5 py-2 text-xs text-zinc-200 hover:text-white"
              >
                <span className="relative z-10 flex items-center gap-2">
                  <Mail className="h-3.5 w-3.5 text-sky-400" />
                  {siteConfig.contact.email}
                </span>
                <span className="relative z-10 font-mono text-[10px] text-zinc-400">MAIL</span>
              </a>
              <button
                type="button"
                onClick={() => {
                  navigator.clipboard?.writeText(siteConfig.contact.discord);
                  setCopiedDiscord(true);
                  window.setTimeout(() => setCopiedDiscord(false), 1800);
                }}
                data-cursor-zone="button"
                className="btn-glass-card flex w-full items-center justify-between rounded-xl px-3.5 py-2 text-xs text-zinc-200 hover:text-white"
              >
                <span className="relative z-10 flex items-center gap-2">
                  <MessageSquare className="h-3.5 w-3.5 text-sky-400" />
                  Discord: {siteConfig.contact.discord}
                </span>
                <span className="relative z-10 font-mono text-[10px] text-sky-300">
                  {copiedDiscord ? "COPIED!" : "COPY"}
                </span>
              </button>
            </div>
          </SpotlightCard>
        </Reveal>
      </div>

      {/* Live Saved Inquiries / Owner Lead Inbox */}
      <Reveal delayMs={100}>
        <section className="mt-10">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2.5">
              <Inbox className="h-5 w-5 text-sky-400" />
              <h2 className="text-xl font-bold tracking-tight text-white">
                {isOwner ? "All Incoming Client Leads" : "Your Submitted Requests"}
              </h2>
            </div>
            <span className="rounded-full border border-white/12 bg-white/[0.05] px-3 py-1 font-mono text-xs text-zinc-300">
              {inquiries.length} {inquiries.length === 1 ? "record" : "records"}
            </span>
          </div>

          {inquiries.length === 0 ? (
            <div className="liquid-glass mt-4 rounded-2xl p-8 text-center">
              <p className="relative z-10 text-sm text-zinc-400">
                {isOwner
                  ? "No client inquiries recorded yet. Every form submission on ITA will appear here automatically."
                  : "You haven't submitted a project brief or template order yet."}
              </p>
              <GlassActionLink
                href="/#contact"
                className="btn-glass-hero-primary btn-sheen relative z-10 mt-4 inline-flex rounded-full px-5 py-2 text-xs font-semibold text-black"
              >
                <span className="relative z-10">Submit Your First Request</span>
              </GlassActionLink>
            </div>
          ) : (
            <div className="mt-4 space-y-3">
              {inquiries.map((inq, idx) => (
                <Reveal key={inq.id} variant="up" delayMs={Math.min(idx, 5) * 60}>
                  <div
                    data-aura="section"
                    className="liquid-glass aura-host rounded-2xl p-5"
                >
                  <AuraFrameOverlay />
                  <div className="relative z-10 flex flex-col justify-between gap-3 sm:flex-row sm:items-start">
                    <div>
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="rounded-md border border-sky-400/30 bg-sky-400/12 px-2 py-0.5 font-mono text-[10px] font-semibold text-sky-300">
                          {inq.code}
                        </span>
                        <span className="rounded-full border border-white/12 bg-white/[0.05] px-2.5 py-0.5 text-[11px] font-medium text-zinc-200">
                          {inq.track === "custom" ? "Custom Build" : "Ready-Made"}
                        </span>
                        <span className="rounded-full border border-emerald-400/30 bg-emerald-400/10 px-2.5 py-0.5 font-mono text-[10px] text-emerald-300">
                          {inq.status}
                        </span>
                      </div>

                      <h3 className="mt-2 text-sm font-semibold text-white">
                        {inq.selectedItem}{" "}
                        <span className="font-mono text-xs font-normal text-zinc-400">
                          · {inq.budget}
                        </span>
                      </h3>
                      <p className="mt-1 text-xs leading-relaxed text-zinc-300/85">
                        {inq.brief}
                      </p>
                    </div>

                    <div className="shrink-0 text-left sm:text-right">
                      <p className="text-xs font-medium text-zinc-200">{inq.name}</p>
                      <p className="font-mono text-[11px] text-sky-300">{inq.email}</p>
                      <p className="mt-1 font-mono text-[10px] text-zinc-500">
                        {new Date(inq.createdAt).toLocaleString()}
                      </p>
                    </div>
                  </div>
                  </div>
                </Reveal>
              ))}
            </div>
          )}
        </section>
      </Reveal>
    </main>
  );
}
