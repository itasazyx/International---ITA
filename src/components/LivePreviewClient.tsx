"use client";

import { useMemo, useState } from "react";
import dynamic from "next/dynamic";
import {
  ArrowLeft,
  ArrowRight,
  Check,
  Copy,
  ExternalLink,
  Gauge,
  Globe,
  Layers,
  Monitor,
  Palette,
  ShieldCheck,
  ShoppingBag,
  Smartphone,
  Sparkles,
  Tablet,
  Terminal,
  Zap,
} from "lucide-react";
import type { TemplateItem } from "@/data/templates";
import type { PartFinishOverride } from "./Model3DViewer";
import { GlassActionLink } from "./GlassControls";
import { Reveal } from "./MotionPrimitives";

const Model3DViewer = dynamic(
  () => import("./Model3DViewer").then((m) => m.Model3DViewer),
  {
    ssr: false,
    loading: () => (
      <div className="flex h-[420px] w-full items-center justify-center rounded-2xl border border-white/15 bg-black/60">
        <span className="font-mono text-xs text-zinc-400">
          Initializing Three.js r187 Studio...
        </span>
      </div>
    ),
  }
);

const Procedural3DViewer = dynamic(
  () => import("./Procedural3DViewer").then((m) => m.Procedural3DViewer),
  {
    ssr: false,
    loading: () => (
      <div className="flex h-[420px] w-full items-center justify-center rounded-2xl border border-white/15 bg-black/60">
        <span className="font-mono text-xs text-zinc-400">
          Initializing 3D Assembly...
        </span>
      </div>
    ),
  }
);

type Viewport = "desktop" | "tablet" | "mobile";

/* =========================================================
   FLAGSHIP LIVE DEMO 1: VELOX AI SAAS PLATFORM
   ========================================================= */
