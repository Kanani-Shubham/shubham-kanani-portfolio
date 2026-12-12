<div align="center">

# Shubham Kanani · Engineering Studio

**An editorial AI & Software Engineering portfolio built with Next.js 16, React 19, and strict TypeScript — shipped as a fast, privacy-first static export.**

[![Next.js](https://img.shields.io/badge/Next.js-16-000000?style=flat-square&logo=next.js&logoColor=white)](https://nextjs.org/)
[![React](https://img.shields.io/badge/React-19-20232A?style=flat-square&logo=react&logoColor=61DAFB)](https://react.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.9-3178C6?style=flat-square&logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![Static Export](https://img.shields.io/badge/Output-Static%20Export-0F766E?style=flat-square)](next.config.mjs)
[![QA Status](https://img.shields.io/badge/QA%20Checks-22%20Pages%20Passed-16A34A?style=flat-square)](QA.md)

[Live Profile](https://github.com/Kanani-Shubham) · [LinkedIn](https://www.linkedin.com/in/shubham-kanani-5694802b3/) · [Research Paper (JATIR)](https://www.jatir.org/article.php?paperid=140073) · [QA Report](QA.md) · [Licenses](LICENSES.md)

<br />

<img src="review/desktop.jpg" alt="Shubham Kanani Engineering Studio — Desktop Preview" width="88%" />

</div>

---

## Overview

**Shubham Studio** is an editorial portfolio designed for **AI Engineering**, **Full-Stack Development**, and **Software Engineering** roles. Rather than a generic template, it layers a cobalt hero sculpture with an interactive portrait switch, four expandable featured case studies, three simulated AI pipelines, a turning engineering journal, and a condensed recruiter view — all powered by structured TypeScript content with zero backend dependencies.

### Why it stands out

- **Editorial visual system** — Self-hosted typography (`Inter`, `Newsreader`, `IBM Plex Mono`, `Space Grotesk`, `Jersey 10`), refined cobalt-accent palette, responsive layout, and reduced-motion support.
- **Interactive studio elements** — Portrait toggle beside the hero sculpture, expandable case-study cards with architecture views and carousel, exhibition pause/selector/dialog controls, and a page-turning engineering journal (`Esc` to close).
- **Recruiter-fast workflow** — Dedicated [`/recruiter/`](#routes) snapshot page plus three role-tailored downloadable PDF résumés (`AI Engineer`, `Full Stack Developer`, `Software Engineer`).
- **Ask Shubham AI (local guide)** — Rule-based assistant powered strictly by local portfolio data — zero external API calls, zero hallucinations, zero latency.
- **Privacy & zero-tracking by design** — No database, no analytics endpoint, no external font requests, and no paid inference APIs. Every contact CTA uses clean `mailto:` drafts.
- **Automated static QA** — Built-in verification script (`npm test`) audits all 22 exported pages, 966 internal references, 179 fragment links, 141 image alt tags, 73 WebP assets, and PDF downloads.

<p align="center">
  <img src="review/mobile.jpg" alt="Shubham Kanani Engineering Studio — Mobile Preview" width="280" />
</p>

---

## Routes

| Route | Description |
| :--- | :--- |
| `/` | Main editorial studio — cobalt sculpture, portrait switch, featured case studies, simulated AI pipelines & journal |
| `/recruiter/` | Condensed one-page overview tailored for hiring managers and recruiters |
| `/projects/` | Complete filterable exhibition of all 13 engineering case studies |
| `/projects/<slug>/` | Deep-dive case study pages with problem, solution, architecture steps, challenges, decisions, lessons & galleries |
| `/lab/` | Interactive walkthrough of 3 illustrative AI pipelines (runs locally with no inference requests) |
| `/about/` | Background, B.Tech IT education, research publication, and engineering philosophy |
| `/experience/` | Internship timeline (`Fuellens`, `RankerMonkey`) and hands-on contributions |
| `/achievements/` | Competition results, publication, and 12 technical certifications |
| `/resume/` | Role-specific résumé hub with downloadable PDFs for AI, Full-Stack & Software Engineering |
| `/contact/` | Direct `mailto:` contact and scheduling draft links |

---

## Case Studies (13 Projects)

Every project has its own statically generated detail route at `/projects/<slug>/` with structured metadata, workflow steps, engineering decisions, and privacy-screened WebP galleries.

### AI Applications
| Project | Slug | Tagline |
| :--- | :--- | :--- |
| **TalentOS AI** | `talentos` | A career roadmap from your code |
| **EcoSphere AI** | `ecosphere` | Carbon tracking from everyday receipts *(Hack2Skill PromptWars 2026: 96.19/100, Rank 161 / 37,783)* |
| **Gov Exam AI** | `gov-exam` | Practice tests from past papers |
| **TradeMind AI** | `trademind` | A market simulator for beginners |
| **MockMate AI** | `mockmate` | Interview practice with structured feedback |
| **Tender RFP Generator** | `tender` | From project brief to draft tender |
| **Daily247** | `daily247` | A schedule you can rewrite |
| **Referee AI** | `referee` | Decisions with visible trade-offs |

### Web & Mobile
| Project | Slug | Category | Tagline |
| :--- | :--- | :--- | :--- |
| **Jagdish Cafe** | `jagdish` | Web | A café menu and order desk |
| **Phonkify** | `phonkify` | Web | A writing tool for music ideas |
| **Prakriti EV** | `prakriti` | Web | A showroom for smaller screens |
| **Secure Notes Pro** | `secure-notes` | Mobile | Offline notes with a PIN |
| **Veg Recipe AI** | `veg-recipe` | Mobile | Vegetarian meals from pantry ingredients |

---

## Tech Stack

| Layer | Technologies |
| :--- | :--- |
| **Framework** | Next.js 16 (App Router, `output: "export"`, `trailingSlash: true`) |
| **UI & Motion** | React 19, `lucide-react`, `motion` (Framer Motion 12) |
| **Language** | TypeScript 5.9 (strict mode) |
| **Styling** | Custom responsive CSS design system (`app/globals.css`, CSS Modules) |
| **Typography** | Self-hosted `@fontsource` packages & local WOFF2 files (`Inter`, `Newsreader`, `IBM Plex Mono`, `Space Grotesk`, `Jersey 10`) |
| **Tooling & QA** | ESLint 9, Prettier 3, custom Node.js static verification (`tests/verify.mjs`) |
| **Serving** | `serve` (static hosting of `out/`) |

---

## Project Structure

```text
├── app/                      # Next.js App Router pages, layout, metadata, robots & sitemap
│   ├── about/
│   ├── achievements/
│   ├── contact/
│   ├── experience/
│   ├── lab/
│   ├── projects/[slug]/      # Statically generated case-study detail pages (13 routes)
│   ├── recruiter/
│   ├── resume/
│   ├── globals.css           # Responsive theme, typography, spacing & motion rules
│   ├── layout.tsx
│   └── page.tsx
├── components/               # Reusable studio sections, navigation, gallery, tools & UI primitives
│   ├── ProjectGallery.tsx
│   ├── navigation.tsx
│   ├── sections.tsx
│   ├── tools.tsx             # Ask Shubham AI (local guide), lab pipelines & interactive controls
│   └── ui/
├── content/                  # Single source of truth for portfolio data
│   ├── profile.ts            # Bio, education, experience, skills, certifications & résumés
│   ├── projects.ts           # Typed case studies, workflows, decisions & links
│   ├── screens.json          # Accessible captions for numbered project screenshots
│   └── site.ts               # Default origin, SEO metadata & sitemap paths
├── public/
│   ├── fonts/                # Self-hosted WOFF2 fonts
│   ├── images/<slug>/        # Optimized 16:10 cover.webp + numbered gallery screenshots
│   ├── resumes/              # Role-tailored downloadable PDFs
│   ├── knot.webp             # Hero cobalt sculpture
│   ├── profile.jpg           # Portrait view
│   └── social.jpg            # Open Graph preview card (1200×630)
├── review/                   # Desktop/mobile review captures & browser verification notes
├── tests/verify.mjs          # Automated static export & privacy/link/alt auditor
├── QA.md                     # Generated QA report & route weight breakdown
└── LICENSES.md               # Third-party font & package licenses
```

---

## Getting Started

### Prerequisites

- **Node.js** `22` or `24` (checked build used Node.js 24)
- **npm**

### Local Development

```bash
# 1. Install dependencies (or `npm ci` to match lockfile exactly)
npm install

# 2. Start the development server
npm run dev
```

Open the local URL printed by Next.js (typically `http://localhost:3000`).

### Production Build & Verification

Stop the development server before running a production build:

```bash
npm run build       # Static export into out/
npm run typecheck   # Strict TypeScript check (tsc --noEmit)
npm run lint        # ESLint across app/, components/, and content/
npm test            # Static audit of all 22 routes, links, assets & PDFs
npm run start       # Serve production export locally via `serve out`
```

> **Tip:** Always serve `out/` over HTTP (`npm run start`) rather than opening HTML files directly with `file://`, so client routing and asset paths resolve properly.

---

## Customization

Most content updates only require editing files under `content/`:

| File | What to update |
| :--- | :--- |
| `content/profile.ts` | Name, email, availability, education, experience, skills, certifications, and résumé options |
| `content/projects.ts` | Case studies, architecture steps, challenges, decisions, lessons, and demo/repo links |
| `content/screens.json` | Accessible alt captions mapped to numbered screenshots |
| `content/site.ts` | Site origin, default SEO title/description, and sitemap routes |
| `public/images/<slug>/` | `cover.webp` (16:10) plus `1.webp`, `2.webp`, … |
| `public/resumes/` | `ai-engineer.pdf`, `full-stack-developer.pdf`, `software-engineer.pdf` |

---

## Deployment

This project exports cleanly to any static host (Vercel, Netlify, Cloudflare Pages, GitHub Pages, etc.):

- **Build command:** `npm run build`
- **Publish directory:** `out`
- **Environment variable:** Set `NEXT_PUBLIC_SITE_URL` to your production HTTPS origin before building. Canonicals, Open Graph URLs, structured data, and `sitemap.xml` are automatically derived from it.

See [`.env.example`](.env.example) for configuration reference.

---

## Quality & Export Metrics

From the latest automated run in [`QA.md`](QA.md):

| Metric | Value |
| :--- | ---: |
| Exported routes verified | **22** |
| Internal references checked | **966** (179 fragment IDs matched) |
| Image elements checked | **141** |
| Case-study routes / WebP assets | **13** routes / **73** WebP files |
| Downloadable résumé PDFs | **3** |
| Home (`/`) HTML weight | **129.3 KiB** (20.4 KiB gzip est.) |
| Typical sub-page HTML weight | **19–36 KiB** (5.0–7.6 KiB gzip est.) |
| Total CSS across full export | **58.7 KiB** |
| Total self-hosted fonts | **204.9 KiB** |

---

## Privacy & Editorial Notes

- Contact and scheduling actions open pre-filled `mailto:` drafts — no server-side form storage or automated booking.
- Downloadable portfolio PDFs include the confirmed final-year wording and omit personal phone numbers and unresolved links.
- EcoSphere AI's competition score is sourced from the owner's supplied résumés; the published software testing paper links directly to [JATIR](https://www.jatir.org/article.php?paperid=140073).
- `Phonkify` uses concept views; other galleries use selected privacy-screened screenshots.
- The `/lab/` pipelines and **Ask Shubham AI** guide run completely client-side and make zero external inference requests.

---

## License & Attribution

See [LICENSES.md](LICENSES.md) for bundled font and dependency licenses, and [review/CHECKS.md](review/CHECKS.md) for browser verification notes.

---

<div align="center">

Built by **Shubham Kanani** · Final-year B.Tech IT Student · Open to 6-month internships in AI Engineering, Full-Stack & Software Engineering

</div>
