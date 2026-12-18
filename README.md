# Bikee Prajapati — Dynamic AI Engineering Portfolio

Live at **[bikeeprajapati.com.np](https://bikeeprajapati.com.np)** — a self-updating, AI-focused engineering portfolio built with Next.js App Router, Tailwind CSS, Framer Motion, Zod, and server-side ISR for GitHub and Hugging Face telemetry.

## Architecture (Option A)

- **Animated Robotic & AI Interface:** Dark obsidian canvas (`#060D0B`) with technical grid lines, emerald-to-cyan-to-violet signal waveforms, animated pipeline visualizer, and `prefers-reduced-motion` support.
- **Live Automated Sync (ISR):** Server-side GitHub API sync (pinned repos, curated overrides, and non-fork repos tagged `portfolio`) plus live Hugging Face Space runtime status (`Vickypy`), backed by a resilient snapshot in `content/github-fallback.json`.
- **Git-Backed Structured Content:** Edit `content/profile.json`, `content/experience.json`, `content/education.json`, and `content/projects.json` (all Zod-validated at build/test time) without managing a database.
- **Contact API (`/api/contact`):** Zod validation, honeypot spam protection, per-IP rate limiting, and Resend email delivery.

## Running Locally

```bash
cp .env.example .env.local
npm install
npm run dev
```

Open `http://localhost:3000`.

## Verification

```bash
npm test
npm run lint
npm run typecheck
npm run build
```

## Deploying to Vercel

1. Import this repository in Vercel.
2. Add environment variables from `.env.example` (`GITHUB_TOKEN`, `RESEND_API_KEY`, `CONTACT_TO_EMAIL`, `NEXT_PUBLIC_SITE_URL`).
3. Point `bikeeprajapati.com.np` DNS records to Vercel.
