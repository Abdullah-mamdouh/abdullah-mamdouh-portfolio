# Abdullah Mamdouh — Portfolio

Personal portfolio of **Abdullah Mamdouh**, Senior Flutter Developer | Software Engineer.
A fast, bilingual (English / Arabic), fully static site built with Next.js, TypeScript, and Tailwind CSS.

**Live:** https://abdullah-mamdouh-portfolio.vercel.app (after deployment)

## Features

- **Bilingual** English and Arabic with locale routes (`/en`, `/ar`), proper `lang` / `dir="rtl"`, logical CSS properties, and mirrored icons. `/` redirects to `/en`.
- **Dark and light themes** (dark by default) with no flash on load, via `next-themes`.
- **Sections:** Hero (animated phone mockup with orbiting tech badges), About, Skills, Experience timeline, Projects, Achievements, Contact.
- **Project gallery** with category filtering and a statically generated detail page for every project (`/[locale]/projects/[slug]`).
- **Honest contact form**: opens the visitor's email client with a pre-filled message (`mailto:`), or posts to Formspree when `NEXT_PUBLIC_FORMSPREE_ID` is set. It only shows "sent" when Formspree confirms delivery.
- **Downloadable CV** at `/cv/Abdullah-Mamdouh-CV.pdf`.
- **SEO:** per-page metadata, canonical and `hreflang` alternates, Open Graph and Twitter cards with generated OG images (site and per project), `sitemap.xml`, `robots.txt`, JSON-LD `Person` schema.
- **Accessibility:** skip link, visible focus styles, ARIA labels, keyboard-friendly mobile menu (focus trap and Escape to close), `prefers-reduced-motion` support.
- **Performance:** everything is prerendered (SSG), uses `next/font` and `next/image`, CSS-only hero entrance animations, and SVG illustrations instead of heavy images.

## Tech stack

| Area | Tools |
| --- | --- |
| Framework | Next.js 15 (App Router), React 19 |
| Language | TypeScript (strict) |
| Styling | Tailwind CSS 4 |
| Animation | Framer Motion |
| Icons | Lucide React, plus custom SVG brand icons |
| Theming | next-themes |
| Hosting | Vercel (Hobby) |

## Project structure

```
src/
├── app/
│   ├── [locale]/
│   │   ├── layout.tsx              # <html lang/dir>, metadata, navbar, footer
│   │   ├── page.tsx                # Home page (all sections)
│   │   ├── opengraph-image.tsx     # Generated OG image
│   │   ├── [...rest]/page.tsx      # Unknown paths → 404
│   │   └── projects/[slug]/        # Project detail page, loading state, OG image
│   ├── layout.tsx                  # Pass-through root layout
│   ├── not-found.tsx               # Global bilingual 404 page
│   ├── globals.css                 # Theme tokens (dark/light) and utilities
│   ├── icon.svg                    # Favicon
│   ├── robots.ts
│   └── sitemap.ts
├── components/
│   ├── contact/                    # Contact form, copy-email button
│   ├── layout/                     # Navbar, footer, theme toggle, language switcher
│   ├── projects/                   # Gallery, card, SVG illustration
│   ├── providers/                  # Theme and motion providers
│   ├── sections/                   # Hero, About, Skills, Experience, Projects, Achievements, Contact
│   └── ui/                         # Section, Reveal, Tag, ButtonLink, brand icons
├── data/                           # ← Edit site content here
│   ├── profile.ts                  # Name, title, intro, email, socials, education
│   ├── experience.ts               # Work history
│   ├── projects.ts                 # Projects and categories
│   ├── skills.ts                   # Skill groups
│   ├── achievements.ts             # Highlights
│   └── site.ts                     # Site URL, Formspree ID, CV path
├── i18n/
│   ├── config.ts                   # Supported locales
│   ├── get-dictionary.ts
│   └── dictionaries/{en,ar}.ts     # UI strings
├── lib/                            # Types, helpers, SEO, fonts, OG renderer
├── middleware.ts                   # Redirects locale-less paths to /en
└── types/
public/
├── cv/Abdullah-Mamdouh-CV.pdf
└── projects/                       # Optional project screenshots
```

