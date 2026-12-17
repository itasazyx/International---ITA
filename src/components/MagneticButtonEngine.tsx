"use client";

import { useEffect } from "react";

type MagZoneId =
  | "nav-buoy"
  | "hero-gravity"
  | "spotlight-orbit"
  | "gallery-crystal"
  | "package-titanium"
  | "faq-pendulum"
  | "contact-aurora"
  | "studio-precision"
  | "portal-vortex";

interface MagProfile {
  strengthX: number;
  strengthY: number;
  maxX: number;
  maxY: number;
  stiffness: number;
  damping: number;
  rotateDeg: number; // 2D Z-rotation based on X/Y offset
  tiltDeg: number; // 3D perspective tilt (rotateX/Y)
  curl: number; // Tangential orbital swirl factor
  innerMult: number; // Extra parallax multiplier for inner label/icon
  liftY: number; // Subtle vertical magnetic levitation on engage
  fieldPad: number; // Extra px halo around rest rect before releasing
}

/**
 * 9 Distinct Section Magnetic Profiles — zero copy-pasted feel!
 */
const PROFILES: Record<MagZoneId, MagProfile> = {
  // 1. Navbar: Smooth mercury buoyancy, crisp control, zero wobble
  "nav-buoy": {
    strengthX: 0.22,
    strengthY: 0.24,
    maxX: 9,
    maxY: 6,
    stiffness: 0.24,
    damping: 0.78,
    rotateDeg: 0,
    tiltDeg: 0,
    curl: 0,
    innerMult: 0.35,
    liftY: -1,
    fieldPad: 8,
  },
  // 2. Hero: Strong dual-layer gravity well + elastic spring rebound
  "hero-gravity": {
    strengthX: 0.36,
    strengthY: 0.38,
    maxX: 16,
    maxY: 12,
    stiffness: 0.19,
    damping: 0.66,
    rotateDeg: 2.6,
    tiltDeg: 0,
    curl: 0,
    innerMult: 0.55,
    liftY: -2,
    fieldPad: 16,
  },
  // 3. Spotlight Slider: Orbital tangential swirl pull
  "spotlight-orbit": {
    strengthX: 0.3,
    strengthY: 0.3,
    maxX: 13,
    maxY: 11,
    stiffness: 0.22,
    damping: 0.7,
    rotateDeg: 5.5,
    tiltDeg: 0,
    curl: 0.18,
    innerMult: 0.45,
    liftY: -1.5,
    fieldPad: 12,
  },
  // 4. Ready-Made Gallery: 3D Crystal facet tilt-magnet
  "gallery-crystal": {
    strengthX: 0.24,
    strengthY: 0.24,
    maxX: 11,
    maxY: 8,
    stiffness: 0.25,
    damping: 0.75,
    rotateDeg: 0,
    tiltDeg: 11,
    curl: 0,
    innerMult: 0.42,
    liftY: -1.5,
    fieldPad: 10,
  },
  // 5. Custom Build Packages: Heavy titanium viscous pull + counter-tilt
  "package-titanium": {
    strengthX: 0.32,
    strengthY: 0.3,
    maxX: 14,
    maxY: 10,
    stiffness: 0.14,
    damping: 0.72,
    rotateDeg: -1.8,
    tiltDeg: -8.5,
    curl: 0,
    innerMult: 0.62,
    liftY: -2.5,
    fieldPad: 14,
  },
  // 6. FAQ Section: Playful pendulum swing on FAQ arrow orbs
  "faq-pendulum": {
    strengthX: 0.44,
    strengthY: 0.44,
    maxX: 13,
    maxY: 12,
    stiffness: 0.21,
    damping: 0.6,
    rotateDeg: 13,
    tiltDeg: 0,
    curl: 0.14,
    innerMult: 0.35,
    liftY: 0,
    fieldPad: 18,
  },
  // 7. Contact & 3D Flip Form: Aurora horizontal-surge levitation
  "contact-aurora": {
    strengthX: 0.32,
    strengthY: 0.22,
    maxX: 14,
    maxY: 8,
    stiffness: 0.2,
    damping: 0.7,
    rotateDeg: 1.6,
    tiltDeg: 6.5,
    curl: 0,
    innerMult: 0.5,
    liftY: -2,
    fieldPad: 12,
  },
  // 8. Template Detail & Live Preview: Crisp CAD precision micro-detent
  "studio-precision": {
    strengthX: 0.24,
    strengthY: 0.24,
    maxX: 9,
    maxY: 7,
    stiffness: 0.32,
    damping: 0.82,
    rotateDeg: 0,
    tiltDeg: 5,
    curl: 0,
    innerMult: 0.32,
    liftY: -1,
    fieldPad: 8,
  },
  // 9. Auth (/login) & Client Portal (/portal): Soft violet vortex levitation
  "portal-vortex": {
    strengthX: 0.28,
    strengthY: 0.28,
    maxX: 12,
    maxY: 9,
    stiffness: 0.18,
    damping: 0.68,
    rotateDeg: 2.2,
    tiltDeg: 7.5,
    curl: 0.1,
    innerMult: 0.48,
    liftY: -2.2,
    fieldPad: 12,
  },
};

