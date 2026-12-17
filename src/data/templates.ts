export type TemplateCategory =
  | "SaaS & Tech"
  | "3D & Interactive"
  | "Agency & Portfolio"
  | "E-Commerce"
  | "Landing Pages";

export interface TemplateSectionSpec {
  code: string;
  title: string;
  summary: string;
  interaction: string;
}

export interface TemplateItem {
  slug: string;
  name: string;
  category: TemplateCategory;
  price: number;
  badge: "Pro" | "Interactive" | "Bestseller" | "New";
  sortTags: ("featured" | "popular" | "recent")[];
  image: string;
  pagesSummary: string;
  bundleSize: string;
  tagline: string;
  description: string;
  lighthouseScore: number;
  techStack: string[];
  palette: { name: string; hex: string }[];
  highlights: { label: string; value: string; detail: string }[];
  sections: TemplateSectionSpec[];
  included: string[];
  support: string;
  checkoutUrl?: string;
  previewTheme: {
    bg: string;
    accent: string;
    accent2: string;
    layout:
      | "saas"
      | "showroom"
      | "editorial"
      | "commerce"
      | "diagram"
      | "studio"
      | "fintech"
      | "audio"
      | "terminal"
      | "hospitality"
      | "architecture"
      | "craft";
    headline: string;
    subline: string;
  };
}

export const templateCategories: ("All" | TemplateCategory)[] = [
  "All",
  "SaaS & Tech",
  "3D & Interactive",
  "Agency & Portfolio",
  "E-Commerce",
  "Landing Pages",
];

