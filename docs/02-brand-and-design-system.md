# D V Consultancy — Phase 2: Brand Identity & Design System

## 1. Brand Positioning & Visual Direction
- **Essence:** *"Precision Human Connection."* Bridging Nagpur's local talent and industrial ambition with national and global career pathways.
- **Tone:** Authoritative, warm, transparent, and technologically sharp. Never loud, scammy, or cluttered.
- **Anti-Patterns Avoided:** No neon gaming glows, no generic purple-blue AI gradients, no fake counters ("10,000+ placed"), no stock-photo clichés, no glassmorphism overload.

---

## 2. Color System (Architectural Editorial + Deep Navy & Warm Brass)

| Token | Hex | Usage |
| :--- | :--- | :--- |
| `--bg-canvas` | `#F8F7F4` | Warm Alabaster primary light surface |
| `--bg-surface` | `#FFFFFF` | Elevated cards, job listings, forms |
| `--bg-ink` | `#0B1320` | Deep Obsidian Navy (3D intro canvas, hero, footer, dark mode base) |
| `--bg-ink-elevated` | `#131E33` | Dark mode cards, sidebars |
| `--text-primary` | `#0F172A` | Primary headings & body copy (AAA contrast on `#F8F7F4`) |
| `--text-secondary` | `#475569` | Metadata, subtitles, secondary labels |
| `--accent-primary` | `#1D4ED8` | Primary CTAs, active states, verified links (Royal Cobalt) |
| `--accent-brass` | `#B45309` / `#D97706` | Warm Amber-Brass highlights (DV monogram, verified badges, 3D key nodes) |
| `--status-success` | `#047857` | Verified employer, shortlisted, active vacancy |
| `--status-warning` | `#B45309` | Pending verification, under review |
| `--status-danger` | `#B91C1C` | Rejected, expired, deletion warning |
| `--border-subtle` | `#E2E8F0` | Hairline 1px architectural dividers |

---

## 3. Typography
- **Display / Headings:** `Plus Jakarta Sans` (weights 600, 700, tight tracking `-0.025em`) — crisp, modern geometric authority.
- **Body / UI:** `Inter` (weights 400, 500, 600) — high legibility for dense job cards, tables, and mobile screens.
- **Monospace / IDs / Salaries:** `JetBrains Mono` — tabular numerals for salary ranges, application IDs, and match scores.

---

## 4. Spatial & Component System
- **Grid:** 12-column responsive container (`max-w-7xl mx-auto px-4 sm:px-6 lg:px-8`).
- **Radius:** Sharp-refined (`8px` cards, `6px` inputs/buttons, `9999px` status pills).
- **Elevation:** 1px hairline borders (`#E2E8F0`) + subtle ambient shadows (`0 1px 3px rgba(15,23,42,0.06)`), avoiding heavy drop shadows.
- **Motion Principles:**
  - `Motion` (Framer Motion) for layout transitions, drawer reveals, and staggered lists (`cubic-bezier(0.22, 1, 0.36, 1)`).
  - `prefers-reduced-motion`: Disables 3D camera drift and parallax; renders clean static architectural SVG/canvas fallback.

---

## 5. 3D Opening Experience Specification (Three.js + React Three Fiber)
- **Concept:** *The Opportunity Constellation* — An abstract, refined 3D network of interconnected career nodes (Skills, People, Employers, Global Hubs) orbiting a precision-crafted metallic/wireframe **DV** architectural emblem on a `#0B1320` deep navy stage.
- **Controls & UX Rules:**
  - Subtle mouse/pointer parallax + gentle orbital drift.
  - Persistent **"Skip Intro →"** button (accessible via `Tab` + `Enter`, top-right & bottom-center).
  - `sessionStorage` flag (`dv_intro_seen`) so returning visitors in the same session go straight to the hero without forced replay, with an optional **"Replay 3D Intro"** trigger in the header/footer.
  - Lazy-loaded via `next/dynamic(..., { ssr: false })` with an immediate lightweight CSS/SVG fallback so Core Web Vitals (LCP/FCP) stay fast.
