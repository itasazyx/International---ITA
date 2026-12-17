"use client";

import { useEffect, useRef, useState } from "react";
import * as THREE from "three";
import { OrbitControls } from "three/addons/controls/OrbitControls.js";
import {
  Box,
  Expand,
  Grid3X3,
  Layers,
  Pause,
  Play,
  RotateCcw,
  ZoomIn,
  ZoomOut,
} from "lucide-react";

export type ProceduralPreset =
  | "coretech"
  | "lumina"
  | "velox"
  | "kinetix"
  | "forge"
  | "pulse";

interface ProceduralPart {
  mesh: THREE.Mesh;
  basePos: THREE.Vector3;
  explodeVec: THREE.Vector3;
  name: string;
  triangles: number;
  spinSpeed?: { x?: number; y?: number; z?: number };
  origEmissive: THREE.Color;
  origEmissiveIntensity: number;
  tintWithAccent?: boolean;
}

function createStudioEnv(renderer: THREE.WebGLRenderer) {
  const pmrem = new THREE.PMREMGenerator(renderer);
  const envScene = new THREE.Scene();
  envScene.background = new THREE.Color(0x05060a);

  const panels: { pos: [number, number, number]; size: [number, number]; color: [number, number, number] }[] = [
    { pos: [0, 6.5, 0.2], size: [9, 2.8], color: [2.5, 2.6, 2.8] },
    { pos: [-6, 2.4, 2], size: [5.5, 1.5], color: [0.6, 1.4, 2.2] },
    { pos: [6, 2.4, -2], size: [5.5, 1.5], color: [1.8, 0.85, 2.2] },
    { pos: [0, 1.5, 6.5], size: [5, 1.2], color: [0.7, 0.8, 0.9] },
  ];

  for (const p of panels) {
    const mesh = new THREE.Mesh(
      new THREE.PlaneGeometry(p.size[0], p.size[1]),
      new THREE.MeshBasicMaterial({
        color: new THREE.Color(p.color[0], p.color[1], p.color[2]),
        side: THREE.DoubleSide,
      })
    );
    mesh.position.set(p.pos[0], p.pos[1], p.pos[2]);
    mesh.lookAt(0, 0.6, 0);
    envScene.add(mesh);
  }

  const rt = pmrem.fromScene(envScene, 0.14);
  envScene.traverse((obj) => {
    if (obj instanceof THREE.Mesh) {
      obj.geometry.dispose();
      (obj.material as THREE.Material).dispose();
    }
  });
  pmrem.dispose();
  return rt;
}

function countTris(geo: THREE.BufferGeometry) {
  return geo.index
    ? Math.round(geo.index.count / 3)
    : Math.round((geo.attributes.position?.count || 0) / 3);
}

