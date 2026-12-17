"use client";

import { useState } from "react";
import Link from "next/link";
import { Menu, X } from "lucide-react";
import { siteConfig } from "@/data/site";

export function MobileNavMenu() {
  const [open, setOpen] = useState(false);

  return (
    <div className="relative z-20 md:hidden">
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-label={open ? "Close menu" : "Open menu"}
        aria-expanded={open}
        data-cursor-zone="button"
        className="btn-glass-tab flex h-9 w-9 items-center justify-center rounded-full text-zinc-200 hover:text-white"
      >
        {open ? (
          <X className="relative z-10 h-4 w-4" />
        ) : (
          <Menu className="relative z-10 h-4 w-4" />
        )}
      </button>

      {open && (
        <div className="liquid-glass absolute right-0 top-12 w-60 rounded-2xl p-3 shadow-[0_24px_50px_rgba(0,0,0,0.85)]">
          <div className="relative z-10 flex flex-col gap-1">
            {siteConfig.navLinks.map((link) => (
              <Link
                key={link.href}
                href={`/${link.href}`}
                onClick={() => setOpen(false)}
                className="rounded-xl px-3.5 py-2.5 text-sm font-medium text-zinc-200 transition hover:bg-white/10 hover:text-white"
              >
                {link.label}
              </Link>
            ))}
            <div className="my-1 border-t border-white/10" />
            <Link
              href="/preview/velox-ai-saas"
              onClick={() => setOpen(false)}
              className="rounded-xl px-3.5 py-2.5 text-sm font-medium text-sky-300 transition hover:bg-sky-400/15"
            >
              Live Demo Showcase ↗
            </Link>
            <Link
              href="/login"
              onClick={() => setOpen(false)}
              className="rounded-xl px-3.5 py-2.5 text-sm font-medium text-zinc-200 transition hover:bg-white/10 hover:text-white"
            >
              Client Portal / Log In
            </Link>
            <Link
              href="/#contact"
              onClick={() => setOpen(false)}
              className="mt-1 rounded-full bg-white py-2.5 text-center text-xs font-semibold text-black"
            >
              Start a Project
            </Link>
          </div>
        </div>
      )}
    </div>
  );
}
