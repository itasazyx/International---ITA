"use client";

import Link from "next/link";
import { useCallback, useEffect, useRef, useState, type ReactNode } from "react";
import { createPortal } from "react-dom";
import { Check, ChevronDown, Compass, HelpCircle, Layers, Sparkles } from "lucide-react";

interface NavItem {
  label: string;
  shortLabel: string;
  href: string;
  icon: "ready" | "custom" | "process" | "faq";
}

const navDockItems: NavItem[] = [
  { label: "Ready-Made", shortLabel: "TEMPLATES", href: "/#ready-made", icon: "ready" },
  { label: "Custom Build", shortLabel: "CUSTOM", href: "/#custom-build", icon: "custom" },
  { label: "Process & Support", shortLabel: "PROCESS", href: "/#process", icon: "process" },
  { label: "FAQ", shortLabel: "FAQ", href: "/#faq", icon: "faq" },
];

function NavIcon({ type }: { type: NavItem["icon"] }) {
  switch (type) {
    case "ready":
      return <Layers className="h-3.5 w-3.5" />;
    case "custom":
      return <Sparkles className="h-3.5 w-3.5" />;
    case "process":
      return <Compass className="h-3.5 w-3.5" />;
    case "faq":
      return <HelpCircle className="h-3.5 w-3.5" />;
  }
}

/**
 * macOS-Dock inspired Liquid Glass Navigation Bar:
 * - Zero React re-renders on pointer move: computes proximity wave scale & lift
 *   directly onto each item's CSS custom properties (--dock-scale, --dock-lift).
 * - Hovered button zooms crisply while neighbors gently rise in a harmonic glass wave.
 */
export function GlassNavDock() {
  const itemRefs = useRef<(HTMLAnchorElement | null)[]>([]);

  function handleDockMove(e: React.MouseEvent<HTMLElement>) {
    const mouseX = e.clientX;
    for (const el of itemRefs.current) {
      if (!el) continue;
      const rect = el.getBoundingClientRect();
      const centerX = rect.left + rect.width / 2;
      const dist = Math.abs(mouseX - centerX);
      const radius = 150;
      const proximity = Math.max(0, 1 - dist / radius);
      // Smooth cosine bell curve for authentic liquid dock magnification
      const wave = 0.5 - 0.5 * Math.cos(proximity * Math.PI);
      const scale = 1 + wave * 0.16;
      const lift = -wave * 4;
      el.style.setProperty("--dock-scale", scale.toFixed(3));
      el.style.setProperty("--dock-lift", `${lift.toFixed(2)}px`);
      el.style.setProperty("--dock-glow", wave.toFixed(3));
    }
  }

  function handleDockLeave() {
    for (const el of itemRefs.current) {
      if (!el) continue;
      el.style.setProperty("--dock-scale", "1");
      el.style.setProperty("--dock-lift", "0px");
      el.style.setProperty("--dock-glow", "0");
    }
  }

  return (
    <nav
      onMouseMove={handleDockMove}
      onMouseLeave={handleDockLeave}
      aria-label="Primary"
      className="relative z-10 hidden items-center gap-1.5 rounded-full border border-white/10 bg-white/[0.03] px-1.5 py-1 backdrop-blur-md md:flex"
    >
      {navDockItems.map((item, idx) => (
        <Link
          key={item.href}
          href={item.href}
          ref={(el) => {
            itemRefs.current[idx] = el;
          }}
          data-cursor-zone="button"
          className="glass-dock-btn group relative inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-medium text-zinc-200 hover:text-white"
        >
          {/* Floating mini glass tooltip badge on hover */}
          <span className="glass-dock-tooltip pointer-events-none absolute -top-8 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full border border-white/20 bg-[#0b0c12]/90 px-2 py-0.5 font-mono text-[9px] font-semibold tracking-widest text-sky-200 opacity-0 shadow-[0_6px_18px_rgba(0,0,0,0.7)] backdrop-blur-md transition-all duration-200 group-hover:-top-9 group-hover:opacity-100">
            {item.shortLabel}
          </span>

          <span className="relative z-10 text-sky-300/80 transition-colors group-hover:text-sky-200">
            <NavIcon type={item.icon} />
          </span>
          <span className="relative z-10">{item.label}</span>
        </Link>
      ))}
    </nav>
  );
}

