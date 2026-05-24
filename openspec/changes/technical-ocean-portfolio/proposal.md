# Proposal: Technical Ocean Portfolio

## Problem Statement
Máximo Cobeaga needs a modern personal portfolio that presents him as a technical founder and full-stack/product-oriented technologist, not as a traditional résumé page. The current Vite + React + TypeScript repository should become a simple, professional, responsive MVP that can be deployed later to Vercel or Netlify without backend complexity.

## Goals
- Present Máximo professionally with clear positioning around product, applied AI, and full-stack development.
- Highlight ReservApp as the main founder-led SaaS product, not as a small side project.
- Communicate real technical capabilities across backend, frontend, mobile, infrastructure, and deployment.
- Make it easy for recruiters, potential partners, and clients to contact Máximo.
- Establish a dark premium “Technical Ocean” visual identity with subtle glassmorphism.
- Keep the MVP small, maintainable, performant, and reviewable.

## Non-Goals
- No backend, CMS, database, authentication, or contact form processing.
- No dependency additions without explicit approval. Tailwind CSS has been explicitly approved for installation/configuration.
- No broad refactors outside the portfolio MVP.
- No complex animation system unless Framer Motion is already installed or separately approved.
- No oversized multi-page site for the first version.

## Target Audience
- Recruiters evaluating Máximo for technology/product/full-stack roles.
- Potential partners interested in ReservApp or SaaS execution capability.
- Potential clients looking for technical product development experience.

## Proposed MVP Sections
1. **Hero** — positioning, concise value proposition, primary CTAs.
2. **ReservApp Ecosystem** — founder-led SaaS story, architecture, product scope, technical ownership.
3. **Professional Experience** — IT support, infrastructure, development, product-building trajectory.
4. **Tech Stack** — grouped real skills, focused on credibility over keyword stuffing.
5. **Contact/Footer** — email/social CTA, deployment-ready footer metadata.

## Visual Direction
- Theme: “Technical Ocean”.
- Style: dark, premium, clean, startup-style, subtle glassmorphism.
- Palette:
  - `ocean-dark`: `#122333`
  - `ocean-primary`: `#355872`
  - `ocean-secondary`: `#7AAACE`
  - `ocean-light`: `#9CD5FF`
  - `ocean-text`: `#F7F8F0`

## Constraints
- Stack: Vite + React + TypeScript.
- Tailwind CSS desired and approved for installation/configuration because it is not currently installed.
- Framer Motion only if already installed or explicitly approved.
- Future deploy target: Vercel or Netlify.
- Review budget: 400 changed lines maximum for MVP implementation.

## Acceptance Criteria
- The site has the five requested sections in a single-page MVP.
- Copy positions ReservApp as a serious SaaS/product ecosystem.
- Visual style follows the Technical Ocean palette and premium dark aesthetic.
- Layout is responsive for mobile, tablet, and desktop.
- Basic SEO metadata is prepared in `index.html` and/or React component structure.
- No new dependencies are added without approval, except Tailwind CSS which is approved.
- Build and lint commands remain valid after implementation.