function buildPresetScene(
  preset: ProceduralPreset,
  accentHex: string,
  group: THREE.Group
): ProceduralPart[] {
  const parts: ProceduralPart[] = [];
  const accent = new THREE.Color(accentHex);

  const addPart = (
    geo: THREE.BufferGeometry,
    mat: THREE.MeshStandardMaterial | THREE.MeshPhysicalMaterial,
    pos: [number, number, number],
    explodeVec: [number, number, number],
    name: string,
    opts?: {
      rot?: [number, number, number];
      spinSpeed?: { x?: number; y?: number; z?: number };
      tintWithAccent?: boolean;
    }
  ) => {
    const mesh = new THREE.Mesh(geo, mat);
    mesh.position.set(pos[0], pos[1], pos[2]);
    if (opts?.rot) mesh.rotation.set(opts.rot[0], opts.rot[1], opts.rot[2]);
    mesh.castShadow = true;
    mesh.receiveShadow = true;
    group.add(mesh);

    parts.push({
      mesh,
      basePos: mesh.position.clone(),
      explodeVec: new THREE.Vector3(explodeVec[0], explodeVec[1], explodeVec[2]),
      name,
      triangles: countTris(geo),
      spinSpeed: opts?.spinSpeed,
      origEmissive: mat.emissive.clone(),
      origEmissiveIntensity: mat.emissiveIntensity,
      tintWithAccent: opts?.tintWithAccent,
    });
  };

  /* ---------------------------------------------------------
     1. CORETECH — 4-Tier Optical Glass Server Stack
     --------------------------------------------------------- */
  if (preset === "coretech") {
    const tiers = [
      { label: "Layer 04 · NVMe Cold Vault", y: 0.25, col: 0x0f172a, glow: 0x3b82f6 },
      { label: "Layer 03 · Neural Cache Matrix", y: 0.85, col: 0x111827, glow: 0x6366f1 },
      { label: "Layer 02 · Distributed Compute", y: 1.45, col: 0x0e1726, glow: 0x22d3ee },
      { label: "Layer 01 · Global Edge Gateway", y: 2.05, col: 0x111c2d, glow: 0x34d399 },
    ];

    tiers.forEach((t, idx) => {
      const liftY = (idx - 1.5) * 0.62;
      // Frosted optical chassis slab
      addPart(
        new THREE.BoxGeometry(2.35, 0.22, 2.35),
        new THREE.MeshPhysicalMaterial({
          color: t.col,
          roughness: 0.16,
          metalness: 0.35,
          clearcoat: 1,
          clearcoatRoughness: 0.08,
          transparent: true,
          opacity: 0.88,
        }),
        [0, t.y, 0],
        [0, liftY, 0],
        t.label
      );

      // Glowing fiber-optic perimeter ring per tier
      addPart(
        new THREE.BoxGeometry(2.42, 0.045, 2.42),
        new THREE.MeshStandardMaterial({
          color: t.glow,
          emissive: t.glow,
          emissiveIntensity: 1.4,
          roughness: 0.2,
          metalness: 0.8,
        }),
        [0, t.y + 0.125, 0],
        [0, liftY + 0.18, 0],
        `Fiber Bus · Tier 0${4 - idx}`,
        { tintWithAccent: idx === 2 }
      );

      // Internal core processor block sitting on each tier
      addPart(
        new THREE.BoxGeometry(0.92, 0.14, 0.92),
        new THREE.MeshStandardMaterial({
          color: 0x1e293b,
          roughness: 0.25,
          metalness: 0.85,
          emissive: t.glow,
          emissiveIntensity: 0.25,
        }),
        [0, t.y + 0.19, 0],
        [0, liftY + 0.34, 0],
        `Silicon Node · 0${4 - idx}`
      );
    });

    // 4 Machined titanium corner structural rails
    const corners: [number, number][] = [
      [-1.12, -1.12],
      [1.12, -1.12],
      [-1.12, 1.12],
      [1.12, 1.12],
    ];
    corners.forEach(([cx, cz], i) => {
      addPart(
        new THREE.CylinderGeometry(0.055, 0.055, 2.25, 20),
        new THREE.MeshStandardMaterial({
          color: 0x94a3b8,
          roughness: 0.22,
          metalness: 0.92,
        }),
        [cx, 1.15, cz],
        [cx * 0.72, 0, cz * 0.72],
        `Titanium Bus Pillar #${i + 1}`
      );
    });

    // Central luminous optical data conduit
    addPart(
      new THREE.CylinderGeometry(0.14, 0.14, 2.35, 32),
      new THREE.MeshPhysicalMaterial({
        color: accent,
        emissive: accent,
        emissiveIntensity: 1.35,
        roughness: 0.1,
        metalness: 0.2,
        transparent: true,
        opacity: 0.78,
      }),
      [0, 1.15, 0],
      [0, 0.35, 0],
      "Central Fiber-Optic Spine",
      { tintWithAccent: true }
    );
  }

  /* ---------------------------------------------------------
     2. LUMINA FINTECH — Explodable Liquid-Glass & Titanium Metal Card
     --------------------------------------------------------- */
  if (preset === "lumina") {
    // Rear Obsidian Titanium Plate
    addPart(
      new THREE.BoxGeometry(3.15, 1.98, 0.055),
      new THREE.MeshPhysicalMaterial({
        color: 0x0b1110,
        roughness: 0.32,
        metalness: 0.88,
        clearcoat: 0.6,
      }),
      [0, 1.25, -0.05],
      [0, 0, -0.95],
      "Rear Titanium Chassis"
    );

    // Internal Copper/Emerald NFC Antenna Coil (2 nested rings)
    addPart(
      new THREE.TorusGeometry(0.58, 0.022, 16, 64),
      new THREE.MeshStandardMaterial({
        color: accent,
        emissive: accent,
        emissiveIntensity: 1.25,
        roughness: 0.2,
        metalness: 0.9,
      }),
      [0.45, 1.25, -0.005],
      [0.15, 0, -0.35],
      "NFC Contactless Antenna Coil",
      { tintWithAccent: true }
    );

    addPart(
      new THREE.TorusGeometry(0.42, 0.018, 16, 64),
      new THREE.MeshStandardMaterial({
        color: 0x38bdf8,
        emissive: 0x38bdf8,
        emissiveIntensity: 0.95,
        roughness: 0.2,
        metalness: 0.9,
      }),
      [0.45, 1.25, 0.005],
      [0.15, 0, -0.15],
      "Encrypted Secure Enclave Loop"
    );

    // Translucent Liquid-Glass Core Layer
    addPart(
      new THREE.BoxGeometry(3.2, 2.02, 0.065),
      new THREE.MeshPhysicalMaterial({
        color: accent,
        roughness: 0.08,
        metalness: 0.12,
        ior: 1.5,
        clearcoat: 1,
        clearcoatRoughness: 0.04,
        transparent: true,
        opacity: 0.42,
        emissive: accent,
        emissiveIntensity: 0.16,
      }),
      [0, 1.25, 0.03],
      [0, 0, 0.25],
      "Optical Liquid-Glass Core",
      { tintWithAccent: true }
    );

    // Front Brushed Satin Frame Bezel (4 precision rails)
    addPart(
      new THREE.BoxGeometry(3.22, 0.06, 0.04),
      new THREE.MeshStandardMaterial({ color: 0xe2e8f0, roughness: 0.22, metalness: 0.95 }),
      [0, 2.24, 0.07],
      [0, 0.4, 0.65],
      "Top Precision Bezel"
    );
    addPart(
      new THREE.BoxGeometry(3.22, 0.06, 0.04),
      new THREE.MeshStandardMaterial({ color: 0xe2e8f0, roughness: 0.22, metalness: 0.95 }),
      [0, 0.26, 0.07],
      [0, -0.35, 0.65],
      "Bottom Precision Bezel"
    );

    // 24K Gold EMV Smart Chip + Micro Pads
    addPart(
      new THREE.BoxGeometry(0.46, 0.36, 0.045),
      new THREE.MeshPhysicalMaterial({
        color: 0xfbbf24,
        roughness: 0.18,
        metalness: 0.96,
        clearcoat: 0.85,
      }),
      [-0.86, 1.38, 0.075],
      [-0.35, 0.12, 0.95],
      "24K Gold EMV Security Chip"
    );

    // Holographic Metallic Accent Strip
    addPart(
      new THREE.BoxGeometry(2.6, 0.12, 0.03),
      new THREE.MeshPhysicalMaterial({
        color: accent,
        emissive: accent,
        emissiveIntensity: 0.65,
        roughness: 0.15,
        metalness: 0.9,
      }),
      [0, 0.72, 0.075],
      [0, -0.15, 0.85],
      "Multi-Currency Ledger Strip",
      { tintWithAccent: true }
    );

    // Floating Secondary Glass Vault Card behind it
    addPart(
      new THREE.BoxGeometry(2.85, 1.78, 0.045),
      new THREE.MeshPhysicalMaterial({
        color: 0x0f172a,
        roughness: 0.14,
        metalness: 0.55,
        clearcoat: 1,
        transparent: true,
        opacity: 0.75,
      }),
      [0.35, 1.05, -0.36],
      [0.55, -0.2, -1.45],
      "Secondary Treasury Virtual Card",
      { rot: [0, -0.18, -0.08] }
    );
  }

  /* ---------------------------------------------------------
     3. VELOX AI — Neural Crystal Inference Core
     --------------------------------------------------------- */
  if (preset === "velox") {
    // Inner Luminous Tensor Octahedron
    addPart(
      new THREE.OctahedronGeometry(0.62, 0),
      new THREE.MeshPhysicalMaterial({
        color: accent,
        emissive: accent,
        emissiveIntensity: 1.4,
        roughness: 0.08,
        metalness: 0.25,
        clearcoat: 1,
        transparent: true,
        opacity: 0.9,
      }),
      [0, 1.35, 0],
      [0, 0.25, 0],
      "Tensor Inference Core",
      { spinSpeed: { y: 0.7, x: 0.25 }, tintWithAccent: true }
    );

    // 3 Concentric Gyroscopic Titanium Rings
    const ringConfigs: { r: number; tube: number; rot: [number, number, number]; spin: { x?: number; y?: number; z?: number }; label: string }[] = [
      { r: 1.05, tube: 0.032, rot: [0.4, 0, 0], spin: { x: 0.55, y: 0.35 }, label: "Attention Gyro Ring X" },
      { r: 1.32, tube: 0.028, rot: [1.1, 0.6, 0], spin: { y: -0.45, z: 0.35 }, label: "Transformer Gyro Ring Y" },
      { r: 1.58, tube: 0.024, rot: [0.2, 1.2, 0.8], spin: { x: -0.3, z: 0.5 }, label: "Edge Stream Gyro Ring Z" },
    ];
    ringConfigs.forEach((rc, i) => {
      addPart(
        new THREE.TorusGeometry(rc.r, rc.tube, 20, 96),
        new THREE.MeshStandardMaterial({
          color: i === 1 ? accent : 0xe2e8f0,
          emissive: i === 1 ? accent : 0x38bdf8,
          emissiveIntensity: i === 1 ? 0.75 : 0.22,
          roughness: 0.2,
          metalness: 0.92,
        }),
        [0, 1.35, 0],
        [0, (i - 1) * 0.55, 0],
        rc.label,
        { rot: rc.rot, spinSpeed: rc.spin, tintWithAccent: i === 1 }
      );
    });

    // 8 Orbiting Sapphire Inference Shards
    for (let i = 0; i < 8; i++) {
      const a = (i / 8) * Math.PI * 2;
      const rx = Math.cos(a) * 1.18;
      const rz = Math.sin(a) * 1.18;
      const ry = 1.35 + (i % 2 === 0 ? 0.32 : -0.32);
      addPart(
        new THREE.IcosahedronGeometry(0.16, 0),
        new THREE.MeshPhysicalMaterial({
          color: 0x0f172a,
          emissive: accent,
          emissiveIntensity: 0.55,
          roughness: 0.12,
          metalness: 0.75,
          clearcoat: 1,
        }),
        [rx, ry, rz],
        [rx * 0.85, (i % 2 === 0 ? 0.55 : -0.35), rz * 0.85],
        `GPU Compute Shard #0${i + 1}`,
        { spinSpeed: { y: 1.1 }, tintWithAccent: true }
      );
    }

    // Obsidian Studio Pedestal Ring
    addPart(
      new THREE.CylinderGeometry(0.95, 1.15, 0.14, 48),
      new THREE.MeshStandardMaterial({ color: 0x11131a, roughness: 0.35, metalness: 0.8 }),
      [0, 0.08, 0],
      [0, -0.25, 0],
      "Quantum Base Dock"
    );
  }

  /* ---------------------------------------------------------
     4. KINETIX STUDIO — Sculptural Liquid-Chrome Centerpiece
     --------------------------------------------------------- */
  if (preset === "kinetix") {
    // Central Liquid-Chrome TorusKnot Sculpture
    addPart(
      new THREE.TorusKnotGeometry(0.72, 0.22, 180, 32, 2, 3),
      new THREE.MeshPhysicalMaterial({
        color: accent,
        roughness: 0.06,
        metalness: 0.96,
        clearcoat: 1,
        clearcoatRoughness: 0.03,
        envMapIntensity: 1.5,
      }),
      [0, 1.45, 0],
      [0, 0.3, 0],
      "Liquid Chrome Ribbon Core",
      { spinSpeed: { y: 0.32, x: 0.12 }, tintWithAccent: true }
    );

    // 2 Optical Frosted Glass Aperture Discs
    addPart(
      new THREE.TorusGeometry(1.38, 0.045, 24, 96),
      new THREE.MeshPhysicalMaterial({
        color: 0xffffff,
        roughness: 0.08,
        metalness: 0.15,
        clearcoat: 1,
        transparent: true,
        opacity: 0.65,
      }),
      [0, 1.45, 0],
      [-0.75, 0.45, 0],
      "Optical Glass Halo A",
      { rot: [Math.PI / 3, 0.4, 0], spinSpeed: { z: 0.25 } }
    );

    addPart(
      new THREE.TorusGeometry(1.58, 0.03, 24, 96),
      new THREE.MeshPhysicalMaterial({
        color: 0xc084fc,
        emissive: 0xc084fc,
        emissiveIntensity: 0.35,
        roughness: 0.12,
        metalness: 0.85,
      }),
      [0, 1.45, 0],
      [0.75, -0.35, 0],
      "Prismatic Frame Ring B",
      { rot: [-Math.PI / 4, 0.6, 0.3], spinSpeed: { y: -0.28 } }
    );

    // 6 Floating Chrome Gallery Spheres
    for (let i = 0; i < 6; i++) {
      const a = (i / 6) * Math.PI * 2;
      const sx = Math.cos(a) * 1.45;
      const sz = Math.sin(a) * 1.45;
      addPart(
        new THREE.SphereGeometry(0.13, 32, 32),
        new THREE.MeshPhysicalMaterial({
          color: 0xfafafa,
          roughness: 0.05,
          metalness: 1,
          clearcoat: 1,
        }),
        [sx, 1.45 + Math.sin(a * 2) * 0.35, sz],
        [sx * 0.8, Math.sin(a * 2) * 0.65, sz * 0.8],
        `Chrome Satellite #0${i + 1}`
      );
    }

    // Minimalist Gallery Plinth
    addPart(
      new THREE.CylinderGeometry(1.0, 1.05, 0.18, 48),
      new THREE.MeshStandardMaterial({ color: 0x0d0d10, roughness: 0.4, metalness: 0.65 }),
      [0, 0.1, 0],
      [0, -0.3, 0],
      "Obsidian Exhibition Plinth"
    );
  }

  /* ---------------------------------------------------------
     5. FORGE DEV CLOUD — Global Edge Network Globe
     --------------------------------------------------------- */
  if (preset === "forge") {
    // Dark Obsidian Core Sphere
    addPart(
      new THREE.SphereGeometry(0.98, 48, 48),
      new THREE.MeshPhysicalMaterial({
        color: 0x070c17,
        roughness: 0.25,
        metalness: 0.72,
        clearcoat: 0.8,
      }),
      [0, 1.35, 0],
      [0, 0, 0],
      "Core Routing Planet"
    );

    // Outer Geodesic Wire Lattice
    addPart(
      new THREE.IcosahedronGeometry(1.12, 2),
      new THREE.MeshStandardMaterial({
        color: accent,
        emissive: accent,
        emissiveIntensity: 0.65,
        wireframe: true,
        roughness: 0.2,
      }),
      [0, 1.35, 0],
      [0, 0.35, 0],
      "Global Edge Mesh Grid",
      { spinSpeed: { y: 0.22 }, tintWithAccent: true }
    );

    // 3 Global Fiber Orbital Highways
    const orbits: [number, number, number][] = [
      [0.35, 0.2, 0],
      [-0.6, 0.8, 0.4],
      [1.1, -0.4, 0.6],
    ];
    orbits.forEach((rot, idx) => {
      addPart(
        new THREE.TorusGeometry(1.42 + idx * 0.12, 0.018, 16, 96),
        new THREE.MeshStandardMaterial({
          color: idx === 0 ? accent : 0xa855f7,
          emissive: idx === 0 ? accent : 0xa855f7,
          emissiveIntensity: 1.1,
        }),
        [0, 1.35, 0],
        [0, (idx - 1) * 0.45, 0],
        `Backbone Fiber Orbit #0${idx + 1}`,
        { rot, spinSpeed: { z: (idx % 2 === 0 ? 1 : -1) * 0.32 }, tintWithAccent: idx === 0 }
      );
    });

    // 10 Regional Edge PoP Beacons
    const regions = [
      "US-East (IAD)",
      "US-West (SFO)",
      "London (LHR)",
      "Frankfurt (FRA)",
      "Tokyo (NRT)",
      "Singapore (SIN)",
      "Sydney (SYD)",
      "Sao Paulo (GRU)",
      "Paris (CDG)",
      "Seoul (ICN)",
    ];
    regions.forEach((reg, idx) => {
      const phi = Math.acos(1 - (2 * (idx + 0.5)) / regions.length);
      const theta = Math.PI * (1 + Math.sqrt(5)) * idx;
      const r = 1.18;
      const x = r * Math.sin(phi) * Math.cos(theta);
      const y = 1.35 + r * Math.cos(phi);
      const z = r * Math.sin(phi) * Math.sin(theta);

      addPart(
        new THREE.SphereGeometry(0.085, 20, 20),
        new THREE.MeshStandardMaterial({
          color: 0xffffff,
          emissive: idx % 2 === 0 ? accent : 0x34d399,
          emissiveIntensity: 1.6,
        }),
        [x, y, z],
        [x * 0.85, (y - 1.35) * 0.85, z * 0.85],
        `Edge PoP · ${reg}`,
        { tintWithAccent: idx % 2 === 0 }
      );
    });
  }

  /* ---------------------------------------------------------
     6. PULSE LAUNCH — Optical Glass Prism & Spectrum Beam Assembly
     --------------------------------------------------------- */
  if (preset === "pulse") {
    // Central Optical Crystal Triangular Prism
    addPart(
      new THREE.CylinderGeometry(0.88, 0.88, 1.45, 3),
      new THREE.MeshPhysicalMaterial({
        color: 0xe0f2fe,
        emissive: accent,
        emissiveIntensity: 0.22,
        roughness: 0.04,
        metalness: 0.1,
        ior: 1.56,
        clearcoat: 1,
        clearcoatRoughness: 0.02,
        transparent: true,
        opacity: 0.62,
      }),
      [0, 1.35, 0],
      [0, 0.35, 0],
      "Optical Crystal Prism Core",
      { rot: [0, Math.PI / 6, Math.PI / 2], spinSpeed: { x: 0.25 }, tintWithAccent: true }
    );

    // 2 Machined Titanium End-Cap Cradles
    addPart(
      new THREE.CylinderGeometry(0.96, 0.96, 0.12, 3),
      new THREE.MeshStandardMaterial({ color: 0x94a3b8, roughness: 0.24, metalness: 0.92 }),
      [-0.82, 1.35, 0],
      [-1.15, 0.25, 0],
      "Left Titanium Prism Mount",
      { rot: [0, Math.PI / 6, Math.PI / 2] }
    );
    addPart(
      new THREE.CylinderGeometry(0.96, 0.96, 0.12, 3),
      new THREE.MeshStandardMaterial({ color: 0x94a3b8, roughness: 0.24, metalness: 0.92 }),
      [0.82, 1.35, 0],
      [1.15, 0.25, 0],
      "Right Titanium Prism Mount",
      { rot: [0, Math.PI / 6, Math.PI / 2] }
    );

    // 4 Refracted Spectrum Light Blades fanning outward
    const spectrumColors = [0x34d399, 0x38bdf8, 0x818cf8, 0xe879f9];
    spectrumColors.forEach((sc, idx) => {
      const zOff = (idx - 1.5) * 0.32;
      addPart(
        new THREE.BoxGeometry(2.4, 0.05, 0.2),
        new THREE.MeshStandardMaterial({
          color: sc,
          emissive: sc,
          emissiveIntensity: 1.5,
          transparent: true,
          opacity: 0.85,
        }),
        [0, 1.35 + (idx - 1.5) * 0.18, zOff],
        [0, (idx - 1.5) * 0.45, zOff * 1.4],
        `Refracted Spectrum Beam #0${idx + 1}`
      );
    });

    // Optical Focusing Ring & Base
    addPart(
      new THREE.TorusGeometry(1.48, 0.032, 20, 96),
      new THREE.MeshStandardMaterial({
        color: accent,
        emissive: accent,
        emissiveIntensity: 0.75,
        roughness: 0.18,
        metalness: 0.85,
      }),
      [0, 1.35, 0],
      [0, 0.75, 0],
      "Aperture Focusing Halo",
      { rot: [Math.PI / 2.2, 0, 0], tintWithAccent: true }
    );

    addPart(
      new THREE.CylinderGeometry(1.1, 1.25, 0.14, 48),
      new THREE.MeshStandardMaterial({ color: 0x0c0e12, roughness: 0.35, metalness: 0.8 }),
      [0, 0.08, 0],
      [0, -0.3, 0],
      "Optical Bench Pedestal"
    );
  }

  return parts;
}