/**
 * Cursor-tracking glass specular spot helper (0 React re-renders).
 */
export function trackButtonSpot(e: React.MouseEvent<HTMLElement>) {
  const rect = e.currentTarget.getBoundingClientRect();
  e.currentTarget.style.setProperty("--bx", `${e.clientX - rect.left}px`);
  e.currentTarget.style.setProperty("--by", `${e.clientY - rect.top}px`);
}

/**
 * Reusable interactive Liquid Glass wrapper for CTA links/buttons that tracks
 * internal light caustics (--bx, --by) cleanly at 60fps.
 */
export function GlassActionButton({
  children,
  className = "",
  onClick,
  type = "button",
  disabled = false,
}: {
  children: ReactNode;
  className?: string;
  onClick?: () => void;
  type?: "button" | "submit" | "reset";
  disabled?: boolean;
}) {
  return (
    <button
      type={type}
      disabled={disabled}
      onClick={onClick}
      onMouseMove={trackButtonSpot}
      data-cursor-zone="button"
      className={className}
    >
      {children}
    </button>
  );
}

export function GlassActionLink({
  href,
  children,
  className = "",
  external = false,
}: {
  href: string;
  children: ReactNode;
  className?: string;
  external?: boolean;
}) {
  if (external) {
    return (
      <a
        href={href}
        target="_blank"
        rel="noreferrer"
        onMouseMove={trackButtonSpot}
        data-cursor-zone="button"
        className={className}
      >
        {children}
      </a>
    );
  }
  if (href.startsWith("#")) {
    return (
      <a
        href={href}
        onMouseMove={trackButtonSpot}
        data-cursor-zone="button"
        className={className}
      >
        {children}
      </a>
    );
  }
  return (
    <Link
      href={href}
      onMouseMove={trackButtonSpot}
      data-cursor-zone="button"
      className={className}
    >
      {children}
    </Link>
  );
}

/**
 * Reusable 180° 3D Liquid Glass Flip Card (ideal for 2-tab panels such as
 * Custom Build <-> Ready-Made Purchase, or Log In <-> Sign Up).
 * Uses CSS grid stacking (grid-area: 1/1) so both faces stay auto-sized with zero clipping.
 */
export function GlassFlipCard({
  flipped,
  front,
  back,
  className = "",
}: {
  flipped: boolean;
  front: ReactNode;
  back: ReactNode;
  className?: string;
}) {
  return (
    <div className={`glass-flip-scene ${className}`}>
      <div className="glass-flip-inner" data-flipped={flipped ? "true" : "false"}>
        <div
          aria-hidden={flipped}
          className={`glass-flip-face ${flipped ? "pointer-events-none" : "pointer-events-auto"}`}
        >
          {front}
        </div>
        <div
          aria-hidden={!flipped}
          className={`glass-flip-face glass-flip-face--back ${
            flipped ? "pointer-events-auto" : "pointer-events-none"
          }`}
        >
          {back}
        </div>
      </div>
    </div>
  );
}

/**
 * Reusable Directional 3D Flip Stage for 2-tab, 3-tab, or N-tab panels
 * (e.g., Featured / Popular / Recent or Log In / Sign Up / Reset Password).
 */
export function GlassFlipStage({
  activeKey,
  direction = "next",
  children,
  className = "",
}: {
  activeKey: string;
  direction?: "next" | "prev";
  children: ReactNode;
  className?: string;
}) {
  return (
    <div
      key={activeKey}
      className={`${
        direction === "next" ? "glass-flip-stage-next" : "glass-flip-stage-prev"
      } ${className}`}
    >
      {children}
    </div>
  );
}

export interface GlassSelectOption {
  value: string;
  label: string;
  badge?: string;
  hint?: string;
}