function VeloxAiLiveDemo() {
  const [model, setModel] = useState<"flash" | "4o" | "reason">("4o");
  const [lang, setLang] = useState<"ts" | "py" | "curl">("ts");
  const [annual, setAnnual] = useState(true);
  const [copied, setCopied] = useState(false);

  const models = {
    flash: { name: "Velox-Flash", latency: "5ms", tps: "620 tok/s", price: "$0.10 / 1M", hex: "#34D399" },
    "4o": { name: "Velox-4o", latency: "12ms", tps: "310 tok/s", price: "$0.45 / 1M", hex: "#38BDF8" },
    reason: { name: "Velox-Reason", latency: "28ms", tps: "185 tok/s", price: "$1.20 / 1M", hex: "#A855F7" },
  };

  const snippets = {
    ts: `import { Velox } from "@velox/sdk";\nconst ai = new Velox({ model: "${models[model].name}" });\nconst res = await ai.stream("Generate checkout architecture");`,
    py: `from velox import Velox\nai = Velox(model="${models[model].name}")\nfor chunk in ai.stream("Generate checkout architecture"):\n    print(chunk.text)`,
    curl: `curl https://api.velox.ai/v1/stream \\\n  -H "Authorization: Bearer $VELOX_KEY" \\\n  -d '{"model":"${models[model].name}","stream":true}'`,
  };

  const plans = [
    { name: "Starter", mo: 29, yr: 23, quota: "25M tokens / mo" },
    { name: "Scale", mo: 99, yr: 79, quota: "150M tokens / mo", hot: true },
    { name: "Enterprise", mo: 299, yr: 239, quota: "Dedicated GPU Cluster" },
  ];

  const activeModel = models[model];

  return (
    <div className="min-h-[680px] bg-gradient-to-b from-[#060913] via-[#090d1b] to-[#05060b] p-6 text-white sm:p-10">
      {/* Mini demo nav */}
      <div className="flex items-center justify-between border-b border-white/10 pb-4">
        <div className="flex items-center gap-2">
          <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-sky-400 font-mono text-xs font-bold text-black">
            VX
          </span>
          <span className="font-semibold tracking-tight">VELOX AI</span>
        </div>
        <span className="rounded-full border border-emerald-400/30 bg-emerald-400/10 px-2.5 py-0.5 font-mono text-[10px] text-emerald-300">
          ● ALL 38 EDGE REGIONS ONLINE
        </span>
      </div>

      {/* Hero + Real 3D Neural Crystal Core + Interactive Model Switcher */}
      <div className="mt-7 grid grid-cols-1 items-start gap-8 lg:grid-cols-12">
        <div className="lg:col-span-7">
          <Procedural3DViewer
            preset="velox"
            accentColor={activeModel.hex}
            title={`VELOX ${activeModel.name.toUpperCase()} · 3D CORE`}
          />
        </div>

        <div className="lg:col-span-5">
          <p className="font-mono text-xs uppercase tracking-widest text-sky-400">
            Zero-Latency Inference Cloud
          </p>
          <h2 className="mt-2 text-2xl font-bold tracking-tight sm:text-3xl">
            Ship Production AI 10x Faster.
          </h2>
          <p className="mt-2 text-xs leading-relaxed text-zinc-400">
            Switch models to shift the live 3D neural core, throughput metrics, and SDK code.
          </p>

          <div className="mt-4 flex flex-wrap gap-2">
            {(["flash", "4o", "reason"] as const).map((m) => (
              <button
                key={m}
                type="button"
                onClick={() => setModel(m)}
                data-cursor-zone="button"
                className={`rounded-full px-3.5 py-1.5 font-mono text-xs font-semibold transition ${
                  model === m
                    ? "bg-sky-400 text-black shadow-[0_0_20px_rgba(56,189,248,0.5)]"
                    : "border border-white/15 bg-white/5 text-zinc-300 hover:text-white"
                }`}
              >
                {models[m].name}
              </button>
            ))}
          </div>

          <div className="mt-4 grid grid-cols-3 gap-2">
            <div className="rounded-xl border border-white/10 bg-white/[0.04] p-2.5">
              <p className="font-mono text-[9px] text-zinc-400">LATENCY</p>
              <p className="mt-1 font-mono text-base font-bold text-sky-300">
                {activeModel.latency}
              </p>
            </div>
            <div className="rounded-xl border border-white/10 bg-white/[0.04] p-2.5">
              <p className="font-mono text-[9px] text-zinc-400">SPEED</p>
              <p className="mt-1 font-mono text-base font-bold text-emerald-300">
                {activeModel.tps}
              </p>
            </div>
            <div className="rounded-xl border border-white/10 bg-white/[0.04] p-2.5">
              <p className="font-mono text-[9px] text-zinc-400">COST</p>
              <p className="mt-1 font-mono text-xs font-bold text-white">
                {activeModel.price}
              </p>
            </div>
          </div>

          {/* Interactive Code Card */}
          <div className="mt-4 rounded-2xl border border-sky-400/25 bg-black/60 p-4">
            <div className="flex items-center justify-between border-b border-white/10 pb-2.5">
              <div className="flex items-center gap-1.5">
                <Terminal className="h-3.5 w-3.5 text-sky-400" />
                {(["ts", "py", "curl"] as const).map((l) => (
                  <button
                    key={l}
                    type="button"
                    onClick={() => setLang(l)}
                    data-cursor-zone="button"
                    className={`rounded-md px-2 py-0.5 font-mono text-[11px] uppercase transition ${
                      lang === l
                        ? "bg-sky-400/20 text-sky-200"
                        : "text-zinc-400 hover:text-white"
                    }`}
                  >
                    {l}
                  </button>
                ))}
              </div>
              <button
                type="button"
                onClick={() => {
                  navigator.clipboard?.writeText(snippets[lang]);
                  setCopied(true);
                  window.setTimeout(() => setCopied(false), 1400);
                }}
                data-cursor-zone="button"
                className="inline-flex items-center gap-1 rounded-md border border-white/15 px-2 py-0.5 font-mono text-[10px] text-zinc-300 hover:text-white"
              >
                <Copy className="h-3 w-3" />
                {copied ? "COPIED" : "COPY"}
              </button>
            </div>
            <pre className="mt-2.5 overflow-x-auto font-mono text-[11px] leading-relaxed text-sky-100">
              {snippets[lang]}
            </pre>
          </div>
        </div>
      </div>

      {/* Interactive Pricing Switcher */}
      <div className="mt-10 border-t border-white/10 pt-8">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <h3 className="text-lg font-bold">Live Pricing Switcher</h3>
          <div className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 p-1">
            <button
              type="button"
              onClick={() => setAnnual(false)}
              data-cursor-zone="button"
              className={`rounded-full px-3 py-1 text-xs font-semibold transition ${
                !annual ? "bg-white text-black" : "text-zinc-300"
              }`}
            >
              Monthly
            </button>
            <button
              type="button"
              onClick={() => setAnnual(true)}
              data-cursor-zone="button"
              className={`rounded-full px-3 py-1 text-xs font-semibold transition ${
                annual ? "bg-sky-400 text-black" : "text-zinc-300"
              }`}
            >
              Annual (-20%)
            </button>
          </div>
        </div>

        <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-3">
          {plans.map((p) => (
            <div
              key={p.name}
              className={`rounded-2xl border p-4 ${
                p.hot
                  ? "border-sky-400/50 bg-sky-400/10"
                  : "border-white/10 bg-white/[0.03]"
              }`}
            >
              <div className="flex items-center justify-between">
                <span className="text-sm font-semibold">{p.name}</span>
                {p.hot && (
                  <span className="rounded-full bg-sky-400/20 px-2 py-0.5 font-mono text-[10px] text-sky-200">
                    POPULAR
                  </span>
                )}
              </div>
              <p className="mt-2 font-mono text-2xl font-bold">
                ${annual ? p.yr : p.mo}
                <span className="text-xs font-normal text-zinc-400"> /mo</span>
              </p>
              <p className="mt-1 text-xs text-zinc-400">{p.quota}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

/* =========================================================
   FLAGSHIP LIVE DEMO 2: APEX R-900 REAL 3D SHOWROOM + 61-PART DISSECTION
   ========================================================= */
function ApexShowroomLiveDemo() {
  const [colorIdx, setColorIdx] = useState(0);
  const [trim, setTrim] = useState<"street" | "track" | "apex">("apex");

  const colors = [
    { name: "Apex Burnt Orange", hex: "#FB923C" },
    { name: "Volt Arctic Cyan", hex: "#38BDF8" },
    { name: "Hyper Violet Carbon", hex: "#C084FC" },
    { name: "Stealth Titanium", hex: "#E4E4E7" },
  ];

  const trims = {
    street: { label: "Street GT", hp: 640, zero100: "3.2s", top: "310 km/h", price: "$148,000", pct: 72 },
    track: { label: "Track RS", hp: 780, zero100: "2.8s", top: "338 km/h", price: "$189,000", pct: 86 },
    apex: { label: "Apex R-900", hp: 920, zero100: "2.4s", top: "365 km/h", price: "$245,000", pct: 100 },
  };

  const activeColor = colors[colorIdx];
  const activeTrim = trims[trim];

  return (
    <div className="min-h-[680px] bg-gradient-to-b from-[#0b0909] via-[#100d0c] to-[#060608] p-6 text-white sm:p-10">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 pb-4">
        <span className="font-mono text-sm font-bold tracking-[0.22em]">APEX MOTORS</span>
        <span
          className="rounded-full border px-3 py-0.5 font-mono text-[10px] font-semibold"
          style={{ borderColor: `${activeColor.hex}66`, color: activeColor.hex }}
        >
          REAL-TIME 3D STUDIO · {activeTrim.label.toUpperCase()}
        </span>
      </div>

      <div className="mt-7 grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
        {/* Real Three.js r187 360° + 61-Part Exploded Dissection Stage */}
        <div className="lg:col-span-7">
          <Model3DViewer
            modelUrl="/models/apex-r900.glb"
            accentColor={activeColor.hex}
            title="APEX R-900 · 3D"
            glassParts={["tripo_part_51"]}
          />
        </div>

        {/* Interactive Studio Lighting & Trim Controls */}
        <div className="space-y-6 lg:col-span-5">
          <div>
            <p className="font-mono text-[11px] uppercase tracking-widest text-zinc-400">
              1. Studio Rim Lighting
            </p>
            <div className="mt-2.5 flex items-center gap-3">
              {colors.map((c, idx) => (
                <button
                  key={c.name}
                  type="button"
                  onClick={() => setColorIdx(idx)}
                  aria-label={c.name}
                  data-cursor-zone="button"
                  className={`h-9 w-9 rounded-full border-2 transition-transform hover:scale-110 ${
                    colorIdx === idx ? "scale-110 border-white shadow-lg" : "border-white/20"
                  }`}
                  style={{ backgroundColor: c.hex }}
                />
              ))}
            </div>
            <p className="mt-2 font-mono text-[11px] text-zinc-400">
              Active Rig: <span style={{ color: activeColor.hex }}>{activeColor.name}</span>
            </p>
          </div>

          <div>
            <p className="font-mono text-[11px] uppercase tracking-widest text-zinc-400">
              2. Performance Trim
            </p>
            <div className="mt-2.5 grid grid-cols-3 gap-2">
              {(["street", "track", "apex"] as const).map((t) => (
                <button
                  key={t}
                  type="button"
                  onClick={() => setTrim(t)}
                  data-cursor-zone="button"
                  className={`rounded-xl border px-2.5 py-2 text-xs font-semibold transition ${
                    trim === t
                      ? "border-white bg-white text-black"
                      : "border-white/15 bg-white/5 text-zinc-300 hover:text-white"
                  }`}
                >
                  {trims[t].label}
                </button>
              ))}
            </div>
          </div>

          {/* Live Telemetry Readout */}
          <div className="rounded-2xl border border-white/12 bg-white/[0.04] p-4">
            <div className="flex items-center justify-between text-xs text-zinc-400">
              <span className="inline-flex items-center gap-1.5 font-mono">
                <Gauge className="h-3.5 w-3.5" style={{ color: activeColor.hex }} />
                LIVE TELEMETRY
              </span>
              <span className="font-mono font-bold text-white">{activeTrim.price}</span>
            </div>

            <div className="mt-4 grid grid-cols-3 gap-3">
              <div>
                <p className="font-mono text-[10px] text-zinc-400">OUTPUT</p>
                <p className="font-mono text-lg font-bold text-white">{activeTrim.hp} HP</p>
              </div>
              <div>
                <p className="font-mono text-[10px] text-zinc-400">0–100 KM/H</p>
                <p className="font-mono text-lg font-bold" style={{ color: activeColor.hex }}>
                  {activeTrim.zero100}
                </p>
              </div>
              <div>
                <p className="font-mono text-[10px] text-zinc-400">TOP SPEED</p>
                <p className="font-mono text-lg font-bold text-white">{activeTrim.top}</p>
              </div>
            </div>

            <div className="mt-4 h-1.5 w-full overflow-hidden rounded-full bg-white/10">
              <div
                className="h-full rounded-full transition-all duration-500"
                style={{
                  width: `${activeTrim.pct}%`,
                  backgroundColor: activeColor.hex,
                }}
              />
            </div>
          </div>

          <p className="text-xs leading-relaxed text-zinc-400">
            Drag directly on the car to rotate 360°, scroll to zoom, pull{" "}
            <strong className="text-sky-300">Dissect / Explode</strong> to separate all 61 body
            &amp; wheel assemblies, or click any component to inspect it.
          </p>
        </div>
      </div>
    </div>
  );
}

/* =========================================================
   FLAGSHIP LIVE DEMO 3: LUMINA FINTECH VAULT
   ========================================================= */
function LuminaFintechLiveDemo() {
  const [balanceK, setBalanceK] = useState(500);
  const [currency, setCurrency] = useState<"USD" | "EUR" | "GBP">("USD");

  const rates = {
    USD: { symbol: "$", apy: 0.049, mult: 1, hex: "#10B981" },
    EUR: { symbol: "€", apy: 0.042, mult: 0.92, hex: "#38BDF8" },
    GBP: { symbol: "£", apy: 0.046, mult: 0.79, hex: "#A855F7" },
  };

  const r = rates[currency];
  const amount = Math.round(balanceK * 1000 * r.mult);
  const annualYield = Math.round(amount * r.apy);

  return (
    <div className="min-h-[680px] bg-gradient-to-b from-[#040b09] via-[#061310] to-[#050608] p-6 text-white sm:p-10">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 pb-4">
        <div className="flex items-center gap-2">
          <span className="h-3 w-3 rounded-full bg-emerald-400 shadow-[0_0_12px_#34d399]" />
          <span className="font-semibold tracking-tight">LUMINA VAULT</span>
        </div>
        <div className="inline-flex items-center gap-1 rounded-full border border-white/15 bg-white/5 p-1">
          {(["USD", "EUR", "GBP"] as const).map((cur) => (
            <button
              key={cur}
              type="button"
              onClick={() => setCurrency(cur)}
              data-cursor-zone="button"
              className={`rounded-full px-3 py-0.5 font-mono text-xs font-semibold transition ${
                currency === cur ? "bg-emerald-400 text-black" : "text-zinc-300"
              }`}
            >
              {cur}
            </button>
          ))}
        </div>
      </div>

      <div className="mt-8 grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
        {/* Interactive Yield Calculator */}
        <div className="lg:col-span-6">
          <p className="font-mono text-xs uppercase tracking-widest text-emerald-400">
            Interactive Treasury Yield Calculator
          </p>
          <h2 className="mt-2 text-3xl font-bold tracking-tight">
            Put Idle Cash to Work Globally.
          </h2>

          <div className="mt-6 rounded-2xl border border-emerald-400/25 bg-black/50 p-5">
            <div className="flex items-center justify-between">
              <span className="text-xs text-zinc-400">Treasury Deposit</span>
              <span className="font-mono text-xl font-bold text-white">
                {r.symbol}
                {amount.toLocaleString()}
              </span>
            </div>

            <input
              type="range"
              min={50}
              max={5000}
              step={50}
              value={balanceK}
              onChange={(e) => setBalanceK(Number(e.target.value))}
              className="mt-4 w-full accent-emerald-400"
            />
            <div className="mt-1 flex justify-between font-mono text-[10px] text-zinc-500">
              <span>{r.symbol}50K</span>
              <span>{r.symbol}2.5M</span>
              <span>{r.symbol}5M</span>
            </div>

            <div className="mt-5 grid grid-cols-2 gap-3 border-t border-white/10 pt-4">
              <div>
                <p className="font-mono text-[10px] text-zinc-400">EST. ANNUAL YIELD</p>
                <p className="mt-1 font-mono text-2xl font-bold text-emerald-300">
                  +{r.symbol}
                  {annualYield.toLocaleString()}
                </p>
              </div>
              <div>
                <p className="font-mono text-[10px] text-zinc-400">CURRENT APY</p>
                <p className="mt-1 font-mono text-2xl font-bold text-sky-300">
                  {(r.apy * 100).toFixed(1)}%
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Real 3D Explodable Titanium & Liquid-Glass Corporate Card */}
        <div className="lg:col-span-6">
          <Procedural3DViewer
            preset="lumina"
            accentColor={r.hex}
            title={`LUMINA METAL CARD · ${currency}`}
          />
          <p className="mt-2.5 text-center font-mono text-[11px] text-zinc-400">
            Pull <span className="text-emerald-300">Dissect / Explode</span> to reveal the 24K
            EMV chip &amp; internal NFC antenna coil.
          </p>
        </div>
      </div>
    </div>
  );
}

/* =========================================================
   FLAGSHIP LIVE DEMO 4: VELOCITY 01 3D SNEAKER DROP CUSTOMIZER
   ========================================================= */
const SHOE_ZONES = {
  upper: ["tripo_part_0", "tripo_part_1", "tripo_part_15"],
  sole: [
    "tripo_part_4",
    "tripo_part_7",
    "tripo_part_8",
    "tripo_part_9",
    "tripo_part_14",
    "tripo_part_24",
    "tripo_part_25",
    "tripo_part_31",
  ],
  carbon: [
    "tripo_part_3",
    "tripo_part_10",
    "tripo_part_13",
    "tripo_part_19",
    "tripo_part_22",
    "tripo_part_26",
    "tripo_part_27",
    "tripo_part_28",
    "tripo_part_29",
    "tripo_part_30",
    "tripo_part_32",
  ],
  laces: [
    "tripo_part_2",
    "tripo_part_5",
    "tripo_part_6",
    "tripo_part_11",
    "tripo_part_12",
    "tripo_part_16",
    "tripo_part_17",
    "tripo_part_18",
    "tripo_part_20",
    "tripo_part_21",
    "tripo_part_23",
  ],
};

const SNEAKER_PRESETS = [
  {
    name: "Terracotta Carbon",
    upper: "#C65B38",
    sole: "#9E4528",
    carbon: "#16181F",
    laces: "#18181B",
    accent: "#F97316",
  },
  {
    name: "Obsidian Cyber",
    upper: "#1E2028",
    sole: "#111318",
    carbon: "#38BDF8",
    laces: "#0EA5E9",
    accent: "#38BDF8",
  },
  {
    name: "Arctic Chalk",
    upper: "#E8E6E1",
    sole: "#D4D2CC",
    carbon: "#6366F1",
    laces: "#1F2937",
    accent: "#818CF8",
  },
  {
    name: "Solar Volt",
    upper: "#1C1F1D",
    sole: "#A3E635",
    carbon: "#27272A",
    laces: "#BEF264",
    accent: "#A3E635",
  },
];

const ZONE_SWATCHES = {
  upper: ["#C65B38", "#1E2028", "#E8E6E1", "#2563EB", "#9333EA", "#15803D"],
  sole: ["#9E4528", "#111318", "#D4D2CC", "#A3E635", "#F97316", "#38BDF8"],
  carbon: ["#16181F", "#38BDF8", "#F97316", "#6366F1", "#EAB308", "#E4E4E7"],
  laces: ["#18181B", "#FAFAFA", "#F97316", "#38BDF8", "#BEF264", "#E879F9"],
};

function AeroSneakerLiveDemo() {
  const [upper, setUpper] = useState(SNEAKER_PRESETS[0].upper);
  const [sole, setSole] = useState(SNEAKER_PRESETS[0].sole);
  const [carbon, setCarbon] = useState(SNEAKER_PRESETS[0].carbon);
  const [laces, setLaces] = useState(SNEAKER_PRESETS[0].laces);
  const [accent, setAccent] = useState(SNEAKER_PRESETS[0].accent);
  const [size, setSize] = useState("9.5");
  const [bagCount, setBagCount] = useState(0);

  const partFinishes = useMemo(() => {
    const map: Record<string, PartFinishOverride> = {};
    for (const p of SHOE_ZONES.upper) {
      map[p] = { color: upper, roughness: 0.82, metalness: 0.04 };
    }
    for (const p of SHOE_ZONES.sole) {
      map[p] = { color: sole, roughness: 0.56, metalness: 0.08 };
    }
    for (const p of SHOE_ZONES.carbon) {
      map[p] = { color: carbon, roughness: 0.24, metalness: 0.65, clearcoat: 0.85 };
    }
    for (const p of SHOE_ZONES.laces) {
      map[p] = { color: laces, roughness: 0.78, metalness: 0.05 };
    }
    return map;
  }, [upper, sole, carbon, laces]);

  function applyPreset(preset: (typeof SNEAKER_PRESETS)[number]) {
    setUpper(preset.upper);
    setSole(preset.sole);
    setCarbon(preset.carbon);
    setLaces(preset.laces);
    setAccent(preset.accent);
  }

  return (
    <div className="min-h-[680px] bg-gradient-to-b from-[#130d0b] via-[#0c0a0a] to-[#050507] p-6 text-white sm:p-10">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 pb-4">
        <div className="flex items-center gap-2.5">
          <span className="font-mono text-sm font-bold tracking-[0.22em]">VELOCITY 01</span>
          <span className="rounded-full border border-orange-400/35 bg-orange-400/12 px-2.5 py-0.5 font-mono text-[10px] text-orange-200">
            3D CUSTOMIZER · 33 PARTS
          </span>
        </div>

        <div className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/5 px-3 py-1 font-mono text-xs text-zinc-200">
          <ShoppingBag className="h-3.5 w-3.5 text-orange-300" />
          BAG ({bagCount})
        </div>
      </div>

      <div className="mt-7 grid grid-cols-1 items-start gap-8 lg:grid-cols-12">
        {/* Left: Real 3D Velocity 01 Sneaker Viewer (360° + 33-Part Explode + Live Dye) */}
        <div className="lg:col-span-7">
          <Model3DViewer
            modelUrl="/models/velocity-01.glb"
            accentColor={accent}
            title="VELOCITY 01 · 3D STUDIO"
            partFinishes={partFinishes}
          />
        </div>

        {/* Right: Colorway Presets + Per-Zone Live Dye Picker + Size + Bag */}
        <div className="space-y-5 lg:col-span-5">
          {/* Quick Drop Presets */}
          <div>
            <p className="inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-widest text-zinc-400">
              <Palette className="h-3.5 w-3.5 text-orange-300" />
              1. Signature Drops
            </p>
            <div className="mt-2.5 grid grid-cols-2 gap-2">
              {SNEAKER_PRESETS.map((preset) => (
                <button
                  key={preset.name}
                  type="button"
                  onClick={() => applyPreset(preset)}
                  data-cursor-zone="button"
                  className="flex items-center gap-2 rounded-xl border border-white/12 bg-white/[0.04] px-3 py-2 text-left text-xs font-medium text-zinc-200 transition hover:border-white/30 hover:bg-white/[0.08] hover:text-white"
                >
                  <span className="flex -space-x-1">
                    <span
                      className="h-3.5 w-3.5 rounded-full border border-black/40"
                      style={{ backgroundColor: preset.upper }}
                    />
                    <span
                      className="h-3.5 w-3.5 rounded-full border border-black/40"
                      style={{ backgroundColor: preset.carbon }}
                    />
                  </span>
                  <span className="truncate">{preset.name}</span>
                </button>
              ))}
            </div>
          </div>

          {/* Individual Zone Color Customizer */}
          <div className="rounded-2xl border border-white/12 bg-white/[0.03] p-4 space-y-3.5">
            <p className="font-mono text-[11px] uppercase tracking-widest text-zinc-400">
              2. Customize Each Component
            </p>

            {(
              [
                { label: "Upper Knit", value: upper, set: setUpper, list: ZONE_SWATCHES.upper },
                { label: "Midsole & Outsole", value: sole, set: setSole, list: ZONE_SWATCHES.sole },
                { label: "Carbon Heel Plate", value: carbon, set: setCarbon, list: ZONE_SWATCHES.carbon },
                { label: "Laces & Eyelets", value: laces, set: setLaces, list: ZONE_SWATCHES.laces },
              ] as const
            ).map((zone) => (
              <div key={zone.label} className="flex items-center justify-between gap-2">
                <span className="text-xs font-medium text-zinc-200">{zone.label}</span>
                <div className="flex items-center gap-1.5">
                  {zone.list.map((hex) => (
                    <button
                      key={hex}
                      type="button"
                      onClick={() => {
                        zone.set(hex);
                        if (zone.label === "Upper Knit") setAccent(hex);
                      }}
                      aria-label={`${zone.label} ${hex}`}
                      data-cursor-zone="button"
                      className={`h-5 w-5 rounded-full border transition-transform hover:scale-125 ${
                        zone.value === hex
                          ? "scale-110 border-white ring-2 ring-white/40"
                          : "border-white/20"
                      }`}
                      style={{ backgroundColor: hex }}
                    />
                  ))}
                  <input
                    type="color"
                    value={zone.value}
                    onChange={(e) => zone.set(e.target.value)}
                    aria-label={`Custom color for ${zone.label}`}
                    className="h-5 w-5 cursor-pointer rounded-full border border-white/25 bg-transparent p-0"
                  />
                </div>
              </div>
            ))}
          </div>

          {/* Size Selector & Add to Bag */}
          <div className="rounded-2xl border border-white/12 bg-white/[0.04] p-4">
            <div className="flex items-center justify-between">
              <span className="font-mono text-xs text-zinc-400">US SIZE</span>
              <span className="font-mono text-lg font-bold text-white">$380</span>
            </div>

            <div className="mt-2.5 grid grid-cols-6 gap-1.5">
              {["8", "8.5", "9", "9.5", "10", "11"].map((s) => (
                <button
                  key={s}
                  type="button"
                  onClick={() => setSize(s)}
                  data-cursor-zone="button"
                  className={`rounded-lg border py-1.5 font-mono text-xs font-semibold transition ${
                    size === s
                      ? "border-orange-400 bg-orange-400 text-black"
                      : "border-white/12 bg-black/30 text-zinc-300 hover:text-white"
                  }`}
                >
                  {s}
                </button>
              ))}
            </div>

            <button
              type="button"
              onClick={() => setBagCount((c) => c + 1)}
              data-cursor-zone="button"
              className="btn-glass-hero-primary btn-sheen mt-4 w-full rounded-full py-2.5 text-xs font-bold uppercase tracking-wider text-black"
            >
              <span className="relative z-10">
                Add Custom Size {size} to Bag
              </span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

/* =========================================================
   FLAGSHIP LIVE DEMO 5: NEBULA PRO-X 3D SPATIAL AUDIO STUDIO
   ========================================================= */
const HEADPHONE_ZONES = {
  earcups: ["tripo_part_0", "tripo_part_1"],
  cushions: ["tripo_part_5", "tripo_part_6", "tripo_part_9", "tripo_part_10"],
  headband: ["tripo_part_3", "tripo_part_4", "tripo_part_14"],
  accents: ["tripo_part_2", "tripo_part_7", "tripo_part_11", "tripo_part_15"],
};

const HEADPHONE_EDITIONS = [
  {
    name: "Nebula Midnight",
    earcups: "#181922",
    cushions: "#111116",
    headband: "#222430",
    accents: "#E879F9",
    accent: "#E879F9",
  },
  {
    name: "Brushed Titanium",
    earcups: "#C4C9D4",
    cushions: "#272A33",
    headband: "#8B92A1",
    accents: "#38BDF8",
    accent: "#38BDF8",
  },
  {
    name: "Obsidian Gold",
    earcups: "#141418",
    cushions: "#171514",
    headband: "#1D1B1A",
    accents: "#FBBF24",
    accent: "#FBBF24",
  },
  {
    name: "Arctic Pearl",
    earcups: "#EAECEF",
    cushions: "#D5D9E2",
    headband: "#CBD0DC",
    accents: "#A855F7",
    accent: "#A855F7",
  },
];

const SOUND_MODES = {
  anc: {
    label: "Active ANC",
    badge: "-48dB ISOLATION",
    profile: "Adaptive dual-mic phase cancellation for studio silence anywhere.",
    bars: [32, 48, 62, 54, 42, 38, 46, 58, 64, 50, 36, 28],
  },
  spatial: {
    label: "Spatial Cinema",
    badge: "360° HEAD-TRACKED",
    profile: "Wide holographic soundstage with deep sub-bass immersion.",
    bars: [76, 92, 84, 68, 80, 96, 88, 72, 86, 94, 78, 64],
  },
  studio: {
    label: "Studio Flat",
    badge: "24-BIT / 192KHZ",
    profile: "Reference-grade linear frequency response tuned for mastering.",
    bars: [64, 68, 66, 70, 68, 66, 70, 68, 66, 68, 64, 62],
  },
};

function NebulaAudioLiveDemo() {
  const [earcups, setEarcups] = useState(HEADPHONE_EDITIONS[0].earcups);
  const [cushions, setCushions] = useState(HEADPHONE_EDITIONS[0].cushions);
  const [headband, setHeadband] = useState(HEADPHONE_EDITIONS[0].headband);
  const [accents, setAccents] = useState(HEADPHONE_EDITIONS[0].accents);
  const [accent, setAccent] = useState(HEADPHONE_EDITIONS[0].accent);
  const [soundMode, setSoundMode] = useState<"anc" | "spatial" | "studio">("spatial");

  const partFinishes = useMemo(() => {
    const map: Record<string, PartFinishOverride> = {};
    for (const p of HEADPHONE_ZONES.earcups) {
      map[p] = { color: earcups, roughness: 0.28, metalness: 0.78, clearcoat: 0.65 };
    }
    for (const p of HEADPHONE_ZONES.cushions) {
      map[p] = { color: cushions, roughness: 0.86, metalness: 0.04 };
    }
    for (const p of HEADPHONE_ZONES.headband) {
      map[p] = { color: headband, roughness: 0.42, metalness: 0.45 };
    }
    for (const p of HEADPHONE_ZONES.accents) {
      map[p] = { color: accents, roughness: 0.22, metalness: 0.85, clearcoat: 0.9 };
    }
    return map;
  }, [earcups, cushions, headband, accents]);

  const activeMode = SOUND_MODES[soundMode];

  return (
    <div className="min-h-[680px] bg-gradient-to-b from-[#0b0712] via-[#090710] to-[#050507] p-6 text-white sm:p-10">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 pb-4">
        <div className="flex items-center gap-2.5">
          <span className="font-mono text-sm font-bold tracking-[0.22em]">NEBULA PRO-X</span>
          <span
            className="rounded-full border px-2.5 py-0.5 font-mono text-[10px] font-semibold"
            style={{ borderColor: `${accent}66`, color: accent }}
          >
            3D ACOUSTIC STUDIO · 13 PARTS
          </span>
        </div>
        <span className="font-mono text-[11px] text-zinc-400">
          50MM BERYLLIUM · 48H BATTERY
        </span>
      </div>

      <div className="mt-7 grid grid-cols-1 items-start gap-8 lg:grid-cols-12">
        {/* Left: Real 3D Nebula Pro-X Viewer (360° + 13-Part Dissect + Live Metal Finish) */}
        <div className="lg:col-span-7">
          <Model3DViewer
            modelUrl="/models/nebula-pro-x.glb"
            accentColor={accent}
            title="NEBULA PRO-X · 3D"
            partFinishes={partFinishes}
          />
        </div>

        {/* Right: Studio Editions + Per-Part Finish + Sound Mode Visualizer */}
        <div className="space-y-5 lg:col-span-5">
          <div>
            <p className="inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-widest text-zinc-400">
              <Palette className="h-3.5 w-3.5" style={{ color: accent }} />
              1. Hardware Editions
            </p>
            <div className="mt-2.5 grid grid-cols-2 gap-2">
              {HEADPHONE_EDITIONS.map((ed) => (
                <button
                  key={ed.name}
                  type="button"
                  onClick={() => {
                    setEarcups(ed.earcups);
                    setCushions(ed.cushions);
                    setHeadband(ed.headband);
                    setAccents(ed.accents);
                    setAccent(ed.accent);
                  }}
                  data-cursor-zone="button"
                  className="flex items-center gap-2 rounded-xl border border-white/12 bg-white/[0.04] px-3 py-2 text-left text-xs font-medium text-zinc-200 transition hover:border-white/30 hover:bg-white/[0.08] hover:text-white"
                >
                  <span className="flex -space-x-1">
                    <span
                      className="h-3.5 w-3.5 rounded-full border border-black/40"
                      style={{ backgroundColor: ed.earcups }}
                    />
                    <span
                      className="h-3.5 w-3.5 rounded-full border border-black/40"
                      style={{ backgroundColor: ed.accents }}
                    />
                  </span>
                  <span className="truncate">{ed.name}</span>
                </button>
              ))}
            </div>
          </div>

          {/* Custom Finish Pickers */}
          <div className="space-y-3 rounded-2xl border border-white/12 bg-white/[0.03] p-4">
            <p className="font-mono text-[11px] uppercase tracking-widest text-zinc-400">
              2. Bespoke Material Finish
            </p>
            {(
              [
                { label: "Titanium Earcups", value: earcups, set: setEarcups, swatches: ["#181922", "#C4C9D4", "#EAECEF", "#312E81", "#7C2D12"] },
                { label: "Acoustic Accent Rings", value: accents, set: setAccents, swatches: ["#E879F9", "#38BDF8", "#FBBF24", "#34D399", "#F43F5E"] },
                { label: "Lambskin Cushions", value: cushions, set: setCushions, swatches: ["#111116", "#272A33", "#D5D9E2", "#451A03", "#1E1B4B"] },
                { label: "Headband Arch", value: headband, set: setHeadband, swatches: ["#222430", "#8B92A1", "#CBD0DC", "#1D1B1A", "#3B0764"] },
              ] as const
            ).map((row) => (
              <div key={row.label} className="flex items-center justify-between gap-2">
                <span className="text-xs font-medium text-zinc-200">{row.label}</span>
                <div className="flex items-center gap-1.5">
                  {row.swatches.map((hex) => (
                    <button
                      key={hex}
                      type="button"
                      onClick={() => {
                        row.set(hex);
                        if (row.label === "Acoustic Accent Rings") setAccent(hex);
                      }}
                      aria-label={`${row.label} ${hex}`}
                      data-cursor-zone="button"
                      className={`h-5 w-5 rounded-full border transition-transform hover:scale-125 ${
                        row.value === hex
                          ? "scale-110 border-white ring-2 ring-white/40"
                          : "border-white/20"
                      }`}
                      style={{ backgroundColor: hex }}
                    />
                  ))}
                  <input
                    type="color"
                    value={row.value}
                    onChange={(e) => {
                      row.set(e.target.value);
                      if (row.label === "Acoustic Accent Rings") setAccent(e.target.value);
                    }}
                    aria-label={`Custom color for ${row.label}`}
                    className="h-5 w-5 cursor-pointer rounded-full border border-white/25 bg-transparent p-0"
                  />
                </div>
              </div>
            ))}
          </div>

          {/* Interactive Acoustic Mode Equalizer */}
          <div className="rounded-2xl border border-white/12 bg-white/[0.04] p-4">
            <div className="flex items-center justify-between">
              <span className="font-mono text-[10px] text-zinc-400">ACOUSTIC ENGINE</span>
              <span className="font-mono text-[10px] font-semibold" style={{ color: accent }}>
                {activeMode.badge}
              </span>
            </div>

            <div className="mt-2.5 grid grid-cols-3 gap-1.5">
              {(["anc", "spatial", "studio"] as const).map((m) => (
                <button
                  key={m}
                  type="button"
                  onClick={() => setSoundMode(m)}
                  data-cursor-zone="button"
                  className={`rounded-lg border py-1.5 text-[11px] font-semibold transition ${
                    soundMode === m
                      ? "border-white bg-white text-black"
                      : "border-white/12 bg-black/30 text-zinc-300 hover:text-white"
                  }`}
                >
                  {SOUND_MODES[m].label}
                </button>
              ))}
            </div>

            <div className="mt-4 flex h-12 items-end gap-1.5 rounded-xl border border-white/10 bg-black/45 px-3 py-2">
              {activeMode.bars.map((h, i) => (
                <span
                  key={i}
                  className="flex-1 rounded-full transition-all duration-500"
                  style={{
                    height: `${h}%`,
                    background: `linear-gradient(180deg, ${accent}, #38BDF8)`,
                  }}
                />
              ))}
            </div>

            <p className="mt-2.5 text-xs text-zinc-400">{activeMode.profile}</p>
          </div>
        </div>
      </div>
    </div>
  );
}

/* =========================================================
   FLAGSHIP LIVE DEMO 6–9: PROCEDURAL 3D TECH / STUDIO DEMOS
   (CoreTech, Kinetix Studio, Forge Cloud, Pulse Launch)
   ========================================================= */
function CoreTechLiveDemo() {
  const [tierIdx, setTierIdx] = useState(0);
  const layers = [
    { name: "Layer 01 · Global Edge Gateway", latency: "8ms", throughput: "2.4M req/s", hex: "#34D399", desc: "Anycast TLS termination & DDoS scrubbing across 38 edge PoPs." },
    { name: "Layer 02 · Distributed Compute", latency: "14ms", throughput: "980k ops/s", hex: "#22D3EE", desc: "Stateless micro-VMs scaling from 0 to 10,000 instances in 90ms." },
    { name: "Layer 03 · Neural Cache Matrix", latency: "3ms", throughput: "1.8M hit/s", hex: "#818CF8", desc: "Semantic embedding & KV cache pinned in high-bandwidth GPU memory." },
    { name: "Layer 04 · NVMe Cold Vault", latency: "22ms", throughput: "140 GB/s", hex: "#3B82F6", desc: "Multi-region encrypted replication with zero-downtime snapshots." },
  ];
  const active = layers[tierIdx];

  return (
    <div className="min-h-[680px] bg-gradient-to-b from-[#060a14] via-[#080d19] to-[#050609] p-6 text-white sm:p-10">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 pb-4">
        <span className="font-mono text-sm font-bold tracking-[0.2em]">CORETECH INFRA</span>
        <span className="rounded-full border border-cyan-400/35 bg-cyan-400/10 px-3 py-0.5 font-mono text-[10px] text-cyan-200">
          3D ISOMETRIC SERVER STACK · 17 PARTS
        </span>
      </div>

      <div className="mt-7 grid grid-cols-1 items-start gap-8 lg:grid-cols-12">
        <div className="lg:col-span-7">
          <Procedural3DViewer
            preset="coretech"
            accentColor={active.hex}
            title="CORETECH 4-TIER TOWER · 3D"
          />
        </div>

        <div className="space-y-4 lg:col-span-5">
          <p className="font-mono text-[11px] uppercase tracking-widest text-cyan-400">
            Inspect Architecture Layers
          </p>
          <div className="space-y-2">
            {layers.map((l, idx) => (
              <button
                key={l.name}
                type="button"
                onClick={() => setTierIdx(idx)}
                data-cursor-zone="button"
                className={`flex w-full items-center justify-between rounded-xl border px-3.5 py-2.5 text-left text-xs transition ${
                  tierIdx === idx
                    ? "border-cyan-400/55 bg-cyan-400/15 text-white"
                    : "border-white/10 bg-white/[0.03] text-zinc-400 hover:text-white"
                }`}
              >
                <span className="font-semibold">{l.name}</span>
                <span className="font-mono text-[10px]" style={{ color: l.hex }}>
                  {l.latency}
                </span>
              </button>
            ))}
          </div>

          <div className="rounded-2xl border border-white/12 bg-white/[0.04] p-4">
            <p className="font-mono text-[10px] text-zinc-400">ACTIVE LAYER TELEMETRY</p>
            <h3 className="mt-1 text-base font-bold text-white">{active.name}</h3>
            <p className="mt-1.5 text-xs leading-relaxed text-zinc-300">{active.desc}</p>
            <div className="mt-4 grid grid-cols-2 gap-3 border-t border-white/10 pt-3">
              <div>
                <p className="font-mono text-[10px] text-zinc-400">P99 LATENCY</p>
                <p className="font-mono text-lg font-bold" style={{ color: active.hex }}>
                  {active.latency}
                </p>
              </div>
              <div>
                <p className="font-mono text-[10px] text-zinc-400">THROUGHPUT</p>
                <p className="font-mono text-lg font-bold text-white">{active.throughput}</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function KinetixStudioLiveDemo() {
  const [finish, setFinish] = useState(0);
  const finishes = [
    { name: "Liquid Chrome", hex: "#F4F4F5", tag: "EDITORIAL SILVER" },
    { name: "Prism Violet", hex: "#C084FC", tag: "AVANT-GARDE" },
    { name: "Electric Cyan", hex: "#38BDF8", tag: "TECH STUDIO" },
    { name: "Champagne Gold", hex: "#FBBF24", tag: "LUXURY EDITION" },
  ];
  const active = finishes[finish];

  return (
    <div className="min-h-[680px] bg-gradient-to-b from-[#09090b] via-[#0d0d12] to-[#050507] p-6 text-white sm:p-10">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 pb-4">
        <span className="font-mono text-sm font-bold tracking-[0.24em]">KINETIX STUDIO</span>
        <span className="font-mono text-[10px] text-zinc-400">
          3D KINETIC SCULPTURE · {active.tag}
        </span>
      </div>

      <div className="mt-7 grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
        <div className="lg:col-span-7">
          <Procedural3DViewer
            preset="kinetix"
            accentColor={active.hex}
            title="KINETIX CHROME · 3D"
          />
        </div>

        <div className="space-y-5 lg:col-span-5">
          <p className="font-mono text-xs uppercase tracking-widest text-zinc-400">
            Design That Converts
          </p>
          <h2 className="text-3xl font-bold tracking-tight">
            Editorial Restraint Meets Living 3D Chrome.
          </h2>
          <p className="text-sm leading-relaxed text-zinc-400">
            Swap studio sculpture materials below or pull the Explode slider to dissect the
            floating glass halos and orbital chrome spheres.
          </p>

          <div className="grid grid-cols-2 gap-2.5">
            {finishes.map((f, idx) => (
              <button
                key={f.name}
                type="button"
                onClick={() => setFinish(idx)}
                data-cursor-zone="button"
                className={`flex items-center gap-2.5 rounded-xl border px-3.5 py-2.5 text-left text-xs font-semibold transition ${
                  finish === idx
                    ? "border-white bg-white/15 text-white"
                    : "border-white/12 bg-white/[0.03] text-zinc-300 hover:text-white"
                }`}
              >
                <span
                  className="h-4 w-4 rounded-full border border-black/30"
                  style={{ backgroundColor: f.hex }}
                />
                <span>{f.name}</span>
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

function ForgeCloudLiveDemo() {
  const [pm, setPm] = useState<"npx" | "pnpm" | "bun">("npx");
  const [copied, setCopied] = useState(false);

  const cmds = {
    npx: "npx forge-cloud deploy --prod --edge=global",
    pnpm: "pnpm dlx forge-cloud deploy --prod --edge=global",
    bun: "bunx forge-cloud deploy --prod --edge=global",
  };

  const pops = [
    { city: "US-East", ms: "11ms" },
    { city: "Frankfurt", ms: "14ms" },
    { city: "Singapore", ms: "9ms" },
    { city: "Tokyo", ms: "12ms" },
  ];

  return (
    <div className="min-h-[680px] bg-gradient-to-b from-[#050811] via-[#070b16] to-[#040508] p-6 text-white sm:p-10">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 pb-4">
        <span className="font-mono text-sm font-bold tracking-[0.2em]">FORGE CLOUD</span>
        <span className="rounded-full border border-sky-400/35 bg-sky-400/10 px-3 py-0.5 font-mono text-[10px] text-sky-300">
          ● 35 EDGE REGIONS · 3D GLOBE
        </span>
      </div>

      <div className="mt-7 grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
        <div className="lg:col-span-7">
          <Procedural3DViewer
            preset="forge"
            accentColor="#38BDF8"
            title="FORGE EDGE GLOBE · 3D"
          />
        </div>

        <div className="space-y-5 lg:col-span-5">
          <h2 className="text-3xl font-bold tracking-tight">Deploy Worldwide in 3.8s.</h2>
          <p className="text-sm leading-relaxed text-zinc-400">
            Click any glowing PoP beacon on the 3D globe or pull Explode to expand the global
            edge constellation.
          </p>

          <div className="rounded-2xl border border-sky-400/25 bg-black/60 p-4">
            <div className="flex items-center justify-between border-b border-white/10 pb-2.5">
              <div className="flex gap-1.5">
                {(["npx", "pnpm", "bun"] as const).map((k) => (
                  <button
                    key={k}
                    type="button"
                    onClick={() => setPm(k)}
                    data-cursor-zone="button"
                    className={`rounded-md px-2 py-0.5 font-mono text-[11px] transition ${
                      pm === k ? "bg-sky-400/20 text-sky-200" : "text-zinc-400 hover:text-white"
                    }`}
                  >
                    {k}
                  </button>
                ))}
              </div>
              <button
                type="button"
                onClick={() => {
                  navigator.clipboard?.writeText(cmds[pm]);
                  setCopied(true);
                  window.setTimeout(() => setCopied(false), 1400);
                }}
                data-cursor-zone="button"
                className="inline-flex items-center gap-1 rounded-md border border-white/15 px-2 py-0.5 font-mono text-[10px] text-zinc-300 hover:text-white"
              >
                <Copy className="h-3 w-3" />
                {copied ? "COPIED" : "COPY"}
              </button>
            </div>
            <p className="mt-3 font-mono text-xs text-sky-200">
              <span className="text-emerald-400">$</span> {cmds[pm]}
            </p>
          </div>

          <div className="grid grid-cols-2 gap-2.5">
            {pops.map((p) => (
              <div
                key={p.city}
                className="flex items-center justify-between rounded-xl border border-white/10 bg-white/[0.04] px-3 py-2"
              >
                <span className="text-xs text-zinc-300">{p.city}</span>
                <span className="font-mono text-xs font-bold text-emerald-300">{p.ms}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

function PulseLaunchLiveDemo() {
  const [beamHex, setBeamHex] = useState("#34D399");
  const [waitEmail, setWaitEmail] = useState("");
  const [joined, setJoined] = useState(false);

  return (
    <div className="min-h-[680px] bg-gradient-to-b from-[#060908] via-[#080d0b] to-[#050507] p-6 text-white sm:p-10">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 pb-4">
        <span className="font-mono text-sm font-bold tracking-[0.2em]">PULSE LAUNCH</span>
        <span className="rounded-full border border-emerald-400/35 bg-emerald-400/10 px-3 py-0.5 font-mono text-[10px] text-emerald-300">
          3D OPTICAL PRISM · 1,482 WAITLISTED
        </span>
      </div>

      <div className="mt-7 grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
        <div className="lg:col-span-7">
          <Procedural3DViewer
            preset="pulse"
            accentColor={beamHex}
            title="PULSE CRYSTAL PRISM · 3D"
          />
        </div>

        <div className="space-y-5 lg:col-span-5">
          <h2 className="text-3xl font-bold tracking-tight">Launch Your Startup in Hours.</h2>
          <p className="text-sm leading-relaxed text-zinc-400">
            Test the optical prism spectrum theme and interactive waitlist capture below.
          </p>

          <div className="flex items-center gap-2.5">
            {[
              { name: "Emerald", hex: "#34D399" },
              { name: "Sky Cyan", hex: "#38BDF8" },
              { name: "Prism Violet", hex: "#A855F7" },
              { name: "Amber", hex: "#FBBF24" },
            ].map((c) => (
              <button
                key={c.name}
                type="button"
                onClick={() => setBeamHex(c.hex)}
                aria-label={c.name}
                data-cursor-zone="button"
                className={`h-8 w-8 rounded-full border-2 transition-transform hover:scale-110 ${
                  beamHex === c.hex ? "scale-110 border-white" : "border-white/20"
                }`}
                style={{ backgroundColor: c.hex }}
              />
            ))}
          </div>

          <form
            onSubmit={(e) => {
              e.preventDefault();
              if (waitEmail.trim()) setJoined(true);
            }}
            className="space-y-3 rounded-2xl border border-white/12 bg-white/[0.04] p-4"
          >
            <input
              type="email"
              required
              value={waitEmail}
              onChange={(e) => {
                setWaitEmail(e.target.value);
                setJoined(false);
              }}
              placeholder="founder@startup.io"
              className="w-full rounded-xl border border-white/15 bg-black/45 px-3.5 py-2.5 text-sm text-white outline-none focus:border-emerald-400/70"
            />
            <button
              type="submit"
              data-cursor-zone="button"
              className="btn-glass-hero-primary btn-sheen w-full rounded-full py-2.5 text-xs font-bold uppercase tracking-wider text-black"
            >
              <span className="relative z-10">
                {joined ? "✓ Spot Reserved (#1,483)" : "Join Early Access"}
              </span>
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}

/* =========================================================
   UNIVERSAL INTERACTIVE SHOWCASE PREVIEW (FOR OTHER TEMPLATES)
   ========================================================= */
function InteractiveTemplateShowcase({ template }: { template: TemplateItem }) {
  const [activeSec, setActiveSec] = useState(0);
  const current = template.sections[activeSec] ?? template.sections[0];

  return (
    <div className="min-h-[640px] bg-gradient-to-b from-[#07080d] to-[#050508] p-6 text-white sm:p-10">
      <div className="overflow-hidden rounded-2xl border border-white/12">
        <img
          src={template.image}
          alt={template.name}
          className="aspect-[16/9] w-full object-cover"
        />
      </div>

      <div className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-12">
        <div className="space-y-2 lg:col-span-5">
          <p className="font-mono text-[11px] uppercase tracking-widest text-sky-400">
            Interactive Section Inspector
          </p>
          {template.sections.map((s, idx) => (
            <button
              key={s.code}
              type="button"
              onClick={() => setActiveSec(idx)}
              data-cursor-zone="button"
              className={`flex w-full items-center gap-3 rounded-xl border px-3.5 py-2.5 text-left text-xs transition ${
                activeSec === idx
                  ? "border-sky-400/50 bg-sky-400/15 text-white"
                  : "border-white/10 bg-white/[0.03] text-zinc-400 hover:text-white"
              }`}
            >
              <span className="font-mono text-sky-300">{s.code}</span>
              <span className="font-semibold">{s.title}</span>
            </button>
          ))}
        </div>

        <div className="rounded-2xl border border-white/12 bg-white/[0.04] p-6 lg:col-span-7">
          <span className="rounded-full border border-purple-400/30 bg-purple-400/10 px-2.5 py-0.5 font-mono text-[10px] text-purple-200">
            {current.interaction}
          </span>
          <h3 className="mt-3 text-xl font-bold text-white">{current.title}</h3>
          <p className="mt-2 text-sm leading-relaxed text-zinc-300">{current.summary}</p>
          <div className="mt-6 flex flex-wrap gap-2">
            {template.palette.map((c) => (
              <span
                key={c.hex}
                className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-black/40 px-2.5 py-1 font-mono text-[10px] text-zinc-200"
              >
                <span
                  className="h-2.5 w-2.5 rounded-full"
                  style={{ backgroundColor: c.hex }}
                />
                {c.name}
              </span>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

const STANDALONE_DEMOS: Record<
  string,
  { src: string; title: string; bg: string; badge: string }
> = {
  "matcha-craft-atelier": {
    src: "/demos/stone-mill-matcha/index.html",
    title: "Leaf / Still — Stone Mill Matcha Interactive Scroll Film",
    bg: "#FAF6F3",
    badge: "● LIVE 4-BEAT SCROLL FILM",
  },
  "solstice-architecture": {
    src: "/demos/alpine-tower-ride/index.html",
    title: "Halden Peaks Residences — 48-Floor Alpine Scroll Flight",
    bg: "#192A4C",
    badge: "● LIVE 48-FLOOR SCROLL FLIGHT",
  },
  "maison-levain-bakery": {
    src: "/demos/bakery-tour/index.html",
    title: "Maison Levain — Interactive 3D Bakery Walkthrough",
    bg: "#FBF4E2",
    badge: "● LIVE 3D WEBGL WALKTHROUGH",
  },
  "ember-bun-burger": {
    src: "/demos/burger-stack/index.html",
    title: "Ember & Bun — Smashed to Order Scroll Film",
    bg: "#110E09",
    badge: "● LIVE 3-CLIP SCROLL FILM",
  },
  "nibbo-protein-shop": {
    src: "/demos/protein-snap-shop/index.html",
    title: "Nibbo! — Interactive Protein Bar Shop",
    bg: "#FFF8F3",
    badge: "● LIVE TACTILE DTC SHOP",
  },
};

export function LivePreviewClient({ template }: { template: TemplateItem }) {
  const [viewport, setViewport] = useState<Viewport>("desktop");

  const standaloneDemo = STANDALONE_DEMOS[template.slug] ?? null;

  const isFlagshipInteractive =
    Boolean(standaloneDemo) ||
    template.slug === "velox-ai-saas" ||
    template.slug === "apex-motor-showroom" ||
    template.slug === "lumina-fintech-vault" ||
    template.slug === "aero-sneaker-drop" ||
    template.slug === "nebula-spatial-audio" ||
    template.slug === "core-architecture-explainer" ||
    template.slug === "kinetix-studio-folio" ||
    template.slug === "forge-dev-cloud" ||
    template.slug === "pulse-waitlist-launch";

  return (
    <div data-text-fx="detail-blueprint" className="min-h-screen px-3 pb-14 pt-4 sm:px-6">
      {/* Top Floating Live Preview Glass Toolbar */}
      <div className="optical-glass-pill sticky top-3 z-50 mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-3 rounded-2xl px-4 py-2.5 sm:rounded-full">
        <div className="relative z-10 flex items-center gap-3">
          <GlassActionLink
            href={`/templates/${template.slug}`}
            className="btn-glass-back inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/5 px-3 py-1.5 text-xs font-semibold text-zinc-200 hover:text-white"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            <span>Back</span>
          </GlassActionLink>

          <div className="hidden sm:block">
            <p className="text-xs font-semibold text-white">{template.name}</p>
            <p className="font-mono text-[10px] text-emerald-300">
              {standaloneDemo
                ? standaloneDemo.badge
                : isFlagshipInteractive
                ? "● LIVE INTERACTIVE DEMO"
                : "● INTERACTIVE INSPECTOR"}{" "}
              · {template.lighthouseScore}/100 FPS
            </p>
          </div>
        </div>

        {/* Viewport Switcher */}
        <div className="relative z-10 inline-flex items-center gap-1 rounded-full border border-white/10 bg-black/40 p-1">
          {(
            [
              { id: "desktop", icon: Monitor, label: "Desktop" },
              { id: "tablet", icon: Tablet, label: "Tablet" },
              { id: "mobile", icon: Smartphone, label: "Mobile" },
            ] as const
          ).map(({ id, icon: Icon, label }) => (
            <button
              key={id}
              type="button"
              onClick={() => setViewport(id)}
              data-active={viewport === id ? "true" : "false"}
              data-cursor-zone="button"
              className="btn-glass-sort inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-[11px] font-semibold text-zinc-300 hover:text-white"
            >
              <Icon className="h-3.5 w-3.5" />
              <span className="hidden md:inline">{label}</span>
            </button>
          ))}
        </div>

        {/* Quick Buy / Fullscreen / Customize CTA */}
        <div className="relative z-10 flex items-center gap-2">
          {standaloneDemo && (
            <GlassActionLink
              href={standaloneDemo.src}
              external
              className="btn-glass-tab inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-semibold text-sky-200 hover:text-white"
            >
              <span className="relative z-10">Fullscreen</span>
              <ExternalLink className="relative z-10 h-3.5 w-3.5" />
            </GlassActionLink>
          )}

          <GlassActionLink
            href={`/?track=ready-made&template=${encodeURIComponent(template.slug)}#contact`}
            className="btn-glass-nav-cta btn-sheen inline-flex items-center gap-1.5 rounded-full px-4 py-1.5 text-xs font-semibold text-black"
          >
            <span className="relative z-10">Get Template (${template.price})</span>
            <ArrowRight className="relative z-10 h-3.5 w-3.5" />
          </GlassActionLink>
        </div>
      </div>

      {/* Live Preview Viewport Container */}
      <Reveal
        variant="scale"
        delayMs={60}
        className={`mx-auto mt-6 flex justify-center ${
          standaloneDemo ? "max-w-[1440px]" : "max-w-7xl"
        }`}
      >
        <div
          className={`liquid-glass overflow-hidden rounded-3xl transition-all duration-500 ${
            viewport === "desktop"
              ? "w-full"
              : viewport === "tablet"
              ? "w-full max-w-[820px]"
              : "w-full max-w-[400px]"
          }`}
        >
          <div className="relative z-10">
            {standaloneDemo ? (
              <div
                data-no-drag="true"
                className="relative w-full"
                style={{ backgroundColor: standaloneDemo.bg }}
              >
                <iframe
                  key={standaloneDemo.src}
                  src={standaloneDemo.src}
                  title={standaloneDemo.title}
                  className="block h-[82vh] min-h-[580px] max-h-[880px] w-full border-0"
                  allow="autoplay; fullscreen"
                />
              </div>
            ) : template.slug === "velox-ai-saas" ? (
              <VeloxAiLiveDemo />
            ) : template.slug === "apex-motor-showroom" ? (
              <ApexShowroomLiveDemo />
            ) : template.slug === "lumina-fintech-vault" ? (
              <LuminaFintechLiveDemo />
            ) : template.slug === "aero-sneaker-drop" ? (
              <AeroSneakerLiveDemo />
            ) : template.slug === "nebula-spatial-audio" ? (
              <NebulaAudioLiveDemo />
            ) : template.slug === "core-architecture-explainer" ? (
              <CoreTechLiveDemo />
            ) : template.slug === "kinetix-studio-folio" ? (
              <KinetixStudioLiveDemo />
            ) : template.slug === "forge-dev-cloud" ? (
              <ForgeCloudLiveDemo />
            ) : template.slug === "pulse-waitlist-launch" ? (
              <PulseLaunchLiveDemo />
            ) : (
              <InteractiveTemplateShowcase template={template} />
            )}
          </div>
        </div>
      </Reveal>

      {/* Bottom Assurance Strip */}
      <Reveal
        variant="up"
        delayMs={120}
        className="mx-auto mt-6 flex max-w-4xl flex-wrap items-center justify-center gap-5 text-xs text-zinc-400"
      >
        <span className="inline-flex items-center gap-1.5">
          <Zap className="h-3.5 w-3.5 text-sky-400" />
          60fps GPU-Only Motion
        </span>
        <span className="inline-flex items-center gap-1.5">
          <Layers className="h-3.5 w-3.5 text-purple-400" />
          Full Next.js + Tailwind Source Code
        </span>
        <span className="inline-flex items-center gap-1.5">
          <ShieldCheck className="h-3.5 w-3.5 text-emerald-400" />
          {template.support}
        </span>
        <span className="inline-flex items-center gap-1.5">
          <Sparkles className="h-3.5 w-3.5 text-sky-300" />
          Commercial License Included
        </span>
        <span className="inline-flex items-center gap-1.5">
          <Check className="h-3.5 w-3.5 text-emerald-400" />
          Ready for Vercel Deploy
        </span>
      </Reveal>
    </div>
  );
}