export function Procedural3DViewer({
  preset,
  accentColor = "#38BDF8",
  title = "3D Interactive Assembly",
}: {
  preset: ProceduralPreset;
  accentColor?: string;
  title?: string;
}) {
  const mountRef = useRef<HTMLDivElement>(null);

  const [explode, setExplode] = useState(0);
  const [autoRotate, setAutoRotate] = useState(true);
  const [wireframe, setWireframe] = useState(false);
  const [stats, setStats] = useState({ parts: 0, triangles: 0 });
  const [selectedPart, setSelectedPart] = useState<{
    name: string;
    triangles: number;
  } | null>(null);

  const targetExplodeRef = useRef(0);
  const currentExplodeRef = useRef(0);
  const autoRotateRef = useRef(true);
  const wireframeRef = useRef(false);
  const accentColorRef = useRef(accentColor);
  const selectedMeshRef = useRef<THREE.Mesh | null>(null);
  const resetCameraFnRef = useRef<(() => void) | null>(null);
  const zoomFnRef = useRef<((factor: number) => void) | null>(null);

  useEffect(() => {
    targetExplodeRef.current = explode / 100;
  }, [explode]);

  useEffect(() => {
    autoRotateRef.current = autoRotate;
  }, [autoRotate]);

  useEffect(() => {
    wireframeRef.current = wireframe;
  }, [wireframe]);

  useEffect(() => {
    accentColorRef.current = accentColor;
  }, [accentColor]);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    let isVisible = true;
    let isDocumentVisible = !document.hidden;

    const width = container.clientWidth || 720;
    const height = container.clientHeight || 440;

    const renderer = new THREE.WebGLRenderer({
      antialias: true,
      alpha: true,
      powerPreference: "high-performance",
    });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setSize(width, height);
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.AgXToneMapping;
    renderer.toneMappingExposure = 1.02;
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFShadowMap;
    container.innerHTML = "";
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const envTarget = createStudioEnv(renderer);
    scene.environment = envTarget.texture;
    scene.environmentIntensity = 0.85;

    const camera = new THREE.PerspectiveCamera(34, width / height, 0.08, 120);
    const initialCamPos = new THREE.Vector3(4.1, 2.35, 4.6);
    const initialTarget = new THREE.Vector3(0, 1.25, 0);
    camera.position.copy(initialCamPos);

    const controls = new OrbitControls(camera, renderer.domElement);
    controls.target.copy(initialTarget);
    controls.enableDamping = true;
    controls.dampingFactor = 0.06;
    controls.enablePan = false;
    controls.enableZoom = true;
    controls.zoomSpeed = 1.4;
    controls.minDistance = 1.8;
    controls.maxDistance = 20;
    controls.maxPolarAngle = Math.PI * 0.54;
    controls.autoRotate = true;
    controls.autoRotateSpeed = 0.85;
    controls.update();

    resetCameraFnRef.current = () => {
      camera.position.copy(initialCamPos);
      controls.target.copy(initialTarget);
      controls.update();
      selectedMeshRef.current = null;
      setSelectedPart(null);
      setExplode(0);
    };

    zoomFnRef.current = (factor: number) => {
      const offset = new THREE.Vector3().subVectors(camera.position, controls.target);
      const nextLen = Math.max(
        controls.minDistance,
        Math.min(controls.maxDistance, offset.length() * factor)
      );
      offset.setLength(nextLen);
      camera.position.copy(controls.target).add(offset);
      controls.update();
    };

    // Lights
    scene.add(new THREE.HemisphereLight(0xdbeafe, 0x09090b, 0.5));
    const keyLight = new THREE.DirectionalLight(0xffffff, 1.5);
    keyLight.position.set(4.5, 6.5, 4.2);
    keyLight.castShadow = true;
    scene.add(keyLight);

    const rimLight = new THREE.PointLight(accentColorRef.current, 6.5, 14, 1.5);
    rimLight.position.set(-3.2, 2.8, -2.5);
    scene.add(rimLight);

    // Subtle Studio Floor & Ring
    const floorGeo = new THREE.CircleGeometry(5.5, 64);
    const floorMat = new THREE.MeshStandardMaterial({
      color: 0x080a0f,
      roughness: 0.78,
      metalness: 0.18,
    });
    const floor = new THREE.Mesh(floorGeo, floorMat);
    floor.rotation.x = -Math.PI / 2;
    floor.position.y = -0.02;
    floor.receiveShadow = true;
    scene.add(floor);

    const ringGeo = new THREE.RingGeometry(2.15, 2.19, 96);
    const ringMat = new THREE.MeshBasicMaterial({
      color: new THREE.Color(accentColorRef.current),
      transparent: true,
      opacity: 0.36,
      side: THREE.DoubleSide,
    });
    const ring = new THREE.Mesh(ringGeo, ringMat);
    ring.rotation.x = -Math.PI / 2;
    ring.position.y = -0.01;
    scene.add(ring);

    // Build Procedural Assembly
    const assemblyGroup = new THREE.Group();
    scene.add(assemblyGroup);
    const parts = buildPresetScene(preset, accentColorRef.current, assemblyGroup);

    const totalTris = parts.reduce((acc, p) => acc + p.triangles, 0);
    setStats({ parts: parts.length, triangles: totalTris });

    // Auto-frame cleanly
    const box = new THREE.Box3().setFromObject(assemblyGroup);
    const sphere = new THREE.Sphere();
    const center = new THREE.Vector3();
    box.getCenter(center);
    box.getBoundingSphere(sphere);
    const r = Math.max(1.3, sphere.radius);
    initialTarget.set(0, center.y, 0);
    initialCamPos.set(r * 2.1, center.y + r * 0.65, r * 2.35);
    camera.position.copy(initialCamPos);
    controls.target.copy(initialTarget);
    controls.update();

    // Raycaster for part click inspection
    const raycaster = new THREE.Raycaster();
    const pointerNdc = new THREE.Vector2();
    let downX = 0;
    let downY = 0;

    const onPointerDown = (e: PointerEvent) => {
      downX = e.clientX;
      downY = e.clientY;
    };

    const onPointerUp = (e: PointerEvent) => {
      if (Math.hypot(e.clientX - downX, e.clientY - downY) > 5) return;
      const rect = renderer.domElement.getBoundingClientRect();
      pointerNdc.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      pointerNdc.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;
      raycaster.setFromCamera(pointerNdc, camera);
      const hits = raycaster.intersectObjects(
        parts.map((p) => p.mesh),
        false
      );
      if (hits.length > 0) {
        const hitMesh = hits[0].object as THREE.Mesh;
        if (selectedMeshRef.current === hitMesh) {
          selectedMeshRef.current = null;
          setSelectedPart(null);
        } else {
          selectedMeshRef.current = hitMesh;
          const found = parts.find((p) => p.mesh === hitMesh);
          if (found) setSelectedPart({ name: found.name, triangles: found.triangles });
        }
      } else {
        selectedMeshRef.current = null;
        setSelectedPart(null);
      }
    };

    renderer.domElement.addEventListener("pointerdown", onPointerDown);
    renderer.domElement.addEventListener("pointerup", onPointerUp);

    const intersectionObserver = new IntersectionObserver(
      ([entry]) => {
        isVisible = entry.isIntersecting;
      },
      { threshold: 0.05 }
    );
    intersectionObserver.observe(container);

    const onVisibilityChange = () => {
      isDocumentVisible = !document.hidden;
    };
    document.addEventListener("visibilitychange", onVisibilityChange);

    const resizeObserver = new ResizeObserver(() => {
      const w = container.clientWidth;
      const h = container.clientHeight;
      if (w <= 0 || h <= 0) return;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    });
    resizeObserver.observe(container);

    const timer = new THREE.Timer();
    timer.connect(document);
    const scratchAccent = new THREE.Color();
    const scratchPos = new THREE.Vector3();
    let appliedWireframe = false;

    renderer.setAnimationLoop((ts) => {
      if (!isVisible || !isDocumentVisible) return;

      timer.update(ts);
      const dt = Math.min(timer.getDelta(), 0.05);

      controls.autoRotate = autoRotateRef.current;
      controls.update();

      scratchAccent.set(accentColorRef.current);
      rimLight.color.lerp(scratchAccent, Math.min(1, dt * 8));
      ringMat.color.lerp(scratchAccent, Math.min(1, dt * 8));

      currentExplodeRef.current +=
        (targetExplodeRef.current - currentExplodeRef.current) * Math.min(1, dt * 9);
      const expFactor = currentExplodeRef.current;

      const wantWireframe = wireframeRef.current;
      const wireframeChanged = wantWireframe !== appliedWireframe;
      if (wireframeChanged) appliedWireframe = wantWireframe;

      const selMesh = selectedMeshRef.current;

      for (let i = 0; i < parts.length; i++) {
        const p = parts[i];
        const isSelected = p.mesh === selMesh;
        const partFactor = expFactor + (isSelected ? 0.25 : 0);

        scratchPos.copy(p.basePos).addScaledVector(p.explodeVec, partFactor);
        p.mesh.position.lerp(scratchPos, Math.min(1, dt * 12));

        if (p.spinSpeed) {
          if (p.spinSpeed.x) p.mesh.rotation.x += p.spinSpeed.x * dt;
          if (p.spinSpeed.y) p.mesh.rotation.y += p.spinSpeed.y * dt;
          if (p.spinSpeed.z) p.mesh.rotation.z += p.spinSpeed.z * dt;
        }

        const mat = p.mesh.material as THREE.MeshStandardMaterial;
        if (wireframeChanged && p.name !== "Global Edge Mesh Grid") {
          mat.wireframe = wantWireframe;
        }
        if (p.tintWithAccent) {
          mat.color.lerp(scratchAccent, Math.min(1, dt * 8));
          mat.emissive.lerp(scratchAccent, Math.min(1, dt * 8));
        }
        if (isSelected) {
          mat.emissive.copy(scratchAccent);
          mat.emissiveIntensity = 1.1;
        } else if (!p.tintWithAccent) {
          mat.emissive.copy(p.origEmissive);
          mat.emissiveIntensity = p.origEmissiveIntensity;
        } else {
          mat.emissiveIntensity = p.origEmissiveIntensity;
        }
      }

      renderer.render(scene, camera);
    });

    return () => {
      resetCameraFnRef.current = null;
      zoomFnRef.current = null;
      renderer.setAnimationLoop(null);
      timer.dispose();
      controls.dispose();
      intersectionObserver.disconnect();
      resizeObserver.disconnect();
      document.removeEventListener("visibilitychange", onVisibilityChange);
      renderer.domElement.removeEventListener("pointerdown", onPointerDown);
      renderer.domElement.removeEventListener("pointerup", onPointerUp);

      for (const p of parts) {
        p.mesh.geometry.dispose();
        (p.mesh.material as THREE.Material).dispose();
      }
      floorGeo.dispose();
      floorMat.dispose();
      ringGeo.dispose();
      ringMat.dispose();
      envTarget.dispose();
      renderer.dispose();
    };
  }, [preset]);

  return (
    <div
      data-no-drag="true"
      className="relative overflow-hidden rounded-2xl border border-white/15 bg-[radial-gradient(ellipse_at_50%_38%,rgba(34,42,64,0.52)_0%,rgba(9,10,15,0.96)_62%,#050507_100%)]"
    >
      {/* Top HUD */}
      <div className="pointer-events-none absolute left-3 right-3 top-3 z-20 flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2 rounded-full border border-white/15 bg-black/65 px-3 py-1 backdrop-blur-md">
          <Box className="h-3.5 w-3.5 text-sky-400" />
          <span className="font-mono text-[10px] font-semibold uppercase tracking-wider text-white">
            {title}
          </span>
          <span className="font-mono text-[10px] text-emerald-300">
            · {stats.parts} Parts · {(stats.triangles / 1000).toFixed(1)}k Tris
          </span>
        </div>

        <div className="pointer-events-auto flex items-center gap-1.5">
          <button
            type="button"
            onClick={() => zoomFnRef.current?.(1.28)}
            data-cursor-zone="button"
            title="Zoom Out"
            className="btn-glass-tab flex h-8 w-8 items-center justify-center rounded-full text-zinc-200 hover:text-white"
          >
            <ZoomOut className="relative z-10 h-3.5 w-3.5" />
          </button>

          <button
            type="button"
            onClick={() => zoomFnRef.current?.(0.78)}
            data-cursor-zone="button"
            title="Zoom In"
            className="btn-glass-tab flex h-8 w-8 items-center justify-center rounded-full text-zinc-200 hover:text-white"
          >
            <ZoomIn className="relative z-10 h-3.5 w-3.5" />
          </button>

          <button
            type="button"
            onClick={() => setAutoRotate((v) => !v)}
            data-cursor-zone="button"
            title={autoRotate ? "Pause Spin" : "Auto Spin"}
            className="btn-glass-tab flex h-8 items-center gap-1 rounded-full px-2.5 text-[11px] font-medium text-zinc-200 hover:text-white"
          >
            {autoRotate ? (
              <Pause className="relative z-10 h-3 w-3" />
            ) : (
              <Play className="relative z-10 h-3 w-3" />
            )}
            <span className="relative z-10 hidden sm:inline">Spin</span>
          </button>

          <button
            type="button"
            onClick={() => setWireframe((v) => !v)}
            data-active={wireframe ? "true" : "false"}
            data-cursor-zone="button"
            title="Toggle Mesh Wireframe"
            className="btn-glass-tab flex h-8 items-center gap-1 rounded-full px-2.5 text-[11px] font-medium text-zinc-200 hover:text-white"
          >
            <Grid3X3 className="relative z-10 h-3 w-3" />
            <span className="relative z-10 hidden sm:inline">Mesh</span>
          </button>

          <button
            type="button"
            onClick={() => resetCameraFnRef.current?.()}
            data-cursor-zone="button"
            title="Reset Camera & Assemble"
            className="btn-glass-tab flex h-8 items-center gap-1 rounded-full px-2.5 text-[11px] font-medium text-zinc-200 hover:text-white"
          >
            <RotateCcw className="relative z-10 h-3 w-3" />
            <span className="relative z-10 hidden sm:inline">Reset</span>
          </button>
        </div>
      </div>

      {/* Selected Part Floating Telemetry Pill */}
      {selectedPart && (
        <div className="pointer-events-none absolute left-3 top-14 z-20 rounded-xl border border-sky-400/35 bg-black/75 px-3 py-2 backdrop-blur-md">
          <p className="font-mono text-[10px] uppercase tracking-wider text-sky-300">
            Inspected Module (Click again to dock)
          </p>
          <p className="text-xs font-semibold text-white">
            {selectedPart.name}{" "}
            <span className="font-mono text-[11px] font-normal text-zinc-400">
              · {selectedPart.triangles.toLocaleString()} tris
            </span>
          </p>
        </div>
      )}

      <div
        ref={mountRef}
        data-no-drag="true"
        className="relative h-[360px] w-full cursor-grab active:cursor-grabbing sm:h-[440px]"
      />

      {/* Bottom Exploded Dissection Bar */}
      <div className="relative z-20 flex flex-wrap items-center justify-between gap-3 border-t border-white/10 bg-black/65 px-4 py-3 backdrop-blur-md">
        <div className="flex flex-1 items-center gap-3">
          <span className="inline-flex shrink-0 items-center gap-1.5 font-mono text-[11px] font-semibold text-sky-300">
            <Layers className="h-3.5 w-3.5" />
            DISSECT / EXPLODE
          </span>

          <input
            type="range"
            min={0}
            max={100}
            value={explode}
            onChange={(e) => setExplode(Number(e.target.value))}
            aria-label="Explode 3D assembly"
            className="h-1.5 w-full max-w-[260px] accent-sky-400"
          />

          <span className="w-10 font-mono text-xs font-semibold text-white">
            {explode}%
          </span>
        </div>

        <button
          type="button"
          onClick={() => setExplode((v) => (v > 50 ? 0 : 100))}
          data-cursor-zone="button"
          className="btn-glass-card inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-semibold text-white"
        >
          <Expand className="relative z-10 h-3.5 w-3.5 text-sky-300" />
          <span className="relative z-10">
            {explode > 50 ? "Assemble" : "Explode Parts"}
          </span>
        </button>
      </div>
    </div>
  );
}