/**
 * Portal-backed Liquid Glass Select Dropdown.
 * Never clipped by overflow-hidden cards or 3D Flip transforms; supports keyboard nav,
 * auto-flip placement, cursor spotlight, and rich per-option badges.
 */
export function GlassSelect({
  value,
  options,
  onChange,
  ariaLabel,
  variant = "pill",
  accent = "sky",
  icon,
  minMenuWidth,
  className = "",
}: {
  value: string;
  options: GlassSelectOption[];
  onChange: (nextValue: string) => void;
  ariaLabel?: string;
  variant?: "pill" | "field";
  accent?: "sky" | "purple";
  icon?: ReactNode;
  minMenuWidth?: number;
  className?: string;
}) {
  const [open, setOpen] = useState(false);
  const [focusedIdx, setFocusedIdx] = useState(-1);
  const [menuPos, setMenuPos] = useState<{
    top: number;
    left: number;
    width: number;
    placement: "bottom" | "top";
  } | null>(null);

  const triggerRef = useRef<HTMLButtonElement>(null);
  const menuRef = useRef<HTMLDivElement>(null);

  const activeOption = options.find((o) => o.value === value) ?? options[0];

  const syncPosition = useCallback(() => {
    const btn = triggerRef.current;
    if (!btn) return;
    const rect = btn.getBoundingClientRect();
    const menuWidth = Math.max(rect.width, minMenuWidth ?? (variant === "pill" ? 210 : rect.width));
    const estHeight = Math.min(options.length * 44 + 14, 282);
    const spaceBelow = window.innerHeight - rect.bottom - 12;
    const spaceAbove = rect.top - 12;
    const placement: "bottom" | "top" =
      spaceBelow < estHeight && spaceAbove > spaceBelow ? "top" : "bottom";

    const top = placement === "bottom" ? rect.bottom + 8 : Math.max(12, rect.top - estHeight - 8);
    let left = variant === "pill" ? rect.right - menuWidth : rect.left;
    left = Math.max(12, Math.min(window.innerWidth - menuWidth - 12, left));

    setMenuPos({ top, left, width: menuWidth, placement });
  }, [minMenuWidth, options.length, variant]);

  useEffect(() => {
    if (!open) return;
    syncPosition();

    const onPointerDown = (e: PointerEvent) => {
      const target = e.target as Node | null;
      if (
        (triggerRef.current && triggerRef.current.contains(target)) ||
        (menuRef.current && menuRef.current.contains(target))
      ) {
        return;
      }
      setOpen(false);
    };

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault();
        setOpen(false);
        triggerRef.current?.focus();
      } else if (e.key === "ArrowDown") {
        e.preventDefault();
        setFocusedIdx((prev) => (prev + 1) % options.length);
      } else if (e.key === "ArrowUp") {
        e.preventDefault();
        setFocusedIdx((prev) => (prev <= 0 ? options.length - 1 : prev - 1));
      } else if (e.key === "Enter" && focusedIdx >= 0 && options[focusedIdx]) {
        e.preventDefault();
        onChange(options[focusedIdx].value);
        setOpen(false);
        triggerRef.current?.focus();
      }
    };

    window.addEventListener("pointerdown", onPointerDown, true);
    window.addEventListener("keydown", onKeyDown);
    window.addEventListener("scroll", syncPosition, true);
    window.addEventListener("resize", syncPosition);
    return () => {
      window.removeEventListener("pointerdown", onPointerDown, true);
      window.removeEventListener("keydown", onKeyDown);
      window.removeEventListener("scroll", syncPosition, true);
      window.removeEventListener("resize", syncPosition);
    };
  }, [open, syncPosition, options, focusedIdx, onChange]);

  const toggleOpen = () => {
    if (!open) {
      const currentIdx = options.findIndex((o) => o.value === value);
      setFocusedIdx(currentIdx >= 0 ? currentIdx : 0);
      syncPosition();
    }
    setOpen((prev) => !prev);
  };

  return (
    <>
      <button
        ref={triggerRef}
        type="button"
        aria-label={ariaLabel}
        aria-haspopup="listbox"
        aria-expanded={open}
        data-open={open ? "true" : "false"}
        data-variant={variant}
        data-accent={accent}
        data-cursor-zone="button"
        onMouseMove={trackButtonSpot}
        onClick={toggleOpen}
        className={`glass-select-trigger inline-flex items-center justify-between gap-2.5 text-left text-zinc-100 outline-none ${
          variant === "pill"
            ? "rounded-full px-4 py-1.5 text-xs font-semibold"
            : "w-full rounded-xl px-3.5 py-2.5 text-sm font-medium"
        } ${className}`}
      >
        <span className="relative z-10 flex min-w-0 items-center gap-2">
          {icon && (
            <span
              className={`shrink-0 ${
                accent === "purple" ? "text-purple-300" : "text-sky-300"
              }`}
            >
              {icon}
            </span>
          )}
          <span className="truncate">{activeOption?.label}</span>
        </span>

        <span className="relative z-10 flex shrink-0 items-center gap-1.5">
          {variant === "pill" && activeOption?.badge && (
            <span className="rounded-full border border-white/15 bg-white/[0.08] px-1.5 py-0.5 font-mono text-[10px] text-sky-200">
              {activeOption.badge}
            </span>
          )}
          <ChevronDown
            className={`h-3.5 w-3.5 transition-transform duration-300 ${
              accent === "purple" ? "text-purple-300" : "text-sky-300"
            } ${open ? "rotate-180" : ""}`}
          />
        </span>
      </button>

      {open &&
        menuPos &&
        typeof document !== "undefined" &&
        createPortal(
          <div
            ref={menuRef}
            role="listbox"
            aria-label={ariaLabel}
            data-no-drag="true"
            data-placement={menuPos.placement}
            data-accent={accent}
            className="glass-select-menu"
            style={{
              top: menuPos.top,
              left: menuPos.left,
              width: menuPos.width,
            }}
          >
            <div className="glass-select-list space-y-1">
              {options.map((opt, idx) => {
                const isSelected = opt.value === value;
                const isFocused = idx === focusedIdx;
                return (
                  <button
                    key={opt.value}
                    type="button"
                    role="option"
                    aria-selected={isSelected}
                    data-selected={isSelected ? "true" : "false"}
                    data-focused={isFocused ? "true" : "false"}
                    data-cursor-zone="button"
                    onMouseEnter={() => setFocusedIdx(idx)}
                    onClick={() => {
                      onChange(opt.value);
                      setOpen(false);
                    }}
                    className="glass-select-option"
                  >
                    <span className="min-w-0 flex-1">
                      <span className="block truncate text-xs font-semibold sm:text-[13px]">
                        {opt.label}
                      </span>
                      {opt.hint && (
                        <span className="mt-0.5 block truncate text-[10px] text-zinc-400">
                          {opt.hint}
                        </span>
                      )}
                    </span>

                    <span className="flex shrink-0 items-center gap-2">
                      {opt.badge && (
                        <span
                          className={`rounded-md border px-1.5 py-0.5 font-mono text-[10px] ${
                            isSelected
                              ? accent === "purple"
                                ? "border-purple-300/40 bg-purple-400/20 text-purple-100"
                                : "border-sky-300/40 bg-sky-400/20 text-sky-100"
                              : "border-white/10 bg-white/[0.04] text-zinc-400"
                          }`}
                        >
                          {opt.badge}
                        </span>
                      )}
                      <span
                        className={`flex h-4 w-4 items-center justify-center rounded-full transition-all duration-200 ${
                          isSelected
                            ? accent === "purple"
                              ? "scale-100 bg-purple-400/25 text-purple-200 ring-1 ring-purple-300/50"
                              : "scale-100 bg-sky-400/25 text-sky-200 ring-1 ring-sky-300/50"
                            : "scale-75 opacity-0"
                        }`}
                      >
                        <Check className="h-2.5 w-2.5" />
                      </span>
                    </span>
                  </button>
                );
              })}
            </div>
          </div>,
          document.body
        )}
    </>
  );
}
