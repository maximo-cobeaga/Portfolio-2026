# Design: Technical Ocean Portfolio

## Overview
Build a single-page React portfolio MVP with a clear narrative arc:

1. Who Máximo is.
2. What he is building through ReservApp.
3. What professional experience backs that work.
4. What technical stack he can execute with.
5. How to contact him.

The design should feel like a founder/product portfolio: concise, confident, visually polished, and easy to scan.

## Language Strategy
- The portfolio should support language selection.
- Default language: English.
- Secondary language: Spanish.
- MVP implementation should use a simple client-side language toggle, without routing or i18n dependencies unless explicitly approved.
- Store copy in a small typed content object, e.g. `content.en` and `content.es`, to keep the implementation maintainable.
- SEO baseline should default to English metadata. Spanish metadata can be added later if localized routes are introduced.

## Information Architecture

### 1. Hero
Purpose: immediate positioning and conversion.

Recommended content:
- Eyebrow: `Technical Founder · Full-stack Developer · Product Builder`
- Default English heading: `I build digital products at the intersection of business, technology, and applied AI.`
- Spanish heading: `Construyo productos digitales con foco en negocio, tecnología e IA aplicada.`
- Supporting copy: mention ReservApp, SaaS execution, full-stack delivery, infrastructure/deploy ownership.
- Primary CTA: contact email / `Let's talk` / `Hablemos`.
- Secondary CTA: `Explore ReservApp` / `Ver ReservApp`.

### 2. ReservApp Ecosystem
Purpose: show ReservApp as a serious SaaS ecosystem.

Recommended structure:
- Product card: what ReservApp is and who it serves.
- Founder ownership bullets:
  - SaaS reservation platform.
  - Backend/API with Django REST.
  - Web/mobile interfaces with React / React Native Expo.
  - Auth, infrastructure, database, caching, Docker/nginx/deploys.
- Optional architecture chips: `Django REST`, `PostgreSQL`, `Redis`, `Docker`, `nginx`, `Clerk`, `React`, `Expo`.

### 3. Professional Experience
Purpose: communicate credibility without turning the page into an old CV.

Recommended structure:
- Timeline or stacked cards with concrete dates.
- Use the provided roles exactly as the credibility baseline:
  - Technical Founder — ReservApp, 2024 – Present.
  - Help Desk / Systems Administrator — Nextware, November 2024 – Present.
  - Help Desk / IT Support — CEDEAC, December 2023 – July 2024.
- Emphasize trajectory:
  - IT support and troubleshooting.
  - Infrastructure and deployment work.
  - Full-stack development.
  - Technical founder/product ownership.
- Keep claims professional and credible. Do not exaggerate seniority, metrics, users, funding, clients, or impact unless explicitly provided.

### 4. Tech Stack
Purpose: show real capabilities grouped by area.

Groups:
- Frontend: React, TypeScript, Vite, responsive UI.
- Mobile: React Native Expo.
- Backend: Django REST.
- Infrastructure: Docker, nginx, deploys.
- Data/Auth: PostgreSQL, Redis, Clerk.
- Product/AI direction: applied AI, SaaS thinking, automation opportunities.

### 5. Contact/Footer
Purpose: clear next action.

Recommended content:
- `Estoy abierto a roles de tecnología, producto e IA aplicada, y a conversaciones sobre SaaS/reservas.`
- Primary personal email CTA: `maximocobeaga@gmail.com`.
- ReservApp business email may be referenced only in ReservApp-specific context if needed: `hola@reservappweb.com`.
- LinkedIn: `https://www.linkedin.com/in/maximocobeaga`.
- GitHub: `https://github.com/maximo-cobeaga`.
- ReservApp URL: `https://reservappweb.com`.
- Footer with name, year, and concise positioning.

## Visual System

### Theme
“Technical Ocean”: deep navy base, layered gradients, subtle borders, frosted surfaces, cyan highlights.

### Palette Usage
- Page background: `#122333` with radial gradients using `#355872` and low-opacity `#7AAACE`.
- Text primary: `#F7F8F0`.
- Text secondary: lighter/transparent variant of `#F7F8F0`.
- Accent: `#9CD5FF` for highlights, links, focus rings, and CTA edge glow.
- Cards: translucent `#355872`/dark mix with border using `#7AAACE` at low opacity.

### Layout
- Single-page app.
- Centered max-width container.
- Section spacing generous enough for premium feel.
- Cards use subtle `backdrop-filter` if supported, but should remain readable without it.
- Responsive grid: one column on mobile, two columns where useful on desktop.

## Component Plan
Keep MVP simple. Prefer a small number of components over a fragmented design system.

Potential structure:
- `App.tsx` orchestrates page sections and language state.
- `components/Section.tsx` optional reusable wrapper if it reduces duplication.
- `components/GlassCard.tsx` optional card wrapper.
- `content.ts` recommended for typed bilingual copy (`en` default, `es` secondary).

## SEO and Performance
- Update document title and meta description in `index.html`, defaulting to English.
- Use semantic landmarks: `main`, `section`, `footer`, headings in order.
- Avoid heavy assets and runtime dependencies.
- No animation dependency by default.
- If motion is implemented later, use CSS transitions first; ask before adding Framer Motion.

## Content Tone
- Use a professional, credible tone.
- Present ReservApp as the main founder-led SaaS product, but do not imply unprovided traction, funding, client count, revenue, team size, or market scale.
- Avoid inflated seniority language.
- Prefer concrete ownership statements over hype.

## Accessibility
- Maintain sufficient contrast against dark backgrounds.
- Use visible focus styles for links/buttons.
- Use descriptive link labels.
- Avoid conveying important meaning only through color.

## Dependency Policy
- Tailwind CSS is approved for installation/configuration.
- Do not add other dependencies without approval.
- Framer Motion is not required for MVP.

## Tradeoffs
- **Single-page MVP vs multi-page site:** single-page is faster, easier to review, and sufficient for recruiter/partner scanning. Multi-page can come later.
- **Static copy vs CMS:** static content is deploy-simple and fits Vercel/Netlify. CMS is unnecessary for MVP.
- **CSS-only motion vs Framer Motion:** CSS keeps performance and dependency surface low. Framer Motion can be justified later if interaction design becomes central.
- **Few components vs design system:** fewer components keep the first implementation reviewable. A design system would be premature.
- **Concrete dates vs narrative experience:** experience should use the provided exact roles and date ranges.
- **Simple language toggle vs full i18n:** a typed content object is enough for MVP and avoids dependency bloat. Full localized routing can come later if SEO needs grow.
