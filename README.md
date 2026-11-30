# D V Consultancy

A modern, interactive 3D web platform for **D V Consultancy** — a Nagpur-based recruitment, domestic manpower placement, career counselling, and overseas guidance consultancy.

## Features

- **3D Scroll-Driven Entrance**: Extruded 3D `DV` monogram with `CONSULTANCY` corporate branding, cursor-responsive perspective tilt, and a GSAP ScrollTrigger portal transition into the homepage.
- **Interactive 3D & Mouse-Responsive Depth**:
  - **Hero Stage**: Dimensional glass structures, candidate-to-employer light pathways with animated pulses, and cursor-driven camera pan/zoom (`HeroConnection3D`).
  - **About Us**: Architectural 3D glass backdrop layered over office photography (`AboutArchitecture3D`).
  - **Overseas Pathways**: Interactive 3D globe with international connection arcs from Nagpur to global hubs (`OverseasGlobe3D`) integrated into Overseas Recruitment and Overseas Education services.
  - **3D Card Tilt & Parallax**: Ref-driven perspective tilt (`Tilt3DCard`) and viewport-aware pointer parallax (`ParallaxBackdrop`) that pause when idle or offscreen.
- **Glassmorphism & Editorial Design**: Warm Ivory (`#F5F3EE`), Charcoal (`#141413`), and Terracotta (`#C84B31`) palette with frosted glass panels and section-specific corporate photography.
- **Multilingual Assistant (`DvAssistant`)**: Bottom-right animated bot character (`DVbot.mp4` with transparent canvas chroma-keying) supporting English, Hindi, and Marathi guided enquiry flows, appearing only after the entrance completes.
- **Enquiry Form & API**: Validated contact/enquiry submission (`POST /api/enquiries`) with Zod validation, honeypot spam protection, and optional Supabase persistence.
- **Accessibility & Fallbacks**: Full `prefers-reduced-motion` support, WebGL error/fallback boundaries, keyboard navigation, and responsive layouts across mobile, tablet, and desktop.

## Tech Stack

- **Framework**: Next.js 15 (App Router), React 19, TypeScript
- **Styling**: Tailwind CSS v4
- **3D & Animation**: Three.js, `@react-three/fiber`, `@react-three/drei`, GSAP (`ScrollTrigger`), `motion`
- **Backend & Validation**: Supabase (`@supabase/ssr`, `@supabase/supabase-js`), Zod
- **Testing**: Vitest

## Project Structure

```text
├── public/
│   ├── brand/              # SVG brand marks & DVbot.mp4 character
│   └── images/             # Section-specific editorial photography
├── src/
│   ├── app/                # Next.js App Router pages, layout, CSP headers & /api/enquiries
│   ├── components/
│   │   ├── brand/          # DvLogo & SVG monogram
│   │   ├── chatbot/        # Multilingual DvAssistant & transparent video canvas
│   │   ├── common/         # Tilt3DCard & NetworkStatusBanner
│   │   ├── errors/         # WebGLFallbackBoundary & ErrorStateCard
│   │   ├── home/           # Entrance, Hero 3D, About 3D, Globe 3D, Services, Contact
│   │   ├── layout/         # SiteHeader & SiteFooter
│   │   └── three/          # Three.js scenes & ViewportCanvas3D manager
│   └── lib/                # Business info, locales, security, Supabase & tests
└── supabase/migrations/    # Database schema for enquiries
```

## Getting Started

1. **Install dependencies**

   ```bash
   npm install
   ```

2. **Configure environment variables**

   Copy `.env.example` to `.env.local` and fill in your values:

   ```bash
   cp .env.example .env.local
   ```

   Optional public contact variables supported by `src/lib/business-info.ts`:
   - `NEXT_PUBLIC_BUSINESS_PHONE`
   - `NEXT_PUBLIC_BUSINESS_WHATSAPP`
   - `NEXT_PUBLIC_BUSINESS_EMAIL`
   - `NEXT_PUBLIC_BUSINESS_HOURS`

3. **Run development server**

   ```bash
   npm run dev
   ```

   Open `http://localhost:3000` in your browser.

## Scripts

| Command | Description |
|---|---|
| `npm run dev` | Start Next.js development server |
| `npm run build` | Create optimized production build |
| `npm run start` | Start production server |
| `npm run typecheck` | Run TypeScript type checking (`tsc --noEmit`) |
| `npm run lint` | Run Next.js ESLint |
| `npm test` | Run Vitest unit tests |