const TEXT_FX_TO_MAG_ZONE: Record<string, MagZoneId> = {
  "navbar-brand": "nav-buoy",
  "hero-prism": "hero-gravity",
  "spotlight-lens": "spotlight-orbit",
  "gallery-crystal": "gallery-crystal",
  "package-magnetic": "package-titanium",
  "process-telemetry": "studio-precision",
  "faq-ripple": "faq-pendulum",
  "contact-aurora": "contact-aurora",
  "detail-blueprint": "studio-precision",
  "portal-orbit": "portal-vortex",
  "footer-whisper": "nav-buoy",
};

interface SpringState {
  zone: MagZoneId;
  x: number;
  y: number;
  vx: number;
  vy: number;
  tx: number;
  ty: number;
  rot: number;
  vrot: number;
  trot: number;
  rx: number;
  ry: number;
  vrx: number;
  vry: number;
  trx: number;
  tryVal: number;
  active: boolean;
}

const MAGNETIC_SELECTOR = [
  "button:not([disabled]):not([data-no-magnetic='true'])",
  "a.btn-glass-hero-primary",
  "a.btn-glass-hero-secondary",
  "a.btn-glass-nav-cta",
  "a.btn-glass-back",
  "a.btn-glass-package",
  "a.btn-glass-package-featured",
  "a.btn-glass-tab",
  "a.btn-glass-card",
  "a.glass-nav-item",
  "[data-magnetic='true']",
].join(",");

function resolveMagZone(el: HTMLElement): MagZoneId {
  const explicit = el.closest<HTMLElement>("[data-mag-zone]")?.dataset.magZone as
    | MagZoneId
    | undefined;
  if (explicit && PROFILES[explicit]) return explicit;

  if (el.closest("header")) return "nav-buoy";

  const fx = el.closest<HTMLElement>("[data-text-fx]")?.dataset.textFx;
  if (fx && TEXT_FX_TO_MAG_ZONE[fx]) return TEXT_FX_TO_MAG_ZONE[fx];

  return "studio-precision";
}

function resolveTarget(raw: EventTarget | null): HTMLElement | null {
  if (!(raw instanceof Element)) return null;
  if (raw.closest("[data-no-magnetic='true'], .glass-select-menu")) return null;

  // FAQ full-width question row redirects magnetism cleanly to its circular arrow orb
  const faqBtn = raw.closest<HTMLElement>("[data-magnetic-orb-host='true']");
  if (faqBtn) {
    const orb = faqBtn.querySelector<HTMLElement>(".btn-glass-faq-orb");
    if (orb) return orb;
  }

  const candidate = raw.closest<HTMLElement>(MAGNETIC_SELECTOR);
  if (!candidate) return null;
  if (candidate.hasAttribute("disabled") || candidate.getAttribute("aria-disabled") === "true") {
    return null;
  }

  // Skip overly huge container buttons unless explicitly opted-in
  if (candidate.dataset.magnetic !== "true") {
    const r = candidate.getBoundingClientRect();
    if (r.width > 560 || r.height > 150 || r.width < 14 || r.height < 14) {
      return null;
    }
  }

  return candidate;
}

function clamp(v: number, min: number, max: number) {
  return Math.max(min, Math.min(max, v));
}

/**
 * Global zero-rerender 60fps Magnetic Physics Engine.
 * Drives independent CSS custom properties (--mag-x, --mag-y, --mag-rot, --mag-rx, --mag-ry,
 * --mag-ix, --mag-iy) so it layers cleanly on top of all existing CSS hover scales/zooms.
 * Automatically sleeps at 0% CPU when all springs are at rest.
 */
