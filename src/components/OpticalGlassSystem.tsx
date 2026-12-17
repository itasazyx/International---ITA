"use client";

import { useEffect, useRef, useState } from "react";

/**
 * Generates an inline SVG RGB displacement map representing a smooth convex glass lens
 * with bevelled refraction along the perimeter (neutral #808080 in center, shifting R/G
 * radially near the edges to bend light like thick optical glass).
 */
const LENS_DISPLACEMENT_SVG = encodeURIComponent(
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 128 128">
    <defs>
      <radialGradient id="gx" cx="50%" cy="50%" r="50%">
        <stop offset="0%" stop-color="rgb(128,128,128)" />
        <stop offset="62%" stop-color="rgb(128,128,128)" />
        <stop offset="86%" stop-color="rgb(210,128,128)" />
        <stop offset="100%" stop-color="rgb(46,128,128)" />
      </radialGradient>
      <radialGradient id="gy" cx="50%" cy="50%" r="50%">
        <stop offset="0%" stop-color="rgb(128,128,128)" />
        <stop offset="62%" stop-color="rgb(128,128,128)" />
        <stop offset="86%" stop-color="rgb(128,210,128)" />
        <stop offset="100%" stop-color="rgb(128,46,128)" />
      </radialGradient>
      <linearGradient id="lx" x1="0%" y1="0%" x2="100%" y2="0%">
        <stop offset="0%" stop-color="rgb(240,128,128)" />
        <stop offset="22%" stop-color="rgb(128,128,128)" />
        <stop offset="78%" stop-color="rgb(128,128,128)" />
        <stop offset="100%" stop-color="rgb(16,128,128)" />
      </linearGradient>
      <linearGradient id="ly" x1="0%" y1="0%" x2="0%" y2="100%">
        <stop offset="0%" stop-color="rgb(128,240,128)" />
        <stop offset="22%" stop-color="rgb(128,128,128)" />
        <stop offset="78%" stop-color="rgb(128,128,128)" />
        <stop offset="100%" stop-color="rgb(128,16,128)" />
      </linearGradient>
    </defs>
    <rect width="128" height="128" fill="rgb(128,128,128)" />
    <rect width="128" height="128" fill="url(#lx)" style="mix-blend-mode: hard-light;" opacity="0.7" />
    <rect width="128" height="128" fill="url(#ly)" style="mix-blend-mode: hard-light;" opacity="0.7" />
    <circle cx="64" cy="64" r="62" fill="url(#gx)" opacity="0.5" />
    <circle cx="64" cy="64" r="62" fill="url(#gy)" opacity="0.5" />
  </svg>`
);

const PILL_DISPLACEMENT_SVG = encodeURIComponent(
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 64" preserveAspectRatio="none">
    <defs>
      <linearGradient id="px" x1="0%" y1="0%" x2="100%" y2="0%">
        <stop offset="0%" stop-color="rgb(235,128,128)" />
        <stop offset="8%" stop-color="rgb(128,128,128)" />
        <stop offset="92%" stop-color="rgb(128,128,128)" />
        <stop offset="100%" stop-color="rgb(20,128,128)" />
      </linearGradient>
      <linearGradient id="py" x1="0%" y1="0%" x2="0%" y2="100%">
        <stop offset="0%" stop-color="rgb(128,235,128)" />
        <stop offset="26%" stop-color="rgb(128,128,128)" />
        <stop offset="74%" stop-color="rgb(128,128,128)" />
        <stop offset="100%" stop-color="rgb(128,20,128)" />
      </linearGradient>
    </defs>
    <rect width="256" height="64" fill="rgb(128,128,128)" />
    <rect width="256" height="64" fill="url(#px)" opacity="0.85" />
    <rect width="256" height="64" fill="url(#py)" opacity="0.85" />
  </svg>`
);

/**
 * Hidden global SVG filter definitions providing true Chromium optical glass
 * refraction with zero JavaScript per-frame cost.
 */
