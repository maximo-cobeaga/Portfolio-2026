# Maximo Cobeaga Portfolio

Personal portfolio for Maximo Cobeaga: a dark, premium, startup-style landing page focused on technical founder work, full-stack execution, ReservApp, professional experience, and selected projects.

## Quick start

```bash
npm install
npm run dev
```

Open the local URL printed by Vite, usually `http://localhost:5173`.

## Scripts

| Command | Purpose |
| --- | --- |
| `npm run dev` | Start the local development server. |
| `npm run build` | Type-check and build the production bundle. |
| `npm run lint` | Run ESLint. |
| `npm run preview` | Preview the production build locally. |

## Stack

- Vite
- React
- TypeScript
- Tailwind CSS
- Framer Motion
- ESLint

## Visual identity

Theme: **Technical Ocean**.

| Token | Hex | Usage |
| --- | --- | --- |
| `ocean-dark` | `#122333` | Main background. |
| `ocean-primary` | `#355872` | Glass panels, overlays, depth. |
| `ocean-secondary` | `#7AAACE` | Borders and secondary accents. |
| `ocean-light` | `#9CD5FF` | Highlights, CTAs, focus states, glow. |
| `ocean-text` | `#F7F8F0` | Primary text. |

## Current sections

- Hero
- ReservApp ecosystem
- Projects carousel
- Experience
- Tech stack
- Contact / Footer

## Project structure

```txt
src/
  App.tsx                         Main landing page composition
  components/
    ProjectsCarousel.tsx          Projects carousel UI
  data/
    projects.ts                   Project content and links
  assets/
    favicon.svg                   Source favicon
    projects/                     Local project screenshots
  index.css                       Tailwind import and global styles
public/
  favicon.svg                     Browser favicon used by index.html
index.html                        SEO metadata and app shell
```

## Updating projects

Project cards are defined in:

```txt
src/data/projects.ts
```

To add or edit a project, update the `projects` array:

```ts
{
  title: 'Project name',
  description: 'Short credible description.',
  stack: ['React', 'Vite'],
  url: 'https://example.com',
  imageSrc: projectImage,
  imageAlt: 'Project preview',
  placeholderLabel: 'Project name',
  accent: 'cyan',
}
```

For multiple buttons, use `links`:

```ts
links: [
  { label: 'App Store', href: 'https://apps.apple.com/...' },
  { label: 'Google Play', href: 'https://play.google.com/...' },
]
```

## Updating screenshots

1. Add optimized images to:

```txt
src/assets/projects/
```

2. Import the image in `src/data/projects.ts`:

```ts
import projectPreview from '../assets/projects/project-preview.webp'
```

3. Assign it to the project:

```ts
imageSrc: projectPreview,
imageAlt: 'Project preview',
```

Recommended format: `.webp` with a reasonable file size for web performance.

## Favicon

The browser favicon is loaded from:

```txt
public/favicon.svg
```

The editable source copy currently also exists at:

```txt
src/assets/favicon.svg
```

If you update the source favicon, copy it to `public/favicon.svg` so the browser tab uses it.

## SEO

Basic metadata lives in `index.html`:

- title
- description
- author
- theme color
- Open Graph metadata
- Twitter summary metadata
- canonical URL: `https://maximocobeaga.com/`

## Validation before deploy

Run:

```bash
npm run build
npm run lint
```

Both commands should pass before deploying.

## Deployment

The project is a static Vite app and can be deployed to Vercel, Netlify, or any static hosting provider.

Typical build settings:

| Setting | Value |
| --- | --- |
| Build command | `npm run build` |
| Output directory | `dist` |
| Node package manager | npm |
