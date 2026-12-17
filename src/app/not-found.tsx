import { ArrowLeft, Layers, Sparkles } from "lucide-react";
import { Navbar } from "@/components/Navbar";
import { SiteFooter } from "@/components/SiteFooter";
import { ItaLogo } from "@/components/ItaLogo";
import { GlassActionLink } from "@/components/GlassControls";
import { AuraFrameOverlay, Reveal } from "@/components/MotionPrimitives";

export default function NotFound() {
  return (
    <>
      <Navbar />
      <main
        data-text-fx="hero-prism"
        className="mx-auto flex min-h-[72vh] max-w-3xl items-center justify-center px-4 py-16 sm:px-6"
      >
        <Reveal variant="scale" className="w-full">
          <div
            data-aura="item"
            className="liquid-glass aura-host rounded-3xl p-8 text-center sm:p-12"
          >
            <AuraFrameOverlay corners />
            <div className="relative z-10 flex flex-col items-center">
              <ItaLogo size={64} />

              <p className="mt-6 font-mono text-xs uppercase tracking-[0.28em] text-sky-400">
                Signal Lost · Error 404
              </p>

              <h1 className="mt-2 bg-gradient-to-b from-white via-sky-100 to-purple-300 bg-clip-text text-6xl font-bold tracking-tight text-transparent sm:text-7xl">
                404
              </h1>

              <p className="mt-4 max-w-md text-sm leading-relaxed text-zinc-300/85">
                The page or template route you&apos;re looking for doesn&apos;t exist—or has moved
                into a newer ITA release.
              </p>

              <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
                <GlassActionLink
                  href="/"
                  className="btn-glass-hero-primary btn-sheen inline-flex items-center gap-2 rounded-full px-6 py-3 text-sm font-semibold text-black"
                >
                  <ArrowLeft className="relative z-10 h-4 w-4" />
                  <span className="relative z-10">Return Home</span>
                </GlassActionLink>

                <GlassActionLink
                  href="/#ready-made"
                  className="btn-glass-hero-secondary inline-flex items-center gap-2 rounded-full px-6 py-3 text-sm font-semibold text-white"
                >
                  <Layers className="relative z-10 h-4 w-4 text-sky-300" />
                  <span className="relative z-10">Browse Templates</span>
                </GlassActionLink>

                <GlassActionLink
                  href="/#contact"
                  className="btn-glass-tab inline-flex items-center gap-2 rounded-full px-5 py-3 text-sm font-semibold text-zinc-200 hover:text-white"
                >
                  <Sparkles className="relative z-10 h-4 w-4 text-purple-300" />
                  <span className="relative z-10">Contact ITA</span>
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