export function MagneticButtonEngine() {
  useEffect(() => {
    const finePointer = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!finePointer || reduced) return;

    const springs = new Map<HTMLElement, SpringState>();
    let hoveredEl: HTMLElement | null = null;
    let rafId: number | null = null;

    const getOrCreate = (el: HTMLElement): SpringState => {
      let st = springs.get(el);
      if (!st) {
        const zone = resolveMagZone(el);
        st = {
          zone,
          x: 0,
          y: 0,
          vx: 0,
          vy: 0,
          tx: 0,
          ty: 0,
          rot: 0,
          vrot: 0,
          trot: 0,
          rx: 0,
          ry: 0,
          vrx: 0,
          vry: 0,
          trx: 0,
          tryVal: 0,
          active: true,
        };
        springs.set(el, st);
        el.setAttribute("data-mag-active-zone", zone);
      }
      return st;
    };

    const releaseElement = (el: HTMLElement) => {
      const st = springs.get(el);
      if (!st) return;
      st.active = false;
      st.tx = 0;
      st.ty = 0;
      st.trot = 0;
      st.trx = 0;
      st.tryVal = 0;
      el.removeAttribute("data-mag-engaged");
    };

    const step = () => {
      rafId = null;
      let anyMoving = false;

      springs.forEach((st, el) => {
        if (!el.isConnected) {
          springs.delete(el);
          return;
        }

        const p = PROFILES[st.zone];

        // Critically / elastically damped spring integration
        st.vx = (st.vx + (st.tx - st.x) * p.stiffness) * p.damping;
        st.vy = (st.vy + (st.ty - st.y) * p.stiffness) * p.damping;
        st.x += st.vx;
        st.y += st.vy;

        st.vrot = (st.vrot + (st.trot - st.rot) * p.stiffness) * p.damping;
        st.rot += st.vrot;

        st.vrx = (st.vrx + (st.trx - st.rx) * p.stiffness) * p.damping;
        st.vry = (st.vry + (st.tryVal - st.ry) * p.stiffness) * p.damping;
        st.rx += st.vrx;
        st.ry += st.vry;

        const settled =
          !st.active &&
          Math.abs(st.x) < 0.04 &&
          Math.abs(st.y) < 0.04 &&
          Math.abs(st.vx) < 0.04 &&
          Math.abs(st.vy) < 0.04 &&
          Math.abs(st.rot) < 0.04 &&
          Math.abs(st.rx) < 0.05 &&
          Math.abs(st.ry) < 0.05;

        if (settled) {
          el.style.removeProperty("--mag-x");
          el.style.removeProperty("--mag-y");
          el.style.removeProperty("--mag-rot");
          el.style.removeProperty("--mag-rx");
          el.style.removeProperty("--mag-ry");
          el.style.removeProperty("--mag-ix");
          el.style.removeProperty("--mag-iy");
          el.style.removeProperty("--mag-sx");
          el.style.removeProperty("--mag-sy");
          el.removeAttribute("data-mag-engaged");
          el.removeAttribute("data-mag-active-zone");
          springs.delete(el);
          return;
        }

        anyMoving = true;
        el.style.setProperty("--mag-x", `${st.x.toFixed(2)}px`);
        el.style.setProperty("--mag-y", `${st.y.toFixed(2)}px`);
        if (p.rotateDeg !== 0) {
          el.style.setProperty("--mag-rot", `${st.rot.toFixed(2)}deg`);
        }
        if (p.tiltDeg !== 0) {
          el.style.setProperty("--mag-rx", `${st.rx.toFixed(2)}deg`);
          el.style.setProperty("--mag-ry", `${st.ry.toFixed(2)}deg`);
        }
        if (p.innerMult > 0) {
          el.style.setProperty("--mag-ix", `${(st.x * p.innerMult).toFixed(2)}px`);
          el.style.setProperty("--mag-iy", `${(st.y * p.innerMult).toFixed(2)}px`);
        }
        // Levitation glow shadow offset opposite pull direction
        el.style.setProperty("--mag-sx", `${(-st.x * 0.45).toFixed(1)}px`);
        el.style.setProperty("--mag-sy", `${(-st.y * 0.45 + 8).toFixed(1)}px`);
      });

      if (anyMoving) {
        rafId = window.requestAnimationFrame(step);
      }
    };

    const ensureRunning = () => {
      if (rafId === null) {
        rafId = window.requestAnimationFrame(step);
      }
    };

    const updateMagneticTarget = (el: HTMLElement, clientX: number, clientY: number) => {
      const st = getOrCreate(el);
      const p = PROFILES[st.zone];
      const rect = el.getBoundingClientRect();

      // Recover un-displaced rest center to guarantee zero jitter feedback!
      const restCx = rect.left + rect.width * 0.5 - st.x;
      const restCy = rect.top + rect.height * 0.5 - st.y;
      const halfW = Math.max(rect.width * 0.5, 16);
      const halfH = Math.max(rect.height * 0.5, 16);

      const dx = clientX - restCx;
      const dy = clientY - restCy;

      // Keep magnetic lock within rest bounds + field halo
      if (
        Math.abs(dx) > halfW + p.fieldPad ||
        Math.abs(dy) > halfH + p.fieldPad
      ) {
        releaseElement(el);
        if (hoveredEl === el) hoveredEl = null;
        ensureRunning();
        return;
      }

      const nx = clamp(dx / halfW, -1.2, 1.2);
      const ny = clamp(dy / halfH, -1.2, 1.2);

      // Optional orbital tangential curl for Spotlight / FAQ / Portal profiles
      const curlX = -dy * p.curl;
      const curlY = dx * p.curl;

      st.active = true;
      st.tx = clamp(dx * p.strengthX + curlX, -p.maxX, p.maxX);
      st.ty = clamp(dy * p.strengthY + curlY + p.liftY, -p.maxY, p.maxY);
      st.trot = p.rotateDeg ? clamp(nx * p.rotateDeg, -Math.abs(p.rotateDeg), Math.abs(p.rotateDeg)) : 0;
      st.trx = p.tiltDeg ? clamp(-ny * p.tiltDeg, -Math.abs(p.tiltDeg), Math.abs(p.tiltDeg)) : 0;
      st.tryVal = p.tiltDeg ? clamp(nx * p.tiltDeg, -Math.abs(p.tiltDeg), Math.abs(p.tiltDeg)) : 0;

      // Also feed cursor spotlight coordinates for glass sheen buttons
      el.style.setProperty("--bx", `${(clientX - rect.left).toFixed(1)}px`);
      el.style.setProperty("--by", `${(clientY - rect.top).toFixed(1)}px`);
      el.setAttribute("data-mag-engaged", "true");
      ensureRunning();
    };

    const onPointerMove = (e: PointerEvent) => {
      if (e.pointerType === "touch") return;
      const hit = resolveTarget(e.target);

      if (hit) {
        if (hoveredEl && hoveredEl !== hit) {
          releaseElement(hoveredEl);
        }
        hoveredEl = hit;
        updateMagneticTarget(hit, e.clientX, e.clientY);
      } else if (hoveredEl) {
        // Check if pointer is still inside the active button's magnetic halo
        updateMagneticTarget(hoveredEl, e.clientX, e.clientY);
      }
    };

    const onPointerDown = () => {
      if (hoveredEl) {
        // Tactile press compression nudge
        const st = springs.get(hoveredEl);
        if (st) {
          st.tx *= 0.45;
          st.ty *= 0.45;
          ensureRunning();
        }
      }
    };

    const releaseAll = () => {
      if (hoveredEl) {
        releaseElement(hoveredEl);
        hoveredEl = null;
      }
      springs.forEach((_st, el) => releaseElement(el));
      ensureRunning();
    };

    window.addEventListener("pointermove", onPointerMove, { passive: true });
    window.addEventListener("pointerdown", onPointerDown, { passive: true });
    window.addEventListener("blur", releaseAll);
    document.addEventListener("mouseleave", releaseAll);

    return () => {
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("pointerdown", onPointerDown);
      window.removeEventListener("blur", releaseAll);
      document.removeEventListener("mouseleave", releaseAll);
      if (rafId !== null) window.cancelAnimationFrame(rafId);
      springs.forEach((_st, el) => {
        el.style.removeProperty("--mag-x");
        el.style.removeProperty("--mag-y");
        el.style.removeProperty("--mag-rot");
        el.style.removeProperty("--mag-rx");
        el.style.removeProperty("--mag-ry");
        el.style.removeProperty("--mag-ix");
        el.style.removeProperty("--mag-iy");
        el.style.removeProperty("--mag-sx");
        el.style.removeProperty("--mag-sy");
        el.removeAttribute("data-mag-engaged");
        el.removeAttribute("data-mag-active-zone");
      });
      springs.clear();
    };
  }, []);

  return null;
}