export function OpticalGlassDefs() {
  return (
    <svg
      aria-hidden="true"
      className="pointer-events-none fixed h-0 w-0 opacity-0"
      style={{ position: "fixed", width: 0, height: 0 }}
    >
      <defs>
        <filter
          id="ita-cursor-refract"
          x="-10%"
          y="-10%"
          width="120%"
          height="120%"
          colorInterpolationFilters="sRGB"
        >
          <feImage
            href={`data:image/svg+xml,${LENS_DISPLACEMENT_SVG}`}
            result="lensMap"
            x="0"
            y="0"
            width="100%"
            height="100%"
            preserveAspectRatio="none"
          />
          <feDisplacementMap
            in="SourceGraphic"
            in2="lensMap"
            scale="16"
            xChannelSelector="R"
            yChannelSelector="G"
            result="refracted"
          />
          <feColorMatrix
            in="refracted"
            type="saturate"
            values="1.25"
          />
        </filter>

        <filter
          id="ita-pill-refract"
          x="0%"
          y="0%"
          width="100%"
          height="100%"
          colorInterpolationFilters="sRGB"
        >
          <feImage
            href={`data:image/svg+xml,${PILL_DISPLACEMENT_SVG}`}
            result="pillMap"
            x="0"
            y="0"
            width="100%"
            height="100%"
            preserveAspectRatio="none"
          />
          <feDisplacementMap
            in="SourceGraphic"
            in2="pillMap"
            scale="10"
            xChannelSelector="R"
            yChannelSelector="G"
          />
        </filter>
      </defs>
    </svg>
  );
}

/**
 * Sculpted dark optical-glass ambient backdrop so liquid glass panels visibly
 * catch and refract luminous cyan, violet, and silver light at 60fps.
 */
export function OpticalBackdrop() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 -z-10 overflow-hidden bg-[#050508]"
    >
      {/* Subtle architectural optical grid */}
      <div
        className="absolute inset-0 opacity-[0.14]"
        style={{
          backgroundImage:
            "linear-gradient(to right, rgba(255,255,255,0.06) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.06) 1px, transparent 1px)",
          backgroundSize: "64px 64px",
        }}
      />

      {/* Luminous liquid-glass caustics (GPU-only drift) */}
      <div className="animate-caustic-a absolute -top-36 left-[12%] h-[520px] w-[520px] rounded-full bg-[radial-gradient(circle,rgba(56,189,248,0.18)_0%,rgba(99,102,241,0.08)_45%,transparent_72%)] blur-3xl" />
      <div className="animate-caustic-b absolute top-[24%] -right-24 h-[560px] w-[560px] rounded-full bg-[radial-gradient(circle,rgba(168,85,247,0.16)_0%,rgba(59,130,246,0.08)_48%,transparent_72%)] blur-3xl" />
      <div className="animate-caustic-a absolute bottom-[-140px] left-[28%] h-[480px] w-[640px] rounded-full bg-[radial-gradient(circle,rgba(129,140,248,0.12)_0%,rgba(56,189,248,0.06)_50%,transparent_75%)] blur-3xl" />

      {/* Optical glass curved light-ribbon artwork in top hero backdrop */}
      <svg
        viewBox="0 0 1440 720"
        fill="none"
        className="absolute left-1/2 top-0 w-[1440px] max-w-none -translate-x-1/2 opacity-40"
      >
        <defs>
          <linearGradient id="ribbon1" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="rgba(255,255,255,0.0)" />
            <stop offset="30%" stopColor="rgba(255,255,255,0.28)" />
            <stop offset="55%" stopColor="rgba(56,189,248,0.38)" />
            <stop offset="78%" stopColor="rgba(168,85,247,0.34)" />
            <stop offset="100%" stopColor="rgba(255,255,255,0.0)" />
          </linearGradient>
          <linearGradient id="ribbon2" x1="100%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="rgba(255,255,255,0.0)" />
            <stop offset="40%" stopColor="rgba(192,132,252,0.28)" />
            <stop offset="68%" stopColor="rgba(125,211,252,0.26)" />
            <stop offset="100%" stopColor="rgba(255,255,255,0.0)" />
          </linearGradient>
        </defs>
        <path
          d="M-80 420 C 260 120, 560 580, 920 220 C 1140 0, 1340 240, 1540 120"
          stroke="url(#ribbon1)"
          strokeWidth="1.5"
        />
        <path
          d="M-40 465 C 290 165, 580 615, 955 255 C 1170 40, 1360 275, 1560 155"
          stroke="url(#ribbon2)"
          strokeWidth="1"
          opacity="0.7"
        />
        <path
          d="M-120 380 C 220 90, 520 530, 880 185 C 1100 -30, 1320 205, 1520 90"
          stroke="url(#ribbon1)"
          strokeWidth="0.75"
          opacity="0.45"
        />
      </svg>
    </div>
  );
}

