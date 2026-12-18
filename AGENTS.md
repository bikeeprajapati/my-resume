# AGENTS.md — Bikee Prajapati AI Portfolio Rules & Conventions

This repository builds the dynamic AI engineering portfolio for **Bikee Prajapati** (`bikeeprajapati.com.np`).
Read [docs/PRD-ai-dynamic-portfolio.md](docs/PRD-ai-dynamic-portfolio.md) before making architectural or feature changes.

---

## 1. Architecture & Stack (Option A)
- **Framework:** Next.js (App Router, TypeScript) deployed on Vercel (`$0/month`, zero cold starts).
- **Styling & Motion:** Tailwind CSS + Framer Motion.
- **Content Layer:** Typed, Zod-validated JSON/MDX files in `content/` (`profile.json`, `experience.json`, `education.json`, `projects.json`, `github-fallback.json`). Do not introduce a database, FastAPI backend, or `/admin` CMS for MVP.
- **External APIs:** Fetch GitHub GraphQL/REST (`bikeeprajapati`) and Hugging Face Hub (`Vickypy`) **server-side only** with Next.js ISR (`revalidate`).
- **Contact Form:** Handle submissions in `/api/contact` with Zod validation, honeypot spam protection, per-IP rate limiting, and Resend delivery.

---

## 2. Visual & Motion Standards (Robotic & AI Theme)
- **Theme:** Full-page dark robotic & AI systems command-center interface (not a light GitHub profile clone).
  - Surfaces: `#060D0B` canvas, `#0B1714` cards, `#122620` elevated modules, subtle technical grid backdrop.
  - Signal palette: Emerald (`#10B981`) -> Cyan (`#06B6D4`) -> Violet (`#8B5CF6`) for waveforms, gradient borders, active states, and pipeline pulses.
  - Typography: Geometric sans (`Space Grotesk` or `Manrope`) for UI/copy; `JetBrains Mono` for telemetry, status LEDs, and pipeline nodes.
- **Motion discipline:**
  - Animate only GPU-composited properties (`transform`, `opacity`) where possible.
  - Always respect `prefers-reduced-motion` in both CSS and Framer Motion (`useReducedMotion`).
- **Responsive UX:**
  - Never hide navigation on mobile without a working keyboard-accessible drawer.
  - Keep WCAG AA contrast in both dark (default) and optional light modes.

---

## 3. Copy & Positioning Rules
- **AI-first framing:** Position Bikee as an AI Engineer focused on Agentic Workflows, Hybrid RAG, and Production AI Systems (currently AI Associate at 28Softwares; graduating Shanker Dev Campus in December 2026). Full-stack and DevOps support AI delivery.
- **Strict prose rule:** Avoid em-dashes (`—`), en-dashes (`–`), and slashes (`/`) in public-facing narrative prose. Technical labels, code tags, routes (`/projects/[slug]`), and URLs are exempt.
  - Bad: `Built a RAG pipeline — fast/reliable — without LangChain.`
  - Good: `Built a fast and reliable RAG pipeline from scratch without LangChain.`
- **Tone:** Direct, authentic, concrete engineering details. No generic marketing fluff.
- **Project hierarchy:** Flagship AI systems (`dristi-ai-adaptation-engine`, `dristi-ai-score-card-engine`, `Mail-agent`, `DocMind`, `Vickypy` LangGraph Space) come first. Legacy full-stack apps (`Dev Weekends LMS`, `ShopO`) stay under `foundation`.
- **No fake AI:** Do not ship a scripted keyword FAQ widget. A real grounded RAG assistant (`/api/ask`) is reserved for Phase 2.

---

## 4. Data Safety, Caching & Resilience
- **Secrets:** Never expose `GITHUB_TOKEN` or `RESEND_API_KEY` to client code or prefix them with `NEXT_PUBLIC_`.
- **Fallback guarantee:** Every GitHub and Hugging Face fetch must catch errors/rate limits and fall back cleanly to `content/github-fallback.json` (or omit optional status pills). Never render broken or empty screens.
- **Repo noise control:** Only display pinned repos, repos explicitly listed in `content/projects.json`, and non-fork public repos tagged with the GitHub topic `portfolio` (excluding `hiddenRepos`).
- **Safe Markdown rendering:** Sanitize all fetched GitHub `README.md` content (`rehype-sanitize`) and rewrite relative image/link paths to `raw.githubusercontent.com` or `github.com`.

---

## 5. Code & Repository Hygiene
- Validate all `content/*.json` files with Zod schemas so malformed edits fail fast at build time.
- Keep `public/resume.pdf` accessible with both **View in Browser** and **Download PDF** actions.
- Do not leave one-off helper scripts (like `cleanup-portfolio.sh`), dead CSS classes, or stale `TODO` comments in the repo.
- Run typecheck, lint, and production build (`npm run build`) to verify changes before reporting completion.
