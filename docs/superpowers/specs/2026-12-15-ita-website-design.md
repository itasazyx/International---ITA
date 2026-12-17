# International Technologies Agency (ITA) — Website Design Specification

**Date:** 2026-12-15
**Project:** International Technologies Agency (ITA)
**Target Directory:** `c:\Users\Admin\Documents\International Technologies Agency`
**Primary Language:** English (international market, USD pricing)

---

## 1. Intent & Why

ITA (International Technologies Agency) is a new, independent digital agency built to generate international revenue (USD) directly from global clients.

Rather than relying on e-commerce platforms with age restrictions (such as Shopify), ITA operates a **dual-track agency model**:
1. **Ready-Made (Pre-Built Templates & Interactive Kits):** Fast, lower-ticket digital products (\$29–\$149) that also serve as live, undeniable proof of ITA's design and engineering quality.
2. **Custom Build (Bespoke Websites & Interactive Experiences):** High-ticket, tailored client projects (\$500–\$2,500+) for startups, founders, and modern brands that need a fast, high-converting website with standout interactive details.

---

## 2. Goals, Non-Goals & Anti-Goals

### Goals
- **3-Second Clarity:** Any international visitor immediately understands what ITA offers, what they can buy right now vs. commission custom, and what support is included.
- **Zero-Lag Performance:** Instant load times and smooth 60fps scrolling on both desktop and mobile (Target Lighthouse Performance ≥ 95).
- **High-Trust Agency Aesthetic:** Dark, gallery-first visual presentation inspired by `motionsites.ai`—letting the work speak for itself.
- **Frictionless Conversion:** Clear paths for both tracks (browse/preview Ready-Made items; submit a Custom Build inquiry in under 60 seconds).

### Non-Goals
- Full automated checkout/payment gateway integration in v1 (see Constraints).
- User accounts, login portals, or CMS dashboards in v1.
- Heavy always-running 3D WebGL scenes on the homepage grid.

### Anti-Goals (What Would Make This a Failure)
- **Pretty but laggy:** Heavy scripts, unoptimized videos, or multiple WebGL canvases that cause frame drops or slow first load.
- **Vague agency buzzwords:** Generic copy that fails to explain concrete deliverables, turnaround time, and post-launch support.
- **Cheap "flash sale" gimmicks:** Fake countdown timers or aggressive popups that erode international buyer trust.

---

## 3. Constraints

- **Standalone Project:** Completely isolated in `c:\Users\Admin\Documents\International Technologies Agency` (zero shared code or assets with any other workspace).
- **Payment Flexibility (Age < 18):** Ready-Made items use a flexible CTA architecture—supporting either a **Direct Purchase Request** (pre-filled inquiry/DM) or an external checkout link (e.g., Gumroad / LemonSqueezy / PayPal) configurable per item when ready.
- **Easy Maintenance:** Adding a new Ready-Made template or updating pricing must require only editing a clean TypeScript data file (`src/data/templates.ts`) and dropping a preview image.
- **Free/Low-Cost Hosting:** Ready for one-click deployment on Vercel.

---

## 4. Technical Approaches Considered

| Approach | Summary | Trade-offs | Decision |
| :--- | :--- | :--- | :--- |
| **1. Next.js (App Router) + Tailwind CSS** | Static/SSR hybrid, built-in image optimization, API routes for inquiry forms, clean dynamic routes (`/templates/[slug]`). | Slightly more setup than plain HTML, but scales effortlessly as templates and interactive demos grow. | **Selected** |
| **2. Astro + Tailwind CSS** | Zero-JS by default, maximum static speed. | Less seamless if ITA later adds interactive React demos, configurators, or client portals. | Not selected |
| **3. Plain HTML/CSS/JS** | No build step. | Hard to maintain multiple template detail pages, live previews, and server-side form handling. | Not selected |

---

## 5. Visual Direction & Design System

Inspired by the clean dark-gallery precision of `motionsites.ai`, elevated with clear agency hierarchy:

- **Color Palette (Dark-First):**
  - Background Primary: `#09090B` (deep obsidian)
  - Surface / Card: `#121216` with `1px solid rgba(255,255,255,0.08)` border
  - Surface Hover: `#18181D` with `1px solid rgba(255,255,255,0.16)`
  - Text Primary: `#FAFAFA`
  - Text Secondary: `#A1A1AA`
  - Accent (Primary CTA): `#FFFFFF` on dark (high-contrast monochrome) + subtle electric cyan/indigo glow (`#38BDF8` / `#6366F1`) strictly for active filter states, status badges, and lightweight SVG accents.
- **Typography:**
  - Headings: `Plus Jakarta Sans` or `Space Grotesk` (tight tracking, crisp geometric authority)
  - Body: `Inter` (high legibility)
  - Technical labels / pricing / badges: `JetBrains Mono`
- **Motion & Performance Rules:**
  - Use CSS transitions (`transform`, `opacity`) and lightweight SVG/CSS micro-interactions only.
  - Gallery cards use optimized `next/image` thumbnails (WebP/AVIF) with subtle hover scale (`1.02`)—never heavy autoplay videos or WebGL on the grid.

---

## 6. Site Architecture & Page Blueprint

### Navigation Bar (Sticky, Minimal)
- **Left:** `ITA` wordmark + subtle subtitle (`International Technologies Agency`)
- **Center Links:** `Ready-Made` · `Custom Build` · `Support & Process` · `FAQ`
- **Right CTA:** `Start a Project` (scrolls to / opens Inquiry Form)

### Page 1: Homepage (`/`)