/**
 * Living Liquid-Glass Creature Cursor:
 * - Compact 22px organic liquid-glass orb + 2 trailing spring-physics droplets
 *   + directional "eye" sparkle core that looks where it swims.
 * - Distinct morph & animation per zone:
 *   - background: organic breathing liquid spirit + trailing droplets + click water ripple
 *   - button: magnetic lock + energized cyan-emerald halo + spinning star
 *   - title (h1/h2/h3): crystal optical magnifying lens refracting letters underneath
 *   - card / package: sleek liquid-glass micro-pill ("VIEW" / "PICK")
 *   - link: nimble luminous orbit ring
 *   - drag: vertical grabbing glass capsule while drag-scrolling
 *   - text: tiny subtle dot over inputs/textareas
 * - Auto-sleeps rAF when settled (0% JS CPU at rest); disabled on touch & reduced-motion.
 */
export function LiquidGlassCursor() {
  const headRef = useRef<HTMLDivElement>(null);
  const coreRef = useRef<HTMLDivElement>(null);
  const labelRef = useRef<HTMLSpanElement>(null);
  const tail1Ref = useRef<HTMLDivElement>(null);
  const tail2Ref = useRef<HTMLDivElement>(null);
  const auraRef = useRef<HTMLDivElement>(null);
  const rippleHostRef = useRef<HTMLDivElement>(null);
  const [enabled, setEnabled] = useState(false);

  useEffect(() => {
    const finePointer = window.matchMedia("(pointer: fine)").matches;
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!finePointer || reducedMotion) return;
    setEnabled(true);
  }, []);

  useEffect(() => {
    if (!enabled) return;

    document.documentElement.classList.add("has-liquid-cursor");

    type Zone =
      | "background"
      | "button"
      | "title"
      | "card"
      | "package"
      | "link"
      | "drag"
      | "text";

    let rawX = -120;
    let rawY = -120;
    let targetX = -120;
    let targetY = -120;
    let hx = -120;
    let hy = -120;
    let t1x = -120;
    let t1y = -120;
    let t2x = -120;
    let t2y = -120;

    let visible = false;
    let pressed = false;
    let zone: Zone = "background";
    let rafId: number | null = null;

    const spawnRipple = (x: number, y: number, currentZone: Zone) => {
      const host = rippleHostRef.current;
      if (!host) return;
      const ring = document.createElement("span");
      ring.className = `liquid-click-ripple ${
        currentZone === "button" ? "liquid-click-ripple--energy" : ""
      }`;
      ring.style.left = `${x}px`;
      ring.style.top = `${y}px`;
      host.appendChild(ring);
      window.setTimeout(() => {
        ring.remove();
      }, 560);
    };

    const detectZone = (x: number, y: number): { nextZone: Zone; magX: number; magY: number } => {
      if (document.documentElement.classList.contains("is-dragging-scroll")) {
        return { nextZone: "drag", magX: x, magY: y };
      }

      const el = document.elementFromPoint(x, y) as HTMLElement | null;
      if (!el) return { nextZone: "background", magX: x, magY: y };

      if (el.tagName === "IFRAME") {
        visible = false;
        return { nextZone: "background", magX: x, magY: y };
      }

      if (el.closest("input, textarea, select")) {
        return { nextZone: "text", magX: x, magY: y };
      }

      const btn = el.closest('button, a.btn-sheen, a.btn-liquid-glass, [data-cursor-zone="button"]') as HTMLElement | null;
      if (btn) {
        const rect = btn.getBoundingClientRect();
        const cx = rect.left + rect.width / 2;
        const cy = rect.top + rect.height / 2;
        // Subtle organic magnetic pull (18% toward button center)
        return {
          nextZone: "button",
          magX: x + (cx - x) * 0.18,
          magY: y + (cy - y) * 0.18,
        };
      }

      const explicitZoneEl = el.closest("[data-cursor-zone]") as HTMLElement | null;
      if (explicitZoneEl) {
        const z = explicitZoneEl.dataset.cursorZone;
        if (z === "card") return { nextZone: "card", magX: x, magY: y };
        if (z === "package") return { nextZone: "package", magX: x, magY: y };
      }

      if (el.closest("h1, h2, h3")) {
        return { nextZone: "title", magX: x, magY: y };
      }

      if (el.closest('a, [role="button"], [data-cursor="interactive"], label')) {
        return { nextZone: "link", magX: x, magY: y };
      }

      return { nextZone: "background", magX: x, magY: y };
    };

    const updateDOM = () => {
      rafId = null;
      const head = headRef.current;
      const core = coreRef.current;
      const label = labelRef.current;
      const tail1 = tail1Ref.current;
      const tail2 = tail2Ref.current;
      const aura = auraRef.current;
      if (!head || !core || !label || !tail1 || !tail2 || !aura) return;

      // Re-check drag state live in case DragToScroll toggled mid-drag
      if (document.documentElement.classList.contains("is-dragging-scroll")) {
        zone = "drag";
        targetX = rawX;
        targetY = rawY;
      }

      const dx = targetX - hx;
      const dy = targetY - hy;
      hx += dx * 0.28;
      hy += dy * 0.28;

      // Trailing living droplets follow the head with organic staggered spring lag
      const t1dx = hx - t1x;
      const t1dy = hy - t1y;
      t1x += t1dx * 0.2;
      t1y += t1dy * 0.2;

      const t2dx = t1x - t2x;
      const t2dy = t1y - t2y;
      t2x += t2dx * 0.14;
      t2y += t2dy * 0.14;

      const vx = dx * 0.28;
      const vy = dy * 0.28;
      const speed = Math.min(Math.hypot(vx, vy), 32);
      const angle = Math.atan2(vy, vx) * (180 / Math.PI);

      // Organic liquid swimming squash & stretch (disabled in pill/drag/title modes for crispness)
      const allowSwimStretch = zone === "background" || zone === "link";
      const stretchX = allowSwimStretch ? 1 + speed * 0.014 : 1;
      const stretchY = allowSwimStretch ? 1 - speed * 0.008 : 1;
      const pressScale = pressed ? 0.84 : 1;

      head.dataset.zone = zone;
      head.dataset.pressed = pressed ? "true" : "false";
      head.style.opacity = visible ? "1" : "0";
      head.style.transform = `translate3d(${hx}px, ${hy}px, 0) translate(-50%, -50%) rotate(${
        allowSwimStretch ? angle : 0
      }deg) scale(${pressScale * stretchX}, ${pressScale * stretchY}) rotate(${
        allowSwimStretch ? -angle : 0
      }deg)`;

      // Creature "eye/star core" subtly looks toward swim direction (max ±3px)
      const lookX = Math.max(-3, Math.min(3, vx * 0.35));
      const lookY = Math.max(-3, Math.min(3, vy * 0.35));
      core.style.transform = `translate3d(${lookX}px, ${lookY}px, 0)`;

      // Micro-label text for card/package pill morph
      if (zone === "card") {
        label.textContent = "VIEW";
      } else if (zone === "package") {
        label.textContent = "PICK";
      } else {
        label.textContent = "";
      }

      // Trailing liquid droplets only appear when swimming on background/link
      const showTails = visible && (zone === "background" || zone === "link");
      const tailSpeedOpacity = Math.min(1, 0.22 + speed * 0.08);
      tail1.style.opacity = showTails ? String(tailSpeedOpacity * 0.85) : "0";
      tail1.style.transform = `translate3d(${t1x}px, ${t1y}px, 0) translate(-50%, -50%) scale(${
        0.78 + Math.min(0.35, speed * 0.015)
      })`;

      tail2.style.opacity = showTails ? String(tailSpeedOpacity * 0.55) : "0";
      tail2.style.transform = `translate3d(${t2x}px, ${t2y}px, 0) translate(-50%, -50%) scale(${
        0.65 + Math.min(0.35, speed * 0.012)
      })`;

      // Soft bioluminescent aura follows behind
      aura.dataset.zone = zone;
      aura.style.opacity = visible
        ? zone === "button"
          ? "0.95"
          : zone === "title"
          ? "0.7"
          : zone === "text"
          ? "0.2"
          : "0.52"
        : "0";
      aura.style.transform = `translate3d(${t1x}px, ${t1y}px, 0) translate(-50%, -50%)`;

      const settled =
        Math.abs(dx) < 0.12 &&
        Math.abs(dy) < 0.12 &&
        Math.abs(t1dx) < 0.12 &&
        Math.abs(t1dy) < 0.12 &&
        Math.abs(t2dx) < 0.12 &&
        Math.abs(t2dy) < 0.12;

      if (!settled) {
        rafId = window.requestAnimationFrame(updateDOM);
      } else {
        hx = targetX;
        hy = targetY;
        t1x = hx;
        t1y = hy;
        t2x = hx;
        t2y = hy;
        head.style.transform = `translate3d(${hx}px, ${hy}px, 0) translate(-50%, -50%) scale(${pressScale})`;
        core.style.transform = "translate3d(0, 0, 0)";
        tail1.style.opacity = "0";
        tail2.style.opacity = "0";
        rafId = null;
      }
    };

    const scheduleFrame = () => {
      if (rafId === null) {
        rafId = window.requestAnimationFrame(updateDOM);
      }
    };

    const onPointerMove = (e: PointerEvent) => {
      if (e.pointerType === "touch") return;
      rawX = e.clientX;
      rawY = e.clientY;
      const topEl = document.elementFromPoint(rawX, rawY);
      if (topEl?.tagName === "IFRAME") {
        visible = false;
        scheduleFrame();
        return;
      }
      if (!visible) {
        hx = rawX;
        hy = rawY;
        t1x = rawX;
        t1y = rawY;
        t2x = rawX;
        t2y = rawY;
        visible = true;
      }
      const { nextZone, magX, magY } = detectZone(rawX, rawY);
      zone = nextZone;
      targetX = magX;
      targetY = magY;
      scheduleFrame();
    };

    const onPointerDown = (e: PointerEvent) => {
      if (e.pointerType === "touch") return;
      pressed = true;
      if (zone !== "text") {
        spawnRipple(e.clientX, e.clientY, zone);
      }
      scheduleFrame();
    };

    const onPointerUp = (e: PointerEvent) => {
      pressed = false;
      const { nextZone, magX, magY } = detectZone(e.clientX, e.clientY);
      zone = nextZone;
      targetX = magX;
      targetY = magY;
      scheduleFrame();
    };

    const onPointerLeave = () => {
      visible = false;
      scheduleFrame();
    };

    window.addEventListener("pointermove", onPointerMove, { passive: true });
    window.addEventListener("pointerdown", onPointerDown, { passive: true });
    window.addEventListener("pointerup", onPointerUp, { passive: true });
    window.addEventListener("blur", onPointerLeave);
    document.documentElement.addEventListener("mouseleave", onPointerLeave);

    return () => {
      document.documentElement.classList.remove("has-liquid-cursor");
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("pointerdown", onPointerDown);
      window.removeEventListener("pointerup", onPointerUp);
      window.removeEventListener("blur", onPointerLeave);
      document.documentElement.removeEventListener("mouseleave", onPointerLeave);
      if (rafId !== null) window.cancelAnimationFrame(rafId);
    };
  }, [enabled]);

  if (!enabled) return null;

  return (
    <>
      {/* Click water-ripple container */}
      <div
        ref={rippleHostRef}
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-[9996] overflow-hidden"
      />

      {/* Soft bioluminescent aura */}
      <div
        ref={auraRef}
        aria-hidden="true"
        data-zone="background"
        className="liquid-cursor-aura pointer-events-none fixed left-0 top-0 z-[9997] h-14 w-14 rounded-full opacity-0 transition-opacity duration-200"
      />

      {/* Trailing living liquid droplets (tail 2 & tail 1) */}
      <div
        ref={tail2Ref}
        aria-hidden="true"
        className="liquid-cursor-tail liquid-cursor-tail--2 pointer-events-none fixed left-0 top-0 z-[9998] h-1.5 w-1.5 rounded-full opacity-0"
      />
      <div
        ref={tail1Ref}
        aria-hidden="true"
        className="liquid-cursor-tail liquid-cursor-tail--1 pointer-events-none fixed left-0 top-0 z-[9998] h-2.5 w-2.5 rounded-full opacity-0"
      />

      {/* Main Living Liquid-Glass Creature Head */}
      <div
        ref={headRef}
        aria-hidden="true"
        data-zone="background"
        data-pressed="false"
        className="liquid-cursor-orb pointer-events-none fixed left-0 top-0 z-[9999] flex items-center justify-center opacity-0"
      >
        <span className="liquid-cursor-rim pointer-events-none absolute inset-0 rounded-[inherit]" />
        <span className="liquid-cursor-glint pointer-events-none absolute inset-[1.5px] rounded-[inherit]" />
        <span className="liquid-cursor-pulse-ring pointer-events-none absolute -inset-1.5 rounded-[inherit]" />

        {/* Directional living star core */}
        <div ref={coreRef} className="liquid-cursor-core relative z-10 flex items-center justify-center">
          <svg
            viewBox="0 0 24 24"
            className="liquid-cursor-spark h-2.5 w-2.5 text-white drop-shadow-[0_0_5px_rgba(255,255,255,0.95)]"
            fill="currentColor"
          >
            <path d="M12 2.5C12.7 7.6 16.4 11.3 21.5 12C16.4 12.7 12.7 16.4 12 21.5C11.3 16.4 7.6 12.7 2.5 12C7.6 11.3 11.3 7.6 12 2.5Z" />
          </svg>
        </div>

        {/* Dynamic pill micro-label (VIEW / PICK) */}
        <span
          ref={labelRef}
          className="liquid-cursor-label relative z-10 font-mono text-[9px] font-bold tracking-[0.16em] text-white"
        />

        {/* Drag indicator dots (visible only during drag-scroll) */}
        <span className="liquid-cursor-drag-arrows pointer-events-none absolute inset-0 flex flex-col items-center justify-between py-1 text-[8px] leading-none text-sky-200">
          <span>▲</span>
          <span>▼</span>
        </span>
      </div>
    </>
  );
}

