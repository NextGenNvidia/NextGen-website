# NextGen SuperComputing Website

Official website for the **NextGen SuperComputing Club** (Department of CSE AI & AIML, KIET Deemed to be University).

## Tech Stack

- **Framework:** Next.js 16 (App Router, Turbopack), React 19, TypeScript
- **Styling:** Tailwind CSS v4, `next/font` (Geist / Geist Mono)
- **3D & Motion:** Three.js, React Three Fiber, Drei, Framer Motion
- **Icons & Email:** Lucide React, Nodemailer (`/api/contact`)

## Routes

- `/` — Home (Initialization loader, staged Hero with Three.js cluster scene & parallax scroll, macOS-style HPC Research Terminal, Riva section, Initiatives, 3D Projects Carousel, Conducted Events)
- `/team` — Core team and domain directories with uniform member cards
- `/events` — Upcoming (`AI Arena Hackathon 2027`) and past events (`AI Arena Hackathon 2026`, `AI Summit 2026`, `NextGen Supercomputing Inauguration`)
- `/achievements` — Member profiles with interactive curved-Bezier neural achievement graphs and scroll-linked hero parallax
- `/contact` — Interactive network contact hub and contact form

## Recent Improvements

- **Performance & Bundle Cleanup**
  - Removed 7 unused dependencies (`gsap`, `@gsap/react`, `lenis`, `maath`, `clsx`, `tailwind-merge`, `three-stdlib`) and unused template/component files.
  - Deduplicated event PNG assets (~3.26 MB saved) into `app/events/Assets/` and migrated images to `next/image` with lazy loading and explicit `sizes`.
  - Paused `CustomCursor` RAF loop when idle, made `GrainOverlay` and `ViewportGlow` static, added `prefers-reduced-motion` support, and added `IntersectionObserver` pausing on off-screen `InteractiveDotGrid` and `SphereAnimation`.
- **Hero & Loading Experience**
  - Plays `LoadingScreen` on fresh page load / hard refresh via a module-level flag while skipping on client-side route navigation.
  - Staged Hero intro: starts dead-center on desktop while `"From Code to Supercomputers"` and `"Your Journey Starts Here"` type out, glides smoothly to the left, reveals description/actions/metrics, then fades in the 3D `HeroScene`.
  - Locks page scroll until the hero intro and slide transition complete, with layered scroll parallax (`useScroll` + `useTransform`) once unlocked.
  - Fixed WebGL canvas clearing (`setClearColor(0x000000, 0)`) and buffer persistence in `HeroScene`.
- **UI & Graph Refinements**
  - **HPC Research Terminal (`AboutUs.tsx`):** Refined alignment, spacing, and typography with a subtle macOS-style window frame and centered titlebar.
  - **Our Projects Carousel (`ClusterCarousel.tsx`):** Fixed overlapping cards by applying `z` depth, widening the arc radius, centering cards across breakpoints, and hiding back-facing cards.
  - **Achievements Neural Graph (`NeuralNetworkVisualization.tsx`):** Replaced truncated labels inside small circles with external full labels, smooth cubic Bezier curves, valid `<animateMotion>` paths, and `useId()`-scoped SVG filter IDs.
  - **Contact Network Graph (`app/contact/page.tsx`):** Locked SVG lines inside the same parallax container as nodes, standardized node sizes, deduplicated lines, and moved nodes clear of the info card.
  - **Team Cards (`TeamMemberCard.tsx`):** Uniform width/height across grid rows with bottom-aligned social links.
  - **Events & Branding:** Added `AI Arena Hackathon 2027` to upcoming events only, fixed nested `<a>` hydration error, updated AI Summit 2026 (`https://aisummit.kiet.edu/`) and Inauguration (`https://lnkd.in/p/g9vUaWiP`) links, and updated `app/favicon.ico`.

## Getting Started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Build & Verify

```bash
npx tsc --noEmit
npm run build
```
