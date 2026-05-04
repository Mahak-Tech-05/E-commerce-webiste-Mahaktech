# Mahak Tech — Cinematic Anime 3D Landing

Production-ready Next.js landing page with immersive 3D intro and anime-inspired visual storytelling.

## Stack
- Next.js (App Router)
- React Three Fiber / Three.js
- Tailwind CSS
- GSAP + ScrollTrigger
- Framer Motion

## Setup
```bash
npm install
npm run dev
```
Open `http://localhost:3000`.

## Build
```bash
npm run build
npm run start
```

## Project Structure
- `app/` → route, layout, global styles
- `components/` → reusable UI (tilt cards)
- `scenes/` → Three.js / R3F scene composition
- `animations/` → GSAP timeline logic
- `assets/` → models and textures placeholder directories

## Key Experience Flow
1. Dark cinematic intro scene with ambient lights and particles.
2. 3D laptop starts closed and opens via GSAP timeline.
3. Camera zooms into screen while `MAHAK TECH` glows.
4. Seamless fade into full landing sections (About, Services, Projects, Contact).
5. Mobile fallback disables heavy 3D and uses lightweight motion hero.
