# Iqra Aamir — Portfolio

Personal portfolio site for **Iqra Aamir**, a Software Engineering student at ITU Lahore. Built as a full-stack TanStack Start application with a cinematic, glassmorphic design system.

**Live site:** [_add production URL here once deployed_](#)

![Status](https://img.shields.io/badge/status-active-brightgreen)
![License](https://img.shields.io/badge/license-personal-blue)

---

## Overview

This is a single-page portfolio covering:

- **Hero & About** — introduction, education, and quick stats
- **Skills** — technical and soft-skill categories
- **Projects** — coursework, prototypes, and AI-assisted builds
- **Business Website Concepts** — independently designed concept sites and outreach proposals built to demonstrate development skills to real businesses
- **Certifications** — 20+ verified credentials from Harvard (CS50), Google, IBM, Anthropic, Stanford, Duke, Yale, MoMA, and more — each linking to an official verification page and the original certificate
- **Experience** — a timeline of internships, hackathons, and community leadership roles
- **Achievements** — competition wins and awards
- **Resume** — inline PDF preview with download
- **Contact** — a working contact form plus direct social/professional links

## Tech Stack

| Layer | Technology |
|---|---|
| Framework | [TanStack Start](https://tanstack.com/start) (React, SSR) |
| Routing | [TanStack Router](https://tanstack.com/router) (file-based) |
| Data | [TanStack Query](https://tanstack.com/query) |
| Styling | [Tailwind CSS v4](https://tailwindcss.com/) with CSS custom properties (OKLCH color system) |
| UI primitives | [shadcn/ui](https://ui.shadcn.com/) on [Radix UI](https://www.radix-ui.com/) |
| Icons | [lucide-react](https://lucide.dev/) |
| Language | TypeScript |
| Build tool | [Vite](https://vitejs.dev/) |
| Server runtime | [Nitro](https://nitro.unjs.io/) (Cloudflare Workers preset) |
| Linting/formatting | ESLint + Prettier |
| Deployment target | Cloudflare Workers |

## Features

- 🎨 Custom cinematic, glassmorphic design system (dark theme, gradient accents, glow effects)
- 🧩 Scroll-reveal animations on every section, respecting `prefers-reduced-motion`
- 📱 Fully responsive — mobile, tablet, and desktop
- ♿ Accessible by default — semantic HTML, ARIA labels on interactive controls, keyboard-navigable nav and forms
- 🔍 SEO-ready — descriptive meta tags, Open Graph & Twitter Card previews, sitemap, robots.txt
- 🧾 Verified certifications — every credential links to its issuing platform's official verification page
- 📄 Inline resume viewer with one-click download
- ✉️ Contact form that opens a pre-filled email — no backend or third-party form service required

## Screenshots

> _Add screenshots or a screen recording here once the site is deployed — e.g. Hero section, Certifications grid, mobile view._

| Desktop | Mobile |
|---|---|
| _placeholder_ | _placeholder_ |

## Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/) 20+ (or [Bun](https://bun.sh/) — this project ships with a `bun.lock`)

### Installation

```bash
# clone the repository
git clone <your-repo-url>
cd iqra-aamir-portfolio

# install dependencies (choose one)
bun install
# or
npm install
```

### Development

```bash
bun run dev
# or
npm run dev
```

The dev server starts on `http://localhost:8080` by default.

### Production build

```bash
bun run build
# or
npm run build
```

Output is generated in `.output/` (Nitro build targeting the Cloudflare Workers runtime).

### Preview a production build locally

```bash
npx vite preview
```

### Linting & formatting

```bash
npm run lint      # ESLint
npm run format    # Prettier --write
```

## Project Structure

```
├── public/                     # Static assets served as-is
│   ├── certs/                  # Certificate evidence images (linked from Certifications)
│   ├── favicon.ico
│   ├── apple-touch-icon.png
│   ├── og-image.jpg            # Social preview image
│   └── robots.txt
├── src/
│   ├── assets/                 # Bundled assets (e.g. resume PDF reference)
│   ├── components/
│   │   ├── portfolio/          # Page sections (Hero, About, Projects, Certifications, etc.)
│   │   └── ui/                 # shadcn/ui primitives
│   ├── hooks/                  # Custom hooks (e.g. useReveal for scroll animations)
│   ├── lib/                    # Utilities and error reporting
│   ├── routes/                 # File-based routes (TanStack Router)
│   │   ├── __root.tsx          # Root document shell, global <head> meta
│   │   ├── index.tsx           # Home page — composes all sections
│   │   └── sitemap[.]xml.ts    # Dynamic sitemap.xml endpoint
│   ├── router.tsx              # Router instance setup
│   ├── server.ts                # SSR entry / error handling
│   └── styles.css              # Design tokens + Tailwind layer
├── vite.config.ts
├── components.json              # shadcn/ui configuration
└── package.json
```

## Deployment

This project is preconfigured for **Cloudflare Workers** via the Nitro `cloudflare-module` preset (see `.output/server/wrangler.json` after building). To deploy:

```bash
npm run build
npx wrangler deploy
```

Update the `og:image`, `twitter:image`, and canonical/sitemap URLs to use your final production domain once deployed (see comments in `src/routes/__root.tsx`).

## Contact

**Iqra Aamir**
Software Engineering Student · ITU Lahore

- ✉️ [iqra.aamir110@gmail.com](mailto:iqra.aamir110@gmail.com)
- 💼 [LinkedIn](https://www.linkedin.com/in/iqra-aamir-aa0302374/)
- 🐙 [GitHub](https://github.com/BSSE24057)

---

<sub>Built with care in Lahore, Pakistan.</sub>
