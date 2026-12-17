"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";

export type AuraVariant = "item" | "package" | "section";
export type RevealVariant = "up" | "scale" | "left" | "right" | "fade";

/**
 * Zero-rerender optical hairline scroll progress indicator pinned to the top edge.
 */
export function ScrollProgressBar() {
  const barRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const bar = barRef.current;
    if (!bar) return;

    let rafId: number | null = null;
    const update = () => {
      rafId = null;
      const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
      const progress = maxScroll > 0 ? Math.min(1, Math.max(0, window.scrollY / maxScroll)) : 0;
      bar.style.transform = `scaleX(${progress.toFixed(4)})`;
    };

    const schedule = () => {
      if (rafId === null) rafId = window.requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule, { passive: true });
    return () => {
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      if (rafId !== null) window.cancelAnimationFrame(rafId);
    };
  }, []);

  return <div ref={barRef} aria-hidden="true" className="scroll-progress-bar" />;
}

/**
 * Reusable orbiting prismatic border aura + optional holographic corner lock-on ticks.
 * Parent container should include `aura-host` and `data-aura="item" | "package" | "section"`.
 */
export function AuraFrameOverlay({ corners = false }: { corners?: boolean }) {
  return (
    <>
      <span aria-hidden="true" className="aura-frame" />
      {corners && (
        <span aria-hidden="true" className="aura-corners">
          <span className="aura-corner aura-corner--tl" />
          <span className="aura-corner aura-corner--tr" />
          <span className="aura-corner aura-corner--bl" />
          <span className="aura-corner aura-corner--br" />
        </span>
      )}
    </>
  );
}

/**
 * Lightweight IntersectionObserver optical scroll reveal (transform + opacity + blur).
 * Supports multi-directional variants & unobserves after reveal for zero ongoing overhead.
 */
export function Reveal({
  children,
  delayMs = 0,
  variant = "up",
  once = true,
  className = "",
}: {
  children: ReactNode;
  delayMs?: number;
  variant?: RevealVariant;
  once?: boolean;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    // Immediately reveal elements already within the viewport on mount
    const rect = el.getBoundingClientRect();
    if (rect.top < window.innerHeight * 0.96 && rect.bottom > 0) {
      const id = window.requestAnimationFrame(() => setVisible(true));
      if (once) return () => window.cancelAnimationFrame(id);
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          if (once) observer.unobserve(el);
        } else if (!once) {
          setVisible(false);
        }
      },
      { threshold: 0.06, rootMargin: "0px 0px -36px 0px" }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [once]);

  return (
    <div
      ref={ref}
      data-reveal={variant}
      style={delayMs ? { transitionDelay: `${delayMs}ms` } : undefined}
      className={`${visible ? "reveal-visible" : "reveal-hidden"} ${className}`}
    >
      {children}
    </div>
  );
}

/**
 * Zero-rerender Liquid Glass Card with:
 * - Cursor-tracking prismatic caustic sheen (--mx, --my)
 * - Subtle fluid optical tilt (--rx, --ry, max ±2.2deg)
 * - Orbiting Aura Frame on hover (0% idle cost) + corner lock-on ticks on product items
 */
export function SpotlightCard({
  children,
  className = "",
  tilt = true,
  auraVariant = "section",
}: {
  children: ReactNode;
  className?: string;
  tilt?: boolean;
  auraVariant?: AuraVariant;
}) {
  function handleMouseMove(e: React.MouseEvent<HTMLDivElement>) {
    const el = e.currentTarget;
    const rect = el.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    el.style.setProperty("--mx", `${x}px`);
    el.style.setProperty("--my", `${y}px`);

    if (tilt) {
      const rx = ((y / rect.height) - 0.5) * -4.2;
      const ry = ((x / rect.width) - 0.5) * 4.2;
      el.style.setProperty("--rx", `${rx.toFixed(2)}deg`);
      el.style.setProperty("--ry", `${ry.toFixed(2)}deg`);
    }
  }

  function handleMouseLeave(e: React.MouseEvent<HTMLDivElement>) {
    if (tilt) {
      e.currentTarget.style.setProperty("--rx", "0deg");
      e.currentTarget.style.setProperty("--ry", "0deg");
    }
  }

  return (
    <div
      data-aura={auraVariant}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className={`liquid-glass spotlight-card aura-host ${className}`}
    >
      <AuraFrameOverlay corners={auraVariant === "item"} />
      {children}
    </div>
  );
}
