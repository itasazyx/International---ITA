export interface CustomPackage {
  id: string;
  name: string;
  priceFrom: string;
  turnaround: string;
  badge?: string;
  description: string;
  deliverables: string[];
  supportIncluded: string;
  featured?: boolean;
}

export const customPackages: CustomPackage[] = [
  {
    id: "starter-landing",
    name: "Starter Landing Page",
    priceFrom: "From $500",
    turnaround: "3–5 days",
    description:
      "A sharp, conversion-focused single-page website built to clearly explain your offer and capture international leads.",
    deliverables: [
      "Custom visual design tailored to your brand",
      "Responsive Next.js + Tailwind build (60fps)",
      "Clear offer hierarchy & lead capture form",
      "On-page SEO & OpenGraph metadata",
      "Free Vercel deployment & domain setup",
    ],
    supportIncluded: "14 days post-launch support (bug fixes & minor edits)",
  },
  {
    id: "full-business-site",
    name: "Full Business / Agency Site",
    priceFrom: "From $1,200",
    turnaround: "7–14 days",
    badge: "Most Popular",
    featured: true,
    description:
      "A complete multi-page website engineered for growing startups and agencies that need authority, speed, and easy updates.",
    deliverables: [
      "Up to 6 custom pages (Home, Services, Work, About, Contact)",
      "Lightweight interactive SVG/CSS diagrams & micro-interactions",
      "Modular data architecture for effortless content edits",
      "Lighthouse 95+ speed & SEO optimization",
      "Full source code ownership & handoff guide",
    ],
    supportIncluded: "30 days dedicated post-launch support & maintenance",
  },
  {
    id: "interactive-showcase",
    name: "Interactive Product Showcase",
    priceFrom: "From $1,800",
    turnaround: "10–14 days",
    description:
      "Bespoke interactive product experience or technical explainer designed to make your tech/AI product unforgettable.",
    deliverables: [
      "Custom interactive hero or isometric product explainer",
      "Tailored motion choreography with zero mobile lag",
      "Conversion-optimized product storytelling",
      "Interactive pricing, spec switcher, or live demo flow",
      "Full source code ownership & deployment support",
    ],
    supportIncluded: "30 days priority support + 1 free post-launch iteration",
  },
];