## Getting started

Requires Node.js 20 or newer.

```bash
npm install
npm run dev        # http://localhost:3000
```

### Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start the development server |
| `npm run build` | Create a production build |
| `npm start` | Serve the production build |
| `npm run lint` | Run ESLint |
| `npm run typecheck` | Run the TypeScript compiler without emitting files |

### Environment variables (optional)

Copy `.env.example` to `.env.local`:

| Variable | Purpose |
| --- | --- |
| `NEXT_PUBLIC_SITE_URL` | Canonical URL used for metadata, sitemap, and OG images. Defaults to `https://abdullah-mamdouh-portfolio.vercel.app`. |
| `NEXT_PUBLIC_FORMSPREE_ID` | Formspree form ID. When empty, the contact form uses `mailto:`. |

## Editing content

All content lives in typed files in `src/data/`. Each user-facing string has both an `en` and an `ar` value.

### Add a project

1. Append an object to the `projects` array in `src/data/projects.ts`, following the `Project` type in `src/lib/types.ts`.
2. Give it a unique `slug`. The detail pages `/en/projects/<slug>` and `/ar/projects/<slug>`, the OG image, and the sitemap entries are generated automatically.
3. Optional: add a screenshot to `public/projects/` and set `image: "/projects/<file>.png"`. Without one, a branded SVG illustration is generated from `accent` and `icon`.
4. Keep `responsibilities` limited to verified facts. An empty array hides that section, and `null` store links are hidden too.

### Edit translations

- UI labels: `src/i18n/dictionaries/en.ts` and `ar.ts`. The Arabic dictionary is type-checked against the English one, so a missing key fails the build.
- Content (projects, experience, skills, and so on): the `{ en, ar }` fields in `src/data/*.ts`.

### Replace the CV or images

- CV: replace `public/cv/Abdullah-Mamdouh-CV.pdf`, keeping the same file name, or update `CV_PATH` in `src/data/site.ts`.
- Favicon: `src/app/icon.svg`.
- Project screenshots: `public/projects/`, referenced through each project's `image` field.

### Placeholders to complete

Search the code for `PLACEHOLDER`. Remaining items:

- `src/data/experience.ts`: responsibilities for Zetaton, MIND, Algoriza, GRIP, and Freelance, which the CV lists without details.
- `src/data/projects.ts`: responsibilities for To-Nine, El Fayrouz, Droobna, Mizan, WAKKT, I Honey Herb, and Infancia; store links for To-Nine and Droobna; the exact tech stack for Mizan and WAKKT.
- `src/data/profile.ts`: university name (optional).

## Deployment (Vercel, free Hobby plan)

1. Push this repository to GitHub.
2. Go to [vercel.com/new](https://vercel.com/new) and import the repository.
3. Keep the defaults: framework preset **Next.js**, build command `next build`, output directory left as default.
4. Set the project name to `abdullah-mamdouh-portfolio` so the site is served at `https://abdullah-mamdouh-portfolio.vercel.app`.
5. Optional: add `NEXT_PUBLIC_SITE_URL` and `NEXT_PUBLIC_FORMSPREE_ID` under **Environment Variables**. If you use a different domain, set `NEXT_PUBLIC_SITE_URL` to it.
6. Click **Deploy**. Every push to `main` triggers a new production deployment.

With the Vercel CLI: `npm i -g vercel`, then `vercel login`, then `vercel --prod` from the project root.

## Disclaimer

Projects shown reflect my development experience. The apps, brands, and all related rights belong to their respective owners. No confidential information, private APIs, or proprietary code is included.

## License

© Abdullah Mamdouh. All rights reserved. Content and personal information may not be reused without permission.
