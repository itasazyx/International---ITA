import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { siteConfig } from "@/data/site";
import { GlassActionLink, GlassNavDock } from "./GlassControls";
import { NavbarAuthButton } from "./NavbarAuthButton";
import { MobileNavMenu } from "./MobileNavMenu";
import { ItaLogo } from "./ItaLogo";

export function Navbar() {
  return (
    <header data-mag-zone="nav-buoy" className="sticky top-0 z-50 px-3 pt-3 sm:px-6 sm:pt-4">
      <div className="optical-glass-pill mx-auto flex h-14 max-w-6xl items-center justify-between rounded-full px-3 sm:h-16 sm:px-4">
        <Link
          href="/"
          data-cursor-zone="button"
          data-magnetic="true"
          className="group relative z-10 flex items-center gap-2.5"
        >
          <ItaLogo size={40} />
          <div data-text-fx="navbar-brand" className="hidden lg:block">
            <p className="text-sm font-semibold tracking-tight text-white transition-colors group-hover:text-sky-200">
              {siteConfig.brandFull}
            </p>
          </div>
        </Link>

        {/* Center: macOS-Dock Liquid Glass Proximity Magnification Menu */}
        <GlassNavDock />

        {/* Right: Log In / Portal + Start a Project + Mobile Menu */}
        <div className="relative z-10 flex items-center gap-2">
          <NavbarAuthButton />

          <GlassActionLink
            href="/#contact"
            className="btn-glass-nav-cta btn-sheen group relative z-10 hidden items-center gap-1.5 rounded-full px-4 py-2 text-xs font-semibold text-black sm:inline-flex sm:px-5 sm:text-sm"
          >
            <span className="relative z-10">Start a Project</span>
            <ArrowUpRight className="relative z-10 h-3.5 w-3.5 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
          </GlassActionLink>

          <MobileNavMenu />
        </div>
      </div>
    </header>
  );
}