/**
 * Click-and-hold drag-to-scroll with 60fps inertial glide:
 * - Works anywhere on the page (except inside text inputs/selects).
 * - Uses a 6px threshold so normal clicks on links/buttons still fire cleanly,
 *   while dragging over cards/links scrolls without triggering accidental navigation.
 * - Uses behavior:"instant" during active drag/inertia so CSS smooth-scroll never lags it.
 */
export function DragToScroll() {
  useEffect(() => {
    const finePointer = window.matchMedia("(pointer: fine)").matches;
    if (!finePointer) return;

    const ignoreSelector = "input, textarea, select, option, [data-no-drag]";

    let pointerDown = false;
    let isDragging = false;
    let suppressNextClick = false;
    let startY = 0;
    let lastY = 0;
    let lastTime = 0;
    let velocity = 0;
    let inertiaRaf: number | null = null;

    const stopInertia = () => {
      if (inertiaRaf !== null) {
        window.cancelAnimationFrame(inertiaRaf);
        inertiaRaf = null;
      }
      velocity = 0;
    };

    const runInertia = () => {
      if (Math.abs(velocity) < 0.35) {
        stopInertia();
        return;
      }
      window.scrollTo({
        top: window.scrollY - velocity,
        behavior: "instant" as ScrollBehavior,
      });
      velocity *= 0.92;
      inertiaRaf = window.requestAnimationFrame(runInertia);
    };

    const onPointerDown = (e: PointerEvent) => {
      if (e.pointerType !== "mouse" || e.button !== 0) return;
      const target = e.target as HTMLElement | null;
      if (target?.closest(ignoreSelector)) return;

      stopInertia();
      pointerDown = true;
      isDragging = false;
      suppressNextClick = false;
      startY = e.clientY;
      lastY = e.clientY;
      lastTime = performance.now();
      velocity = 0;
    };

    const onPointerMove = (e: PointerEvent) => {
      if (!pointerDown || e.pointerType !== "mouse") return;

      const totalDelta = Math.abs(e.clientY - startY);
      if (!isDragging && totalDelta > 6) {
        isDragging = true;
        suppressNextClick = true;
        document.documentElement.classList.add("is-dragging-scroll");
      }

      if (!isDragging) return;

      const now = performance.now();
      const dy = e.clientY - lastY;
      const dt = Math.max(now - lastTime, 8);

      window.scrollTo({
        top: window.scrollY - dy,
        behavior: "instant" as ScrollBehavior,
      });

      // Track smoothed velocity (px per 16ms frame) for natural release momentum
      const instantVelocity = (dy / dt) * 16;
      velocity = velocity * 0.45 + instantVelocity * 0.55;

      lastY = e.clientY;
      lastTime = now;
    };

    const endDrag = () => {
      if (!pointerDown) return;
      pointerDown = false;

      if (isDragging) {
        isDragging = false;
        document.documentElement.classList.remove("is-dragging-scroll");

        // Clamp max throw velocity and launch silky inertia
        velocity = Math.max(-48, Math.min(48, velocity));
        if (Math.abs(velocity) > 1.2) {
          inertiaRaf = window.requestAnimationFrame(runInertia);
        }

        // Clear click suppression on next tick in case no click fires
        window.setTimeout(() => {
          suppressNextClick = false;
        }, 50);
      }
    };

    const onClickCapture = (e: MouseEvent) => {
      if (suppressNextClick) {
        e.preventDefault();
        e.stopPropagation();
        suppressNextClick = false;
      }
    };

    const onWheel = () => {
      stopInertia();
    };

    const onDragStart = (e: DragEvent) => {
      const target = e.target as HTMLElement | null;
      if (!target?.closest(ignoreSelector)) {
        e.preventDefault();
      }
    };

    window.addEventListener("pointerdown", onPointerDown, { passive: true });
    window.addEventListener("pointermove", onPointerMove, { passive: true });
    window.addEventListener("pointerup", endDrag, { passive: true });
    window.addEventListener("pointercancel", endDrag, { passive: true });
    window.addEventListener("blur", endDrag);
    window.addEventListener("wheel", onWheel, { passive: true });
    window.addEventListener("click", onClickCapture, true);
    window.addEventListener("dragstart", onDragStart);

    return () => {
      stopInertia();
      document.documentElement.classList.remove("is-dragging-scroll");
      window.removeEventListener("pointerdown", onPointerDown);
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("pointerup", endDrag);
      window.removeEventListener("pointercancel", endDrag);
      window.removeEventListener("blur", endDrag);
      window.removeEventListener("wheel", onWheel);
      window.removeEventListener("click", onClickCapture, true);
      window.removeEventListener("dragstart", onDragStart);
    };
  }, []);

  return null;
}

