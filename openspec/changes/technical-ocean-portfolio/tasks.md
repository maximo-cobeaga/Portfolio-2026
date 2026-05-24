# Tasks: Technical Ocean Portfolio

## Review Budget
Target maximum implementation diff: **400 changed lines**.

If the implementation estimate exceeds this budget, pause and split into a smaller MVP or ask for approval.

## Phase 0 — Pre-implementation Checks
- [ ] Install/configure Tailwind CSS; user approved adding it.
- [ ] Confirm whether Framer Motion is installed. Do not add it for MVP unless explicitly approved.
- [ ] Use `maximocobeaga@gmail.com` as the primary public contact email.
- [ ] Use `https://reservappweb.com` as the ReservApp URL.
- [ ] Include LinkedIn `https://www.linkedin.com/in/maximocobeaga` and GitHub `https://github.com/maximo-cobeaga`.
- [ ] Use provided exact professional experience date ranges, roles, organizations, and bullets.
- [ ] Check current `src` structure before editing.

## Phase 1 — Content Model
- [ ] Draft bilingual site copy with English as the default language and Spanish as the secondary language.
- [ ] Define a simple typed content structure for `en` and `es` copy without adding i18n dependencies.
- [ ] Define the hero positioning around technical founder, full-stack/product, and applied AI.
- [ ] Write ReservApp copy as a founder-led SaaS/product ecosystem.
- [ ] Group tech stack by capability area instead of a flat keyword list.
- [ ] Keep experience copy concise and modern, using concrete dates without old-CV density.
- [ ] Maintain a professional and credible tone; do not exaggerate seniority, metrics, users, funding, clients, or impact unless explicitly provided.

## Phase 2 — Visual Foundation
- [ ] Implement the Technical Ocean palette.
- [ ] Add global dark background, typography defaults, and responsive spacing.
- [ ] Add subtle gradient/glow layers without heavy assets.
- [ ] Add glass-style card surfaces with readable contrast.
- [ ] Ensure mobile-first layout works before desktop enhancements.

## Phase 3 — Sections
- [ ] Implement a visible language toggle with English selected by default.
- [ ] Implement Hero section with primary and secondary CTA.
- [ ] Implement ReservApp Ecosystem section with product story and architecture/ownership highlights.
- [ ] Implement Professional Experience section as modern cards or timeline.
- [ ] Implement Tech Stack section grouped by frontend, mobile, backend, infrastructure, data/auth, product/AI.
- [ ] Implement Contact/Footer section with direct CTA.

## Phase 4 — SEO, Accessibility, and Polish
- [ ] Update `index.html` title and meta description, defaulting to English.
- [ ] Use semantic section structure and ordered headings.
- [ ] Add accessible labels/focus styles for CTAs.
- [ ] Check responsive behavior at mobile, tablet, and desktop widths.
- [ ] Avoid dependency additions unless previously approved.

## Phase 5 — Verification
- [ ] Run `npm run lint`.
- [ ] Run `npm run build`.
- [ ] Manually inspect the rendered page locally if possible.
- [ ] Confirm no out-of-scope refactors were introduced.
- [ ] Confirm changed lines stay under the review budget or document why not.

## Open Questions Before Implementation
1. Resuelto: portfolio bilingüe con selector de idioma; default en inglés.
2. Resuelto: primary email `maximocobeaga@gmail.com`; LinkedIn `https://www.linkedin.com/in/maximocobeaga`; GitHub `https://github.com/maximo-cobeaga`; ReservApp `https://reservappweb.com`.
3. Resuelto: experiencia con fechas concretas provista para ReservApp, Nextware y CEDEAC.
4. Resuelto: Tailwind CSS aprobado para instalación/configuración.

## Suggested MVP Implementation Order
1. Inspect dependencies and `src` files.
2. Install/configure Tailwind and use the provided concrete experience/contact content.
3. Implement static single-page layout.
4. Run lint/build.
5. Do a fresh review before commit/PR if requested.