1. **Hero Section (Above the Fold — 3-Second Clarity)**
   - **Eyebrow Badge:** `Available for Q1–Q2 Projects · Worldwide`
   - **Headline:** *Fast, High-Converting Websites & Interactive Templates Built for Modern Brands.*
   - **Subheadline:** *Commission a custom website tailored to your business—or launch today with our ready-made, zero-lag interactive templates.*
   - **Dual Primary CTAs:**
     - `Browse Ready-Made` (solid white button → jumps to gallery)
     - `Order Custom Build` (outlined button → jumps to custom packages/form)
   - **Trust Strip (Compact):** `60fps Lightweight Code` · `3–7 Day Turnaround` · `Dedicated Post-Launch Support` · `USD Transparent Pricing`

2. **Section 1: Ready-Made Gallery (`#ready-made`) — `motionsites.ai`-Inspired**
   - **Header:** Clear title (*Ready-Made Templates & Interactive Kits*) + 1-line explanation (*Production-ready Next.js & Tailwind templates. Inspect the live demo, buy once, launch fast.*).
   - **Filter Bar:**
     - Sort pills: `Featured` · `Popular` · `Recent`
     - Category pills: `All` · `SaaS & Tech` · `3D & Interactive` · `Agency & Portfolio` · `E-Commerce` · `Landing Pages`
     - Price filter: `All Prices` · `Under $50` · `$50–$150`
   - **4-Column Responsive Grid (1 col mobile, 2 col tablet, 4 col desktop):**
     - Each card displays: 16:10 high-res preview thumbnail, subtle tier badge (`Pro` / `Interactive`), Template Name, Category label, and Price (`$49`, `$79`, etc.).
     - Clicking a card opens `/templates/[slug]` with full breakdown, included files, tech stack, **Live Preview** button, and **Get This Template** CTA.
   - **Initial Starter Catalog (v1):** 6–8 curated concept templates (with real interactive preview pages or polished showcase views) so the grid looks complete and credible from day one.

3. **Section 2: Custom Build Services (`#custom-build`)**
   - **Header:** *Need Something Built Exclusively for Your Brand?*
   - **3 Clear, Transparent Service Tiers (Cards):**
     - **Starter Landing Page** (`From $500` · 3–5 days): High-converting single-page site, responsive, SEO-ready, contact/lead capture, 14 days post-launch support.
     - **Full Business / Agency Website** (`From $1,200` · 7–14 days): Multi-page architecture, lightweight interactive visuals/diagrams, CMS-ready structure, performance optimization, 30 days post-launch support.
     - **Interactive Product Showcase** (`From $1,800` · 10–14 days): Custom interactive hero/explainer, tailored motion choreography, conversion-focused layout, 30 days priority support.
   - Each card has a clear list of **What's Included** + **What We Support** + `Request This Package` button (pre-selects the package in the inquiry form).

4. **Section 3: How We Work & Support Guarantee (`#process`)**
   - **3-Step Process** (with a lightweight interactive SVG flow diagram):
     1. `01. Brief & Scope (24h)` — You share goals & references; we send a clear plan, timeline, and fixed USD quote.
     2. `02. Design & Fast Build` — You review live staging links as we build; zero guesswork.
     3. `03. Launch & Support` — We deploy, optimize speed/SEO, and stay on hand for fixes & updates.
   - **Explicit Support Commitments:** Bug fixes, deployment help (Vercel/domain), minor copy/image tweaks during the support window, and clean handoff documentation.

5. **Section 4: FAQ (`#faq`)**
   - Concise accordion answering real international buyer questions: turnaround time, revisions, what's included in Ready-Made vs. Custom, hosting/domain setup, and how payment/invoicing works.

6. **Section 5: Project Inquiry & Direct Contact (`#contact`)**
   - **Clean 2-Column Layout:**
     - Left: Direct contact channels (Email, Discord / X / WhatsApp placeholders easy to configure in `src/data/site.ts`) + response time promise (`Reply within 12 hours`).
     - Right: **Structured Inquiry Form**
       - Track selector: `Custom Build` / `Ready-Made Purchase`
       - Package or Template dropdown (auto-filled when clicked from a card)
       - Budget range (`<$500`, `$500–$1,000`, `$1,000–$2,500`, `$2,500+`)
       - Name, Email, Project Brief
       - Submits to `/api/inquiry` (validates input, returns instant confirmation state, and supports forwarding to Email/Discord webhook via environment variables).

### Page 2: Template Detail Page (`/templates/[slug]`)
- Large preview showcase + `Live Preview` button
- Clear breakdown: **What's Included** (source code, responsive layouts, documentation, free updates), **Tech Stack**, **Performance Score**, and **Support Included**
- Primary CTA: `Get This Template ($XX)` (links to external checkout URL if configured, otherwise pre-fills the Ready-Made request form)
- Secondary CTA: `Need this customized for your brand?` → links to Custom Build inquiry

---

## 7. Builder Calls & Defaults

- **Framework:** Next.js (App Router, TypeScript) + Tailwind CSS.
- **Data Architecture:** Strongly typed local data modules (`src/data/site.ts`, `src/data/templates.ts`, `src/data/packages.ts`) so the founder can update prices, contact links, and templates without touching UI components.
- **Inquiry Backend:** Next.js Route Handler (`/api/inquiry`) with clean validation and optional Discord/Webhook/Resend integration via `.env.local` (works cleanly out of the box even before env vars are added).
- **SEO & Metadata:** Complete OpenGraph, Twitter Card, and semantic HTML structure for international search visibility.