/**
 * Floating Liquid Glass Scrollbar (zero React re-renders on scroll, 60fps):
 * - Replaces clunky native Windows scrollbar on desktop fine-pointer devices.
 * - Direct GPU transform positioning via rAF-coalesced scroll & ResizeObserver.
 * - Supports click-on-track jump and smooth thumb dragging.
 */
export function LiquidGlassScrollbar() {
  const trackRef = useRef<HTMLDivElement>(null);
  const thumbRef = useRef<HTMLDivElement>(null);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    const finePointer = window.matchMedia("(pointer: fine)").matches;
    if (!finePointer) return;
    setMounted(true);
  }, []);

  useEffect(() => {
    if (!mounted) return;
    const track = trackRef.current;
    const thumb = thumbRef.current;
    if (!track || !thumb) return;

    let rafId: number | null = null;
    let hideTimer: number | null = null;
    let isDraggingThumb = false;
    let dragStartY = 0;
    let dragStartScroll = 0;

    const syncThumb = () => {
      rafId = null;
      const docEl = document.documentElement;
      const scrollHeight = docEl.scrollHeight;
      const clientHeight = window.innerHeight;
      const maxScroll = Math.max(0, scrollHeight - clientHeight);

      if (maxScroll <= 4) {
        track.style.opacity = "0";
        track.style.pointerEvents = "none";
        return;
      }

      track.style.pointerEvents = "auto";
      const trackHeight = track.clientHeight;
      const thumbHeight = Math.max(
        42,
        Math.min(trackHeight * 0.45, (clientHeight / scrollHeight) * trackHeight)
      );
      const maxThumbTravel = Math.max(1, trackHeight - thumbHeight);
      const progress = Math.min(1, Math.max(0, window.scrollY / maxScroll));
      const thumbY = progress * maxThumbTravel;

      thumb.style.height = `${thumbHeight}px`;
      thumb.style.transform = `translate3d(-50%, ${thumbY}px, 0)`;
    };

    const scheduleSync = () => {
      if (rafId === null) {
        rafId = window.requestAnimationFrame(syncThumb);
      }
    };

    const pulseActive = () => {
      track.dataset.active = "true";
      if (hideTimer !== null) window.clearTimeout(hideTimer);
      hideTimer = window.setTimeout(() => {
        if (!isDraggingThumb) {
          track.dataset.active = "false";
        }
      }, 900);
    };

    const onScroll = () => {
      pulseActive();
      scheduleSync();
    };

    const onThumbPointerDown = (e: PointerEvent) => {
      if (e.button !== 0) return;
      e.preventDefault();
      e.stopPropagation();
      isDraggingThumb = true;
      track.dataset.active = "true";
      track.dataset.dragging = "true";
      dragStartY = e.clientY;
      dragStartScroll = window.scrollY;
      document.documentElement.classList.add("is-dragging-scroll");
      thumb.setPointerCapture(e.pointerId);
    };

    const onThumbPointerMove = (e: PointerEvent) => {
      if (!isDraggingThumb) return;
      const docEl = document.documentElement;
      const maxScroll = Math.max(1, docEl.scrollHeight - window.innerHeight);
      const trackHeight = track.clientHeight;
      const thumbHeight = thumb.clientHeight;
      const maxThumbTravel = Math.max(1, trackHeight - thumbHeight);
      const deltaY = e.clientY - dragStartY;
      const nextScroll = dragStartScroll + (deltaY / maxThumbTravel) * maxScroll;

      window.scrollTo({
        top: Math.max(0, Math.min(maxScroll, nextScroll)),
        behavior: "instant" as ScrollBehavior,
      });
    };

    const onThumbPointerUp = (e: PointerEvent) => {
      if (!isDraggingThumb) return;
      isDraggingThumb = false;
      track.dataset.dragging = "false";
      document.documentElement.classList.remove("is-dragging-scroll");
      if (thumb.hasPointerCapture(e.pointerId)) {
        thumb.releasePointerCapture(e.pointerId);
      }
      pulseActive();
    };

    const onTrackClick = (e: MouseEvent) => {
      if (e.target === thumb) return;
      const rect = track.getBoundingClientRect();
      const clickRatio = Math.min(1, Math.max(0, (e.clientY - rect.top) / rect.height));
      const maxScroll = Math.max(0, document.documentElement.scrollHeight - window.innerHeight);
      window.scrollTo({
        top: clickRatio * maxScroll,
        behavior: "smooth",
      });
    };

    const resizeObserver = new ResizeObserver(scheduleSync);
    resizeObserver.observe(document.documentElement);
    resizeObserver.observe(document.body);

    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", scheduleSync, { passive: true });
    thumb.addEventListener("pointerdown", onThumbPointerDown);
    thumb.addEventListener("pointermove", onThumbPointerMove);
    thumb.addEventListener("pointerup", onThumbPointerUp);
    thumb.addEventListener("pointercancel", onThumbPointerUp);
    track.addEventListener("click", onTrackClick);

    syncThumb();

    return () => {
      resizeObserver.disconnect();
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", scheduleSync);
      thumb.removeEventListener("pointerdown", onThumbPointerDown);
      thumb.removeEventListener("pointermove", onThumbPointerMove);
      thumb.removeEventListener("pointerup", onThumbPointerUp);
      thumb.removeEventListener("pointercancel", onThumbPointerUp);
      track.removeEventListener("click", onTrackClick);
      if (rafId !== null) window.cancelAnimationFrame(rafId);
      if (hideTimer !== null) window.clearTimeout(hideTimer);
    };
  }, [mounted]);

  if (!mounted) return null;

  return (
    <div
      ref={trackRef}
      data-no-drag="true"
      data-active="false"
      data-dragging="false"
      data-cursor="interactive"
      aria-hidden="true"
      className="liquid-scrollbar-track fixed right-2.5 top-24 bottom-6 z-40 hidden w-3 items-center justify-center rounded-full md:flex"
    >
      <div className="liquid-scrollbar-rail pointer-events-none h-full w-[5px] rounded-full transition-all duration-200" />
      <div
        ref={thumbRef}
        data-no-drag="true"
        data-cursor="interactive"
        className="liquid-scrollbar-thumb absolute left-1/2 top-0 w-[6px] rounded-full"
      />
    </div>
  );
}
