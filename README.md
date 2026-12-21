<div align="center">
  <img src="public/prime.svg" alt="Prime CV" width="72" />

# Prime CV

Build a role-specific CV, edit it with a live A4 preview, and download a clean PDF.<br />
**No account needed.**

**[Open Prime CV →](https://primecv.lowkeybuilds.dev)**

[![CI](https://github.com/Aayush0966/PRIME-CV/actions/workflows/ci.yml/badge.svg)](https://github.com/Aayush0966/PRIME-CV/actions/workflows/ci.yml)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](LICENSE)

![Prime CV landing page](docs/screenshot.jpg)

</div>

## What it does

- **26 roles in 7 categories.** Developer has 10 specialisations (frontend, backend, full-stack, mobile, DevOps, data engineering, ML/AI, QA, security, game). Designer, Product & Project, Data & Analytics, Marketing & Content, Business & Operations and Student & Fresher are also covered. Each role loads starter content, suggested skills, bullet ideas and the best-fitting templates.
- **8 templates**, all real text in a logical order so applicant tracking systems can read them: Stack, Developer, Studio, Creative, Executive, Modern, Minimalist, Formal CV. Switch at any time without retyping.
- **Editor.** In-place editing, reordering, undo and redo (Ctrl/Cmd+Z), and delete-with-undo. The preview is the real template with dashed A4 page-break guides.
- **Export.** PDF (A4 pages or one long page), Word (.docx), plain text, Markdown, JSON backup and import, and the browser print dialog.
- **CV check.** Flags placeholders, weak bullets and missing numbers. 
- **Import a CV.** From a text-based PDF, a LinkedIn data export (ZIP or CSV) or a JSON backup. Files are read in the browser and are not uploaded. A review screen shows what was found before anything replaces your CV. LinkedIn profile URLs cannot be imported, because LinkedIn blocks it; use the data export or the profile's "Save to PDF". Scanned PDFs are not supported.
- **Tailor to a job.** Paste a posting to see which of its terms your CV covers. Optional AI suggests a rewritten summary and bullets with a before/after view; you apply each change yourself. Skills are only reordered, never invented, and new figures are flagged.
- **Cover letter.** A no-AI draft built only from facts in your CV, or an AI-written one when a key is set. Export as PDF, Word or text.
- **Optional AI drafting** for summaries and bullets, when an AI key is configured on the server.
- **Guest first.** Your CV is saved in the browser. Signing in is optional and only adds cloud sync across devices. When you sign in, the newest copy wins and the other stays one Undo away.

Deep links: `/dashboard?role=developer:frontend&template=6`.

## Stack

Next.js 15 (App Router), React 19, TypeScript, Tailwind CSS 4, Radix UI, next-auth 5 (JWT sessions), MongoDB/Mongoose, zod, Playwright/Chromium for PDF rendering, docx.

## Getting started

Requires Node.js 20 or newer and [pnpm](https://pnpm.io).

```bash
git clone https://github.com/Aayush0966/PRIME-CV.git
cd PRIME-CV
pnpm install
cp .env.example .env.local
pnpm dev
```

The editor, templates and PDF export work with almost no configuration (PDF export needs a Chromium, see `PDF_CHROMIUM_PATH`). A database is only needed for accounts and sync. See `.env.example` for every variable:

| Variable | Needed for |
| --- | --- |
| `AUTH_SECRET`, `MONGO_URI` | Accounts and cloud sync |
| `NEXT_PUBLIC_BASE_URL` | Absolute URLs (reset emails, metadata) |
| `PDF_CHROMIUM_PATH` | Local Chromium for PDF export. On serverless, `@sparticuz/chromium` is used |
| `ANTHROPIC_API_KEY` or `GEMINI_API_KEY` | Optional AI drafting, tailoring and cover letters (`ANTHROPIC_MODEL` / `GEMINI_MODEL` override the model) |
| `AI_ANTHROPIC_URL` | Override the Anthropic endpoint (used for local test mocks) |
| `RESEND_API_KEY` | Password reset emails |
| `CLOUDINARY_*` | Profile photo upload in Settings |
| `AUTH_GOOGLE_*`, `AUTH_GITHUB_*` | Social sign-in |

## Scripts

| Command | Does |
| --- | --- |
| `pnpm dev` | Dev server |
| `pnpm build` / `pnpm start` | Production build and server. Type errors and lint errors fail the build |
| `pnpm typecheck` | `tsc --noEmit` |
| `pnpm lint` | ESLint |
| `pnpm e2e` | Playwright smoke test against a running app (`BASE_URL`, optional `CHROMIUM_PATH`) |

## Privacy and limits

- Without an account, nothing is stored on the server. PDF rendering sends your CV to the server and returns the file without saving it.
- `/api/pdf`, `/api/ai` and `/api/cvData` validate their input and are rate limited per IP. The limiter is in memory, so use a shared store (for example Redis) if you run several instances.
- The AI route builds its prompts on the server, so it cannot be used as a general-purpose proxy.

## Project structure

```
app/          Routes, API handlers and server actions (Next.js App Router)
components/   Editor, CV templates, landing page and UI primitives
context/      CV editor state
lib/cv/       CV schema, roles, templates, import, export and analysis
lib/pdf/      Server-side PDF rendering with Chromium
lib/server/   AI, email and rate limiting
models/       Mongoose models for accounts and synced CVs
scripts/      Playwright smoke test and the MongoDB keep-alive ping
```

## Design

"Paper and ink": warm paper surfaces, near-black ink and one orange accent, with light and dark themes from the same tokens (`styles/globals.css`). Fonts: Bricolage Grotesque (display), Geist (UI), Geist Mono (data), Newsreader (serif).

## Contributing

Anyone can contribute. See [CONTRIBUTING.md](CONTRIBUTING.md) for setup and the checks CI runs.

## License

[MIT](LICENSE) © Aayush Budhathoki
