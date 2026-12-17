"use client";

import { useEffect, useState } from "react";
import { LogIn } from "lucide-react";
import { GlassActionLink } from "./GlassControls";

interface MeUser {
  name: string;
  email: string;
}

export function NavbarAuthButton() {
  const [user, setUser] = useState<MeUser | null>(null);

  useEffect(() => {
    let active = true;
    fetch("/api/auth/me", { cache: "no-store" })
      .then((r) => (r.ok ? r.json() : null))
      .then((data) => {
        if (active && data?.user) {
          setUser(data.user);
        }
      })
      .catch(() => {});
    return () => {
      active = false;
    };
  }, []);

  if (user) {
    const initial = user.name.trim().charAt(0).toUpperCase() || "U";
    return (
      <GlassActionLink
        href="/portal"
        className="btn-glass-tab relative z-10 inline-flex items-center gap-2 rounded-full px-3 py-1.5 text-xs font-semibold text-white"
      >
        <span className="relative z-10 flex h-5 w-5 items-center justify-center rounded-full bg-gradient-to-br from-sky-400 to-purple-500 font-mono text-[10px] font-bold text-black">
          {initial}
        </span>
        <span className="relative z-10 hidden sm:inline">Portal</span>
      </GlassActionLink>
    );
  }

  return (
    <GlassActionLink
      href="/login"
      className="btn-glass-tab group relative z-10 inline-flex items-center gap-1.5 rounded-full px-3.5 py-2 text-xs font-semibold text-zinc-200 hover:text-white sm:px-4"
    >
      <LogIn className="relative z-10 h-3.5 w-3.5 text-sky-300 transition-transform duration-200 group-hover:translate-x-0.5" />
      <span className="relative z-10">Log In</span>
    </GlassActionLink>
  );
}