export const templates: TemplateItem[] = [
  {
    slug: "velox-ai-saas",
    name: "Velox AI Platform",
    category: "SaaS & Tech",
    price: 79,
    badge: "Bestseller",
    sortTags: ["featured", "popular"],
    image: "/templates/velox-ai-saas.jpg",
    pagesSummary: "6 Sections · Pricing & Docs Ready",
    bundleSize: "112 kB First Load",
    tagline:
      "High-converting dark SaaS landing page with glass bento metrics, interactive pricing & zero-lag motion.",
    description:
      "Built for AI startups, API products, and developer tools that need instant enterprise trust. Combines obsidian glass bento cards, live latency visualizers, and conversion-tested hero hierarchy.",
    lighthouseScore: 99,
    techStack: ["Next.js 15", "TypeScript", "Tailwind CSS", "Lucide Icons"],
    palette: [
      { name: "Obsidian Void", hex: "#06080F" },
      { name: "Electric Cyan", hex: "#38BDF8" },
      { name: "Neural Indigo", hex: "#818CF8" },
      { name: "Ice Glass", hex: "#F8FAFC" },
    ],
    highlights: [
      { label: "Conversion Hero", value: "3s Clarity", detail: "Dual CTA + live metric proof above the fold." },
      { label: "GPU Motion", value: "60 FPS", detail: "Zero heavy WebGL — silky smooth on mobile." },
      { label: "Easy Edits", value: "1 Data File", detail: "Update plans, copy & links from clean TS config." },
    ],
    sections: [
      {
        code: "01",
        title: "Obsidian Hero & Live Inference Visual",
        summary: "Above-the-fold value proposition paired with floating neural latency bento cards and dual CTAs.",
        interaction: "Cursor spotlight + glass sheen CTA",
      },
      {
        code: "02",
        title: "Interactive Bento Capability Grid",
        summary: "6 modular feature tiles highlighting uptime, latency benchmarks, SDK integrations, and SOC-2 readiness.",
        interaction: "Scroll-reveal stagger + hover rim glow",
      },
      {
        code: "03",
        title: "Monthly / Annual Pricing Switcher",
        summary: "3-tier SaaS pricing matrix with animated billing toggle, savings badges, and enterprise contact path.",
        interaction: "Smooth glass toggle + highlight tier",
      },
      {
        code: "04",
        title: "FAQ Accordion & API Waitlist Capture",
        summary: "Expandable buyer objection handler plus built-in API route ready to connect Resend or Discord.",
        interaction: "Zero-layout-shift accordion",
      },
    ],
    included: [
      "Full Next.js 15 + TypeScript + Tailwind source code",
      "Responsive desktop, tablet & mobile layouts",
      "Interactive pricing toggle & bento metric widgets",
      "SEO metadata, OpenGraph & sitemap configuration",
      "1-click Vercel deployment guide",
    ],
    support: "14-day setup & bug-fix support included.",
    previewTheme: {
      bg: "from-slate-950 via-indigo-950/70 to-zinc-950",
      accent: "#38BDF8",
      accent2: "#818CF8",
      layout: "saas",
      headline: "SHIP AI 10X FASTER",
      subline: "Zero-latency inference for modern engineering teams.",
    },
  },
  {
    slug: "apex-motor-showroom",
    name: "Apex Configurator",
    category: "3D & Interactive",
    price: 119,
    badge: "Interactive",
    sortTags: ["featured", "recent", "popular"],
    image: "/templates/apex-motor-showroom.jpg",
    pagesSummary: "5 Sections · Live Spec Switcher",
    bundleSize: "118 kB First Load",
    tagline:
      "Interactive product showroom with live colorway switcher, telemetry specs, and reservation flow.",
    description:
      "Designed for automotive, EV, robotics, and flagship hardware launches. Delivers a dramatic dark studio showroom with crisp interactive spec controls—without bogging down mobile browsers.",
    lighthouseScore: 97,
    techStack: ["Next.js 15", "TypeScript", "Tailwind CSS", "GPU CSS Motion"],
    palette: [
      { name: "Carbon Black", hex: "#09090B" },
      { name: "Apex Orange", hex: "#FB923C" },
      { name: "Signal Amber", hex: "#FACC15" },
      { name: "Titanium", hex: "#E4E4E7" },
    ],
    highlights: [
      { label: "Colorway Switcher", value: "Instant", detail: "Swap studio finishes & trims with zero flicker." },
      { label: "Telemetry Panel", value: "Monospace UI", detail: "0–100, range & power readouts with animated bars." },
      { label: "Reservation CTA", value: "Lead Ready", detail: "Built-in test-drive / pre-order modal form." },
    ],
    sections: [
      {
        code: "01",
        title: "Studio Hero & Oversized Typographic Backdrop",
        summary: "Full-bleed dark studio vehicle/product stage framed by monumental typography and glass HUD overlays.",
        interaction: "Parallax depth tilt on pointer move",
      },
      {
        code: "02",
        title: "Live Colorway & Trim Configurator",
        summary: "Interactive swatch selector allowing buyers to compare editions, wheel/material specs, and pricing.",
        interaction: "Optical wipe swap + spec counter",
      },
      {
        code: "03",
        title: "Engineering & Performance Breakdown",
        summary: "Clean technical spec table paired with visual callout cards for aerodynamics, battery, and materials.",
        interaction: "Scroll-reveal telemetry bars",
      },
      {
        code: "04",
        title: "Private Viewing & Pre-Order Inquiry",
        summary: "High-trust booking form capturing trim selection, location, and contact details directly.",
        interaction: "Auto-prefilled trim summary",
      },
    ],
    included: [
      "Interactive colorway & trim configurator source code",
      "Telemetry HUD & spec comparison components",
      "Optimized image gallery pipeline (zero lag)",
      "Mobile swipe-friendly showcase layout",
      "Full documentation & Vercel deploy setup",
    ],
    support: "14-day setup & customization guidance included.",
    previewTheme: {
      bg: "from-zinc-900 via-orange-950/50 to-black",
      accent: "#FB923C",
      accent2: "#FACC15",
      layout: "showroom",
      headline: "APEX R-900",
      subline: "Interactive spec & colorway configurator.",
    },
  },
  {
    slug: "kinetix-studio-folio",
    name: "Kinetix Studio",
    category: "Agency & Portfolio",
    price: 69,
    badge: "Pro",
    sortTags: ["featured", "popular"],
    image: "/templates/kinetix-studio-folio.jpg",
    pagesSummary: "5 Sections · Case Study Template",
    bundleSize: "106 kB First Load",
    tagline:
      "High-fashion dark portfolio engineered for design studios, agencies, and independent founders.",
    description:
      "Put your best work front and center with editorial restraint. Includes a filterable case-study index, dedicated project story template, and a retainer-ready inquiry block.",
    lighthouseScore: 100,
    techStack: ["Next.js 15", "TypeScript", "Tailwind CSS"],
    palette: [
      { name: "Editorial Ink", hex: "#0A0A0C" },
      { name: "Chrome White", hex: "#FAFAFA" },
      { name: "Silver Mist", hex: "#A1A1AA" },
      { name: "Prism Violet", hex: "#C084FC" },
    ],
    highlights: [
      { label: "Speed Score", value: "100 / 100", detail: "Ultra-lean editorial code with instant page transitions." },
      { label: "Case Studies", value: "Dynamic", detail: "Add new client projects via one clean TS array." },
      { label: "Agency Positioning", value: "High-Ticket", detail: "Crafted to command $5k–$20k client retainers." },
    ],
    sections: [
      {
        code: "01",
        title: "Sculptural Editorial Hero",
        summary: "Statement display headline paired with sculptural glass centerpiece and live availability status.",
        interaction: "Magnetic glass pill navigation",
      },
      {
        code: "02",
        title: "Selected Work Masonry Grid",
        summary: "Asymmetric editorial portfolio grid with discipline filters (Brand, Web, Motion, Product).",
        interaction: "Smooth hover zoom + cursor VIEW pill",
      },
      {
        code: "03",
        title: "Capabilities & Retainer Models",
        summary: "Clear agency service breakdown showing deliverables, timelines, and transparent engagement tiers.",
        interaction: "Scroll-reveal staggered cards",
      },
      {
        code: "04",
        title: "Project Brief & Direct Booking",
        summary: "Minimalist studio inquiry section with scope selector and instant confirmation state.",
        interaction: "Validated API submission",
      },
    ],
    included: [
      "Filterable case-study gallery & detail route",
      "Editorial typography & dark glass token system",
      "Built-in lead capture & scope selector form",
      "100/100 Lighthouse performance baseline",
    ],
    support: "14-day setup & deployment support included.",
    previewTheme: {
      bg: "from-neutral-950 via-zinc-900 to-black",
      accent: "#FAFAFA",
      accent2: "#A1A1AA",
      layout: "studio",
      headline: "DESIGN THAT CONVERTS",
      subline: "Editorial dark portfolio for creative studios.",
    },
  },
  {
    slug: "aero-sneaker-drop",
    name: "Aero Drop Storefront",
    category: "E-Commerce",
    price: 89,
    badge: "Pro",
    sortTags: ["featured", "popular", "recent"],
    image: "/templates/aero-sneaker-drop.jpg",
    pagesSummary: "5 Sections · Cart Drawer & Sizes",
    bundleSize: "115 kB First Load",
    tagline:
      "High-impact DTC product drop storefront with size selector, editorial lookbook, and slide-over bag.",
    description:
      "Crafted for footwear, apparel, and limited-edition hardware drops. Features floating glass product controls, instant size/color switching, and plug-and-play external checkout support.",
    lighthouseScore: 98,
    techStack: ["Next.js 15", "TypeScript", "Tailwind CSS"],
    palette: [
      { name: "Studio Espresso", hex: "#140E0C" },
      { name: "Terracotta Flame", hex: "#F97316" },
      { name: "Warm Sand", hex: "#FDE68A" },
      { name: "Pure Chalk", hex: "#FAF5F0" },
    ],
    highlights: [
      { label: "Drop UI", value: "Instant Size", detail: "Interactive US/EU size grid with live stock tags." },
      { label: "Slide-Over Bag", value: "Zero Reload", detail: "Smooth glass cart drawer with subtotal calculation." },
      { label: "Checkout Ready", value: "Any Gateway", detail: "Link straight to Stripe, Gumroad, or LemonSqueezy." },
    ],
    sections: [
      {
        code: "01",
        title: "Hero Product Stage & Floating Size Card",
        summary: "Full-bleed sculptural product visual paired with an interactive glass quick-buy panel.",
        interaction: "Variant switch + elastic glass CTA",
      },
      {
        code: "02",
        title: "Material & Craft Anatomy Strip",
        summary: "Visual breakdown highlighting key materials, weight, and engineering specs in clean bento cards.",
        interaction: "Scroll-reveal spec callouts",
      },
      {
        code: "03",
        title: "Editorial Lookbook Gallery",
        summary: "Responsive widescreen lifestyle showcase engineered for crisp high-DPI photography.",
        interaction: "Smooth hover lens reveal",
      },
      {
        code: "04",
        title: "Slide-Over Cart Drawer & Drop Alerts",
        summary: "Persistent client cart state plus early-access email capture for upcoming colorways.",
        interaction: "Glass drawer slide + item counter",
      },
    ],
    included: [
      "Product showcase + interactive size/color selector",
      "Slide-over glass cart drawer component",
      "Editorial lookbook & material breakdown sections",
      "Ready to connect Stripe / Gumroad / LemonSqueezy",
    ],
    support: "14-day setup & link integration support included.",
    previewTheme: {
      bg: "from-stone-950 via-amber-950/40 to-zinc-950",
      accent: "#F97316",
      accent2: "#FDE68A",
      layout: "commerce",
      headline: "VELOCITY 01",
      subline: "Engineered carbon-plate drop storefront.",
    },
  },
  {
    slug: "core-architecture-explainer",
    name: "CoreTech Explainer",
    category: "3D & Interactive",
    price: 99,
    badge: "Interactive",
    sortTags: ["featured", "recent"],
    image: "/templates/core-architecture-explainer.jpg",
    pagesSummary: "5 Sections · Isometric Diagram",
    bundleSize: "110 kB First Load",
    tagline:
      "Interactive isometric technical diagram & product walkthrough built for cloud, AI & infra startups.",
    description:
      "Turn complex backend systems into a crystal-clear visual story buyers understand in 5 seconds. Crisp vector rendering stays razor-sharp on 4K displays and butter-smooth on phones.",
    lighthouseScore: 99,
    techStack: ["Next.js 15", "TypeScript", "Interactive SVG", "Tailwind CSS"],
    palette: [
      { name: "Deep Slate", hex: "#070B14" },
      { name: "Fiber Cyan", hex: "#22D3EE" },
      { name: "Signal Emerald", hex: "#34D399" },
      { name: "Sapphire Glow", hex: "#3B82F6" },
    ],
    highlights: [
      { label: "Zero WebGL", value: "Pure Vector", detail: "Isometric precision with 0 GPU fan spin or lag." },
      { label: "Clickable Nodes", value: "Live Readout", detail: "Inspect each infrastructure layer interactively." },
      { label: "JSON Driven", value: "Modular", detail: "Edit node labels and metrics in seconds." },
    ],
    sections: [
      {
        code: "01",
        title: "Isometric Hero Architecture Stage",
        summary: "Stacked translucent server & data layers illuminated by clean fiber-optic flow lines.",
        interaction: "Clickable layer highlight + readout",
      },
      {
        code: "02",
        title: "Step-by-Step Pipeline Walkthrough",
        summary: "Scroll-linked narrative explaining ingest, compute, security, and global edge delivery.",
        interaction: "Sequential scroll-reveal cards",
      },
      {
        code: "03",
        title: "Benchmark & SLA Comparison Table",
        summary: "Clear technical comparison highlighting throughput, cold-start speed, and cost savings.",
        interaction: "Highlight column & monospace metrics",
      },
      {
        code: "04",
        title: "Developer Quickstart & Enterprise Demo",
        summary: "Copyable SDK snippet paired with direct architecture review booking form.",
        interaction: "1-click code copy + toast feedback",
      },
    ],
    included: [
      "Interactive isometric architecture visual & node panel",
      "Scroll-revealed technical narrative sections",
      "Zero-WebGL crisp vector graphics pipeline",
      "Easy JSON-driven configuration & full source code",
    ],
    support: "14-day setup & diagram customization help.",
    previewTheme: {
      bg: "from-slate-950 via-cyan-950/50 to-zinc-950",
      accent: "#22D3EE",
      accent2: "#34D399",
      layout: "diagram",
      headline: "SYSTEM ARCHITECTURE",
      subline: "Interactive isometric explainer for tech teams.",
    },
  },
  {
    slug: "pulse-waitlist-launch",
    name: "Pulse Launch Page",
    category: "Landing Pages",
    price: 45,
    badge: "New",
    sortTags: ["recent", "popular"],
    image: "/templates/pulse-waitlist-launch.jpg",
    pagesSummary: "4 Sections · Waitlist API Ready",
    bundleSize: "102 kB First Load",
    tagline:
      "Ultra-fast product launch & waitlist page crafted to validate ideas and maximize early signups.",
    description:
      "Built for indie makers, mobile apps, and stealth startups launching fast. Features a luminous glass waitlist capsule, crisp feature storytelling, and an instant API capture endpoint.",
    lighthouseScore: 100,
    techStack: ["Next.js 15", "TypeScript", "Tailwind CSS"],
    palette: [
      { name: "Stealth Charcoal", hex: "#07090B" },
      { name: "Pulse Emerald", hex: "#34D399" },
      { name: "Horizon Sky", hex: "#38BDF8" },
      { name: "Clean White", hex: "#FFFFFF" },
    ],
    highlights: [
      { label: "Launch Speed", value: "< 30 Mins", detail: "Edit one config file and deploy live on Vercel." },
      { label: "Waitlist API", value: "Included", detail: "Built-in Next.js endpoint ready for webhook/email." },
      { label: "Lighthouse", value: "100 / 100", detail: "Instant mobile load for viral X/ProductHunt traffic." },
    ],
    sections: [
      {
        code: "01",
        title: "Beam Hero & Glass Waitlist Capsule",
        summary: "High-contrast headline with inline email capture pill and live early-access counter.",
        interaction: "Instant inline validation & success glow",
      },
      {
        code: "02",
        title: "3-Pillar Product Teaser Grid",
        summary: "Focused glass cards highlighting core benefits without overwhelming first-time visitors.",
        interaction: "Staggered scroll reveal",
      },
      {
        code: "03",
        title: "Founder Note & Launch Roadmap",
        summary: "Build immediate human trust with a transparent milestone timeline (Alpha, Beta, Public).",
        interaction: "Active milestone pulse indicator",
      },
      {
        code: "04",
        title: "Minimal FAQ & Social Footer",
        summary: "Quick answers for early adopters plus X, Discord, and press contact links.",
        interaction: "Smooth glass accordion",
      },
    ],
    included: [
      "Conversion-focused hero + inline waitlist form",
      "Next.js API route for email/Discord notifications",
      "Dark high-contrast typography & glass tokens",
      "1-click Vercel deploy setup",
    ],
    support: "7-day setup & deployment support included.",
    previewTheme: {
      bg: "from-zinc-950 via-emerald-950/40 to-black",
      accent: "#34D399",
      accent2: "#38BDF8",
      layout: "editorial",
      headline: "LAUNCH IN HOURS",
      subline: "Zero-bloat waitlist & product launch kit.",
    },
  },
  {
    slug: "lumina-fintech-vault",
    name: "Lumina Fintech Vault",
    category: "SaaS & Tech",
    price: 95,
    badge: "Bestseller",
    sortTags: ["featured", "popular", "recent"],
    image: "/templates/lumina-fintech-vault.jpg",
    pagesSummary: "6 Sections · Yield Calculator UI",
    bundleSize: "114 kB First Load",
    tagline:
      "Modern fintech & global treasury template with translucent liquid-glass metal cards and APY tools.",
    description:
      "Engineered for high-trust fintech startups, neo-banks, and B2B treasury platforms. Combines luxury obsidian-emerald glass card visuals with crisp compliance and yield storytelling.",
    lighthouseScore: 99,
    techStack: ["Next.js 15", "TypeScript", "Tailwind CSS", "Vector Charts"],
    palette: [
      { name: "Vault Obsidian", hex: "#050A09" },
      { name: "Emerald Mint", hex: "#10B981" },
      { name: "Liquidity Cyan", hex: "#38BDF8" },
      { name: "Platinum", hex: "#E2E8F0" },
    ],
    highlights: [
      { label: "Visual Trust", value: "Bank-Grade", detail: "Clean security badges & compliance layout." },
      { label: "Yield Widget", value: "Interactive", detail: "Let founders preview annual treasury returns live." },
      { label: "Multi-Currency", value: "Global UI", detail: "USD / EUR / GBP account switcher showcase." },
    ],
    sections: [
      {
        code: "01",
        title: "Liquid-Glass Metal Card Hero",
        summary: "Dual frosted obsidian-emerald corporate cards paired with a sharp treasury headline.",
        interaction: "3D hover card tilt + prism sheen",
      },
      {
        code: "02",
        title: "Interactive APY & Fee Savings Calculator",
        summary: "Slider-driven glass panel showing projected annual yield vs. traditional banking.",
        interaction: "Real-time reactive calculation",
      },
      {
        code: "03",
        title: "Security, Custody & Compliance Grid",
        summary: "Structured trust architecture covering encryption, role permissions, and audit trails.",
        interaction: "Scroll-reveal verification cards",
      },
      {
        code: "04",
        title: "Account Onboarding Inquiry",
        summary: "Clean business application & demo request form ready for CRM or webhook forwarding.",
        interaction: "Structured validation & confirmation",
      },
    ],
    included: [
      "Glass corporate card showcase & hero section",
      "Interactive treasury yield calculator UI",
      "Security & compliance trust architecture",
      "Responsive navigation, SEO & full source code",
    ],
    support: "14-day setup & deployment support included.",
    previewTheme: {
      bg: "from-slate-950 via-emerald-950/50 to-zinc-950",
      accent: "#10B981",
      accent2: "#38BDF8",
      layout: "fintech",
      headline: "GLOBAL TREASURY OS",
      subline: "Instant multi-currency cards & 4.9% APY vault.",
    },
  },
  {
    slug: "nebula-spatial-audio",
    name: "Nebula Spatial Audio",
    category: "3D & Interactive",
    price: 129,
    badge: "Interactive",
    sortTags: ["featured", "recent"],
    image: "/templates/nebula-spatial-audio.jpg",
    pagesSummary: "5 Sections · Acoustic Visualizer",
    bundleSize: "116 kB First Load",
    tagline:
      "Flagship acoustic hardware showcase with glowing glass soundwave rings and sound-mode toggles.",
    description:
      "Crafted for consumer electronics, studio headphones, and spatial audio software launches. Delivers Apple-tier dark product storytelling with zero-lag GPU waveform visuals.",
    lighthouseScore: 98,
    techStack: ["Next.js 15", "TypeScript", "Tailwind CSS", "GPU CSS Motion"],
    palette: [
      { name: "Acoustic Void", hex: "#08060D" },
      { name: "Neon Magenta", hex: "#E879F9" },
      { name: "Spatial Cyan", hex: "#38BDF8" },
      { name: "Brushed Titanium", hex: "#D4D4D8" },
    ],
    highlights: [
      { label: "Acoustic UI", value: "Mode Toggle", detail: "Switch ANC, Transparency & Spatial Studio visually." },
      { label: "Product Cinema", value: "High-DPI", detail: "Dramatic hardware framing that pops on dark OLEDs." },
      { label: "Zero Frame Drop", value: "60 FPS", detail: "Pure GPU CSS wave animations — zero canvas jank." },
    ],
    sections: [
      {
        code: "01",
        title: "Floating Hardware Hero & Neon Rim Glow",
        summary: "Centerpiece matte-titanium headphone stage framed by luminous spatial rings.",
        interaction: "Ambient optical glow + magnetic CTA",
      },
      {
        code: "02",
        title: "Interactive Listening Mode Switcher",
        summary: "Compare Active Noise Cancellation, Studio Reference, and Spatial Cinema profiles live.",
        interaction: "Animated frequency bars & glass pills",
      },
      {
        code: "03",
        title: "Driver, Battery & Build Specs Grid",
        summary: "High-contrast technical bento showcasing 48h battery, lossless DAC, and titanium hinges.",
        interaction: "Scroll-reveal staggered numbers",
      },
      {
        code: "04",
        title: "Edition Picker & Pre-Order Checkout",
        summary: "Select finish edition and proceed directly to checkout link or reservation form.",
        interaction: "Glass swatch toggle",
      },
    ],
    included: [
      "Flagship hardware hero + acoustic visualizer UI",
      "Interactive listening-mode comparison toggle",
      "Editorial spec bento & edition selector",
      "Pre-order capture & external checkout hook",
    ],
    support: "14-day setup & visual tuning support included.",
    previewTheme: {
      bg: "from-zinc-950 via-fuchsia-950/50 to-slate-950",
      accent: "#E879F9",
      accent2: "#38BDF8",
      layout: "audio",
      headline: "NEBULA PRO-X",
      subline: "Spatial studio acoustics with zero-lag visualizers.",
    },
  },
  {
    slug: "solstice-architecture",
    name: "Halden Peaks Residences",
    category: "Agency & Portfolio",
    price: 109,
    badge: "Interactive",
    sortTags: ["featured", "popular", "recent"],
    image: "/templates/halden-peaks-hero.webp",
    pagesSummary: "48-Floor Scroll Flight · Standalone HTML",
    bundleSize: "WebCodecs + Parallax",
    tagline:
      "Cinematic 48-floor alpine residence vertical scroll flight with live altitude counter, pinned hotspots, and twilight trace.",
    description:
      "Flagship luxury architecture & real-estate vertical tour for Halden Peaks Residences. Scrubs seamlessly from the snowy Upper Valley up through Private Arrival, 24/7 Ski Valet, Fireside Bar, Floor 32 Residence, and the Summit Infinity Pool with real-time golden-hour lighting progression.",
    lighthouseScore: 99,
    techStack: ["WebCodecs API", "mp4box.js", "7-Layer Parallax", "Standalone HTML/CSS"],
    palette: [
      { name: "Alpine Navy", hex: "#294477" },
      { name: "Periwinkle Dusk", hex: "#475787" },
      { name: "Summit Lavender", hex: "#B9ACD8" },
      { name: "Snow Linen", hex: "#E8E7EE" },
    ],
    highlights: [
      { label: "48-Floor Flight", value: "5 Video Clips", detail: "Multi-worker WebCodecs film scrub blended with 7 depth plates." },
      { label: "Spatial Callouts", value: "9 Pinned Tags", detail: "World-anchored amenity markers track perspective smoothly." },
      { label: "Golden Hour", value: "Live Timeline", detail: "Real-time 16:00 → 20:30 dusk lighting & summit light trace." },
    ],
    sections: [
      {
        code: "01",
        title: "Upper Valley Hero & Vertical Tower Ascent",
        summary: "Twilight alpine tower introduction with editorial serif reveal, altitude rail, and damped scroll flight.",
        interaction: "Damped 7-layer zoom + blur entrance",
      },
      {
        code: "02",
        title: "Arrival, 24/7 Ski Valet & Fireside Lounge",
        summary: "Descend into the ground-floor arrival lobby and residents' lounge with world-pinned concierge markers.",
        interaction: "World-mapped floating spatial tags",
      },
      {
        code: "03",
        title: "Floor 32 & Panoramic Residences + Dusk Scrubber",
        summary: "Animated rolling floor counter (01 → 48), 245 m² residence specs, and interactive sunset time scrubber.",
        interaction: "Rolling level counter + dusk timeline",
      },
      {
        code: "04",
        title: "Summit Rooftop Pool & Light Trace Finale",
        summary: "Ascend to the rooftop infinity pool & private dining deck as a vertical light beam traces the facade.",
        interaction: "Scroll-linked facade light trace",
      },
    ],
    included: [
      "Complete self-contained Halden Peaks Residences scroll flight",
      "3-worker parallel WebCodecs frame encoder & damped camera engine",
      "Rolling floor counter, spatial tags & sunset timeline HUD",
      "Reduced-motion fallback & responsive desktop/mobile framing",
    ],
    support: "14-day setup, asset swap & deployment support included.",
    previewTheme: {
      bg: "from-slate-950 via-indigo-950/60 to-black",
      accent: "#B9ACD8",
      accent2: "#3667A8",
      layout: "architecture",
      headline: "HALDEN PEAKS",
      subline: "48 floors of timber, glass & alpine light.",
    },
  },
  {
    slug: "matcha-craft-atelier",
    name: "Stone Mill Matcha",
    category: "E-Commerce",
    price: 95,
    badge: "Interactive",
    sortTags: ["featured", "recent", "popular"],
    image: "/templates/matcha-craft-atelier.jpg",
    pagesSummary: "4-Beat Scroll Film · Standalone HTML",
    bundleSize: "WebCodecs + Lenis",
    tagline:
      "Cinematic 4-beat scroll-scrubbed matcha experience (Grind, Pour, Sip, Shop) powered by WebCodecs & Lenis.",
    description:
      "Flagship standalone landing page for 'LEAF / STILL' stone-ground matcha. Scrubs a continuous 250-frame 1080p film through Grind, Pour, and Sip with masked rising typography, auto-pour timing, and a smooth blur-dissolve Shop reveal.",
    lighthouseScore: 99,
    techStack: ["WebCodecs API", "mp4box.js", "Lenis Smooth Scroll", "Standalone HTML/CSS"],
    palette: [
      { name: "Warm Stage", hex: "#FAF6F3" },
      { name: "Matcha Subject", hex: "#98A648" },
      { name: "Deep Stone", hex: "#3C4732" },
      { name: "Forest Ink", hex: "#1A2817" },
    ],
    highlights: [
      { label: "4-Beat Film", value: "250 Frames", detail: "Zero-cut WebCodecs LRU bitmap cache scrubbed by Lenis." },
      { label: "Masked Type", value: "Stone / ground", detail: "Rising typography masked cleanly behind the exploding mill." },
      { label: "Shop Reveal", value: "Blur Dissolve", detail: "Staggered word blur-in, SVG swoosh draw & 4 tin cards." },
    ],
    sections: [
      {
        code: "01",
        title: "Beat 1: Grind & Mill Explode",
        summary: "Seamless hero loop transitions into scroll-scrubbed stone separation with rising 'Stone / ground' masked behind the mill.",
        interaction: "WebCodecs scrub + masked typography",
      },
      {
        code: "02",
        title: "Beat 2: Pour & Self-Brewing Clock",
        summary: "Camera cranes down with falling powder; once docked, hot water pours automatically in 2.4s and rewinds on scroll-back.",
        interaction: "Auto-pour clock + multiply headline",
      },
      {
        code: "03",
        title: "Beat 3: Sip Handoff Loop",
        summary: "Follows the green drip down to a wide ceramic plate and seamlessly hands off into the continuous ripple loop.",
        interaction: "Frame-exact loop handoff",
      },
      {
        code: "04",
        title: "Beat 4: Find Your Bowl Shop",
        summary: "Blur-dissolves into the centred ceramic bowl flanked by 4 matcha tin cards, drawn SVG swoosh, popping stars, and bag state.",
        interaction: "Hysteresis blur-in + SVG draw",
      },
    ],
    included: [
      "Complete self-contained Stone Mill Matcha landing page",
      "WebCodecs + mp4box Web Worker frame-cache engine",
      "Desktop 1440×900 cover/contain & 390×844 mobile portrait layouts",
      "Reduced-motion fallback & interactive bag/like states",
    ],
    support: "14-day setup, asset swap & deployment support included.",
    previewTheme: {
      bg: "from-neutral-950 via-lime-950/45 to-zinc-950",
      accent: "#98A648",
      accent2: "#CCD5A3",
      layout: "craft",
      headline: "STONE MILL MATCHA",
      subline: "Leaf / Still · Four-beat scroll film.",
    },
  },
  {
    slug: "forge-dev-cloud",
    name: "Forge Dev Cloud",
    category: "Landing Pages",
    price: 49,
    badge: "New",
    sortTags: ["recent", "featured"],
    image: "/templates/forge-dev-cloud.jpg",
    pagesSummary: "5 Sections · Live CLI Terminal",
    bundleSize: "105 kB First Load",
    tagline:
      "Developer-first CLI & edge cloud launch page with copyable terminal and global latency map.",
    description:
      "Win over senior engineers in 3 seconds with zero fluff. Features a luminous frosted-glass terminal command switcher, global edge PoP metrics, and transparent usage pricing.",
    lighthouseScore: 100,
    techStack: ["Next.js 15", "TypeScript", "Tailwind CSS", "JetBrains Mono"],
    palette: [
      { name: "Terminal Black", hex: "#05070C" },
      { name: "Edge Sky", hex: "#38BDF8" },
      { name: "Deploy Violet", hex: "#A855F7" },
      { name: "Success Green", hex: "#34D399" },
    ],
    highlights: [
      { label: "Live CLI", value: "1-Click Copy", detail: "Switch npm / pnpm / bun / curl commands smoothly." },
      { label: "Edge Visual", value: "35+ Regions", detail: "Clean glowing network strip showing sub-20ms pings." },
      { label: "Dev Ready", value: "100 / 100", detail: "Monospace polish engineers immediately respect." },
    ],
    sections: [
      {
        code: "01",
        title: "Frosted 3D Terminal Hero",
        summary: "Sharp headline next to a live frosted-glass CLI window showing a 3.8s production deploy.",
        interaction: "Package-manager tab switch + copy",
      },
      {
        code: "02",
        title: "Global Edge Network Latency Strip",
        summary: "Real-feeling regional ping readout (US-East, Frankfurt, Tokyo, Singapore) in glass pills.",
        interaction: "Scroll-reveal telemetry strip",
      },
      {
        code: "03",
        title: "Workflow Comparison & Developer Features",
        summary: "Git push previews, instant rollbacks, edge functions, and zero-config SSL.",
        interaction: "Spotlight hover bento cards",
      },
      {
        code: "04",
        title: "Usage Pricing & Team Access CTA",
        summary: "Hobby Free, Pro, and Scale tiers designed for effortless self-serve conversion.",
        interaction: "Glass pricing highlight",
      },
    ],
    included: [
      "Interactive CLI command switcher & copy button",
      "Global edge latency & feature bento sections",
      "Developer pricing matrix & FAQ accordion",
      "100/100 Lighthouse baseline source code",
    ],
    support: "7-day setup & deployment support included.",
    previewTheme: {
      bg: "from-zinc-950 via-sky-950/50 to-black",
      accent: "#38BDF8",
      accent2: "#A855F7",
      layout: "terminal",
      headline: "DEPLOY IN 4 SECONDS",
      subline: "Git-native edge cloud built for fast teams.",
    },
  },
  {
    slug: "obsidian-yacht-charter",
    name: "Obsidian Charter",
    category: "Landing Pages",
    price: 109,
    badge: "Pro",
    sortTags: ["popular", "featured"],
    image: "/templates/obsidian-yacht-charter.jpg",
    pagesSummary: "5 Sections · Charter Booking Bar",
    bundleSize: "111 kB First Load",
    tagline:
      "Ultra-luxury Mediterranean yacht charter & hospitality showcase with bespoke itinerary booking.",
    description:
      "Designed for superyacht charters, private aviation, and 5-star coastal resorts. Combines cinematic twilight sapphire photography with discreet floating glass booking bars.",
    lighthouseScore: 99,
    techStack: ["Next.js 15", "TypeScript", "Tailwind CSS"],
    palette: [
      { name: "Midnight Sapphire", hex: "#060B17" },
      { name: "Horizon Blue", hex: "#60A5FA" },
      { name: "Deck Gold", hex: "#F5D08A" },
      { name: "Seafoam White", hex: "#F1F5F9" },
    ],
    highlights: [
      { label: "Cinema Hero", value: "Full-Bleed", detail: "Editorial hospitality framing built for high-net-worth guests." },
      { label: "Voyage Selector", value: "Interactive", detail: "Filter routes across Monaco, Amalfi & Greek Isles." },
      { label: "Concierge Flow", value: "Direct Lead", detail: "Structured date, guest count & vessel inquiry form." },
    ],
    sections: [
      {
        code: "01",
        title: "Cinematic Twilight Bow Hero & Voyage Bar",
        summary: "Dramatic maritime hero framed by bold editorial display type and a glass booking bar.",
        interaction: "Optical glass booking pill",
      },
      {
        code: "02",
        title: "Signature Fleet & Specifications",
        summary: "Showcase vessel length, cabins, crew count, and cruising speed in luxury glass cards.",
        interaction: "Hover lens zoom + quick specs",
      },
      {
        code: "03",
        title: "Curated Mediterranean Itineraries",
        summary: "Day-by-day route highlights across Monaco, Amalfi Coast, Capri, and Cyclades.",
        interaction: "Scroll-reveal voyage timeline",
      },
      {
        code: "04",
        title: "Private Charter Concierge Request",
        summary: "High-touch booking form capturing dates, guests, preferred yacht, and special requests.",
        interaction: "Instant confirmation & webhook ready",
      },
    ],
    included: [
      "Fleet showcase & destination itinerary layouts",
      "Private charter date & guest booking inquiry",
      "Editorial hospitality typography & dark glass theme",
      "Full Next.js + Tailwind source code & setup guide",
    ],
    support: "14-day setup & customization guidance included.",
    previewTheme: {
      bg: "from-slate-950 via-blue-950/65 to-black",
      accent: "#60A5FA",
      accent2: "#E2E8F0",
      layout: "hospitality",
      headline: "NOTHING BETWEEN SEA",
      subline: "Private Mediterranean charters & bespoke voyages.",
    },
  },
  {
    slug: "maison-levain-bakery",
    name: "Maison Levain Bakery",
    category: "3D & Interactive",
    price: 119,
    badge: "Interactive",
    sortTags: ["featured", "popular", "recent"],
    image: "/templates/maison-levain-bakery.webp",
    pagesSummary: "3D WebGL Tour · 6 Rooms + Box",
    bundleSize: "WebGL + WebCodecs",
    tagline:
      "Interactive 3D Parisian bakery walkthrough with live lighting & oven switches, WASD room tours, and pastry box builder.",
    description:
      "Step inside a handcrafted Parisian boulangerie built with custom WebGL ratio-lighting shaders. Toggle overhead lamps, stone-deck ovens, and doors live in cutaway 3D view, inspect the architectural floorplan, or walk through 6 rooms and tap pastry pins to fill your box.",
    lighthouseScore: 98,
    techStack: ["WebGL Shader", "WebCodecs API", "mp4box.js", "Standalone HTML/CSS"],
    palette: [
      { name: "Warm Cream", hex: "#FBF4E2" },
      { name: "Croissant Butter", hex: "#F1D58A" },
      { name: "Crust Cocoa", hex: "#5A3418" },
      { name: "Espresso Ink", hex: "#2A1C12" },
    ],
    highlights: [
      { label: "Live Switches", value: "WebGL Shader", detail: "Toggle lamps, stone ovens, shelves & door with real lighting ratios." },
      { label: "3 View Modes", value: "3D · Walk · Plan", detail: "Switch smoothly between dollhouse cutaway, first-person walk & plan." },
      { label: "Pastry Box", value: "Interactive Cart", detail: "Tap counter pins across rooms to assemble a custom bakery box." },
    ],
    sections: [
      {
        code: "01",
        title: "Cutaway 3D Dollhouse & Live Switches",
        summary: "Roof-off isometric bakery view with real-time WebGL ratio blending for lights, stone ovens, lamps, shelves, and front door.",
        interaction: "Real-time WebGL shader switchboard",
      },
      {
        code: "02",
        title: "Architectural Floor Plan & Room Pins",
        summary: "Top-down blueprint view with clickable room hotspots for instant camera navigation.",
        interaction: "One-click room teleportation",
      },
      {
        code: "03",
        title: "First-Person 6-Room Walkthrough",
        summary: "Explore Front Door, Counter, Window Seat, Dough Room, and Stone Ovens with drag-to-look and WASD keys.",
        interaction: "WebCodecs room transitions + WASD",
      },
      {
        code: "04",
        title: "Tap-to-Fill Pastry Box Drawer",
        summary: "Click pastry dots on the counter to fill your takeaway box with live item badge and summary panel.",
        interaction: "Interactive hotspot cart drawer",
      },
    ],
    included: [
      "Complete self-contained Maison Levain 3D bakery experience",
      "Custom WebGL multi-layer lighting shader & WebCodecs transition engine",
      "3D Cutaway, Walk (WASD/Drag), and Floorplan navigation modes",
      "Interactive pastry box builder & mobile-friendly room chips",
    ],
    support: "14-day setup, customization & deployment support included.",
    previewTheme: {
      bg: "from-amber-950/60 via-stone-950 to-black",
      accent: "#F1D58A",
      accent2: "#D97706",
      layout: "craft",
      headline: "MAISON LEVAIN",
      subline: "Walk the 3D bakery, flip switches & fill a box.",
    },
  },
  {
    slug: "ember-bun-burger",
    name: "Ember & Bun Burger",
    category: "E-Commerce",
    price: 89,
    badge: "Interactive",
    sortTags: ["featured", "recent", "popular"],
    image: "/templates/ember-bun-burger.webp",
    pagesSummary: "3-Clip Scroll Film · Exploded Burger",
    bundleSize: "WebCodecs + Lenis",
    tagline:
      "Scroll-scrubbed gourmet smash burger launch page with exploded layer anatomy callouts and slow-motion sauce pour.",
    description:
      "Crafted for modern burger bars, cloud kitchens, and viral food launches. Opens with an automated falling burger stack, explodes every seared ingredient on scroll with animated anatomy pins, and transitions into a rich close-up sauce pour.",
    lighthouseScore: 99,
    techStack: ["WebCodecs API", "mp4box.js", "Lenis Smooth Scroll", "Standalone HTML/CSS"],
    palette: [
      { name: "Charred Grill", hex: "#110E09" },
      { name: "Mustard Gold", hex: "#E3B23C" },
      { name: "Toasted Brioche", hex: "#D97706" },
      { name: "Warm Cream", hex: "#F6EEDC" },
    ],
    highlights: [
      { label: "3-Clip Cinema", value: "Zero-Cut Scrub", detail: "Seamless handoff across fall-stack, explode, and sauce-pour clips." },
      { label: "Layer Anatomy", value: "Pinned Callouts", detail: "Animated ingredient labels lock onto brioche, cheddar & smash patty." },
      { label: "Dark Food Art", value: "High Appetite", detail: "Pitch-black culinary backdrop engineered to make food pop." },
    ],
    sections: [
      {
        code: "01",
        title: "Automated Falling Stack & Hero Reveal",
        summary: "Clip A plays automatically on entry as fresh ingredients drop and stack cleanly behind bold display copy.",
        interaction: "Auto-play WebCodecs intro + Lenis",
      },
      {
        code: "02",
        title: "Exploded Layer Anatomy & Callouts",
        summary: "Scroll separates brioche, lettuce, red onion, crinkle pickles, cheddar, and seared patty with floating label lines.",
        interaction: "Scroll-scrubbed explosion + vector pins",
      },
      {
        code: "03",
        title: "Close-Up Signature Sauce Pour",
        summary: "Camera pushes tight onto the glazed smash burger as house sauce cascades in frame-accurate slow motion.",
        interaction: "Continuous 60fps bitmap scrub",
      },
      {
        code: "04",
        title: "Direct Menu & Order CTA Finale",
        summary: "High-contrast ordering finale ready to connect Toast, UberEats, DoorDash, or direct checkout.",
        interaction: "Quick jump controls + responsive nav",
      },
    ],
    included: [
      "Complete self-contained Ember & Bun scroll-film landing page",
      "3-clip WebCodecs worker decoder with 60-frame LRU cache",
      "World-positioned ingredient callout system & flame brand mark",
      "Desktop & mobile responsive typography with Lenis smooth scroll",
    ],
    support: "14-day setup, menu link & asset support included.",
    previewTheme: {
      bg: "from-stone-950 via-amber-950/50 to-black",
      accent: "#E3B23C",
      accent2: "#F97316",
      layout: "commerce",
      headline: "EMBER & BUN",
      subline: "Smashed to order · Scroll-scrubbed build.",
    },
  },
  {
    slug: "nibbo-protein-shop",
    name: "Nibbo! Protein Shop",
    category: "E-Commerce",
    price: 89,
    badge: "New",
    sortTags: ["featured", "recent", "popular"],
    image: "/templates/nibbo-protein-shop.webp",
    pagesSummary: "Tactile DTC Counter · 5 Flavours",
    bundleSize: "Pure JS + SVG Studio",
    tagline:
      "Playful tactile DTC snack storefront with bar-snap interaction, 5 colour-shifting flavours, and illustrated gift-note studio.",
    description:
      "Turn a CPG snack store into an unforgettable hands-on counter. Shoppers switch smoothly across 5 colour-themed 20g protein flavours, snap bars interactively, build a custom mix-and-match box, and design procedural SVG gift-note cards.",
    lighthouseScore: 100,
    techStack: ["Vanilla ES6", "CSS Spring Physics", "Procedural SVG Art", "Standalone HTML/CSS"],
    palette: [
      { name: "Berry Rose", hex: "#F7BDCB" },
      { name: "Snap Pink", hex: "#D55575" },
      { name: "Warm Paper", hex: "#FFF8F3" },
      { name: "Cocoa Ink", hex: "#3A1E1E" },
    ],
    highlights: [
      { label: "5 Flavour Themes", value: "Live Repaint", detail: "Whole storefront morphs colour palettes from Strawberry to Cookie Dough." },
      { label: "Box Builder", value: "Mix & Match", detail: "Add/remove bars with live counter, delivery options & subtotal." },
      { label: "Gift Studio", value: "Procedural SVG", detail: "Custom illustrated gift-note cards generated cleanly in code." },
    ],
    sections: [
      {
        code: "01",
        title: "Tactile Counter & 5-Flavour Colour Dial",
        summary: "Switch between Strawberry Cocoa, Toasted Almond, Blueberry Oat, Honey Vanilla, and Cookie Dough with spring motion.",
        interaction: "Dynamic flavour theme + spring physics",
      },
      {
        code: "02",
        title: "Interactive Bar Snap & Best-Seller Seal",
        summary: "Hands-on product showcase displaying 20g protein nutrition callouts, crisp textures, and animated starburst badge.",
        interaction: "Pointer snap gesture + tactile feedback",
      },
      {
        code: "03",
        title: "Build-Your-Own Box Drawer",
        summary: "Slide-out My Box modal with instant bar quantity controls, quick-swap flavours, and running box count.",
        interaction: "Zero-reload drawer state",
      },
      {
        code: "04",
        title: "Illustrated Gift Notes & Delivery Dialogs",
        summary: "Attach custom code-drawn gift note covers and inspect Brand Story & Morning Van / Evening Courier delivery windows.",
        interaction: "Procedural SVG card art + modals",
      },
    ],
    included: [
      "Complete self-contained Nibbo! interactive DTC storefront",
      "5 flavour palette themes & animated spring counter UI",
      "Interactive My Box cart drawer + gift-note card generator",
      "Zero external JS dependencies — 100/100 instant load speed",
    ],
    support: "14-day setup, SKU & checkout link support included.",
    previewTheme: {
      bg: "from-rose-950/50 via-zinc-950 to-black",
      accent: "#D55575",
      accent2: "#F7BDCB",
      layout: "commerce",
      headline: "NIBBO! SNAP SHOP",
      subline: "Tactile 5-flavour DTC counter & box builder.",
    },
  },
];
