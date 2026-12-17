import type { Metadata } from "next";
import { ArrowLeft } from "lucide-react";
import { Navbar } from "@/components/Navbar";
import { SiteFooter } from "@/components/SiteFooter";
import { GlassActionLink } from "@/components/GlassControls";
import { AuraFrameOverlay, Reveal } from "@/components/MotionPrimitives";
import { siteConfig } from "@/data/site";

export const metadata: Metadata = {
  title: "Terms of Service | ITA — International Technologies Agency",
  description:
    "Clear terms covering quotes, USD payments, delivery timelines, digital template refunds, and post-launch support at ITA.",
};

const clauses = [
  {
    num: "01",
    title: "Quotes, Scope & USD Pricing",
    body: "All pricing on ITA is stated in United States Dollars (USD). Ready-Made templates carry fixed one-time prices. Custom Builds begin only after both parties confirm a written scope, fixed USD quote, and target delivery schedule via email or Discord.",
  },
  {
    num: "02",
    title: "Payment Milestones & Delivery",
    body: "Ready-Made templates are delivered as full source code immediately after payment confirmation. Custom Builds follow a transparent 50% upfront deposit to reserve production capacity and 50% upon live staging approval prior to final source transfer and custom domain deployment.",
  },
  {
    num: "03",
    title: "Revisions & Post-Launch Support",
    body: "Every Ready-Made template includes setup and bug-fix support (7–14 days depending on the kit). Every Custom Build includes agreed design/functional revisions during staging plus 14–60 days of post-launch technical support as stated in the chosen package.",
  },
  {
    num: "04",
    title: "Digital Products & Refund Policy",
    body: "Because Ready-Made templates grant immediate access to downloadable source code, completed digital deliveries are non-refundable once files are accessed—except where a verified critical technical defect cannot be resolved by ITA within 5 business days. Custom Build deposits cover reserved engineering time and initial design work.",
  },
  {
    num: "05",
    title: "Intellectual Property Transfer",
    body: "Upon receipt of final payment for a Custom Build, full commercial ownership of bespoke code and custom visual assets transfers to the client. ITA retains the right to showcase non-confidential work in its portfolio unless an NDA is requested upfront.",
  },
  {
    num: "06",
    title: "Contact & Official Channels",
    body: `Official agency communication, invoices, and support are handled exclusively via ${siteConfig.contact.email} and Discord (${siteConfig.contact.discord}).`,
  },
];

export default function TermsPage() {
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
            Last Updated · December 2026
          </p>
          <h1 className="mt-2 bg-gradient-to-b from-white via-white to-zinc-400 bg-clip-text text-3xl font-bold tracking-tight text-transparent sm:text-4xl">
            Terms of Service
          </h1>
          <p className="mt-3 text-sm leading-relaxed text-zinc-300/85">
            Transparent working terms designed to protect both international clients and{" "}
            {siteConfig.brandFull}.
          </p>
        </Reveal>

        <div className="mt-10 space-y-4">
          {clauses.map((c, idx) => (
            <Reveal key={c.num} variant="up" delayMs={idx * 60}>
              <div
                data-aura="section"
                className="liquid-glass aura-host rounded-2xl p-6"
              >
                <AuraFrameOverlay />
                <div className="relative z-10 flex items-start gap-4">
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl border border-sky-400/30 bg-sky-400/12 font-mono text-xs font-bold text-sky-300">
                    {c.num}
                  </span>
                  <div>
                    <h2 className="text-base font-semibold text-white">{c.title}</h2>
                    <p className="mt-2 text-sm leading-relaxed text-zinc-300/85">{c.body}</p>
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
