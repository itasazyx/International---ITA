"use client";

import Link from "next/link";
import { siteConfig } from "@/data/site";
import { Reveal } from "./MotionPrimitives";
import { ItaLogo } from "./ItaLogo";

export function SiteFooter() {
  return (
    <footer data-text-fx="footer-whisper" className="border-t border-white/8 py-10">
      <Reveal
        variant="fade"
        className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-5 px-4 text-xs text-zinc-400 md:flex-row sm:px-6 lg:px-8"
      >
        <Link href="/" className="group flex items-center gap-3">
          <ItaLogo size={28} />
          <p>
            © {new Date().getFullYear()} {siteConfig.brandFull} ({siteConfig.brandShort}). All
            rights reserved.
          </p>
        </Link>

        <div className="flex flex-wrap items-center justify-center gap-5">
          <Link
            href="/license"
            data-cursor-zone="button"
            className="text-zinc-300 transition hover:text-sky-300"
          >
            Commercial License
          </Link>
          <span aria-hidden="true" className="text-white/20">
            ·
          </span>
          <Link
            href="/terms"
            data-cursor-zone="button"
            className="text-zinc-300 transition hover:text-sky-300"
          >
            Terms of Service
          </Link>
          <span aria-hidden="true" className="text-white/20">
            ·
          </span>
          <Link
            href="/privacy"
            data-cursor-zone="button"
            className="text-zinc-300 transition hover:text-sky-300"
          >
            Privacy Policy
          </Link>
        </div>

        <p>Engineered with Liquid Glass &amp; 60fps performance.</p>
      </Reveal>
    </footer>
  );
}
