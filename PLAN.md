# AI-Focused Dynamic Portfolio Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use `superpowers:subagent-driven-development` (recommended) or `superpowers:executing-plans` to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Rebuild `bikeeprajapati.com.np` into an AI-first, self-updating Next.js portfolio with an animated robotic and AI systems theme, live GitHub and Hugging Face telemetry, structured git-backed career/architecture data, and a spam-protected contact API.

**Architecture:** Option A (Serverless Dynamic) — Next.js App Router (TypeScript) on Vercel with Tailwind CSS and Framer Motion. Experience, education, and flagship AI project overrides live in Zod-validated `content/*.json` files; live GitHub repos, READMEs, and Hugging Face Space statuses are fetched server-side with ISR (`revalidate`) and fall back to `content/github-fallback.json`; contact inquiries submit through `/api/contact` via Resend.

**Tech Stack:** Next.js (App Router, TypeScript), Tailwind CSS, Framer Motion, Zod, `react-markdown` + `remark-gfm` + `rehype-sanitize`, Resend, Vitest + React Testing Library.

**Spec:** [docs/PRD-ai-dynamic-portfolio.md](docs/PRD-ai-dynamic-portfolio.md) and [AGENTS.md](AGENTS.md).

---

## Global Constraints
- **Option A only:** No database, FastAPI server, Docker Compose runtime, or `/admin` CMS in MVP.
- **Robotic & AI theme:** Dark-first (`#060D0B` canvas, `#0B1714` cards, `#122620` elevated surfaces, Emerald `#10B981` -> Cyan `#06B6D4` -> Violet `#8B5CF6` signal accents), subtle blueprint grid, `Space Grotesk`/`Manrope` + `JetBrains Mono`.
- **Motion discipline:** Animate GPU-composited properties (`transform`, `opacity`) and honor `prefers-reduced-motion` in CSS and Framer Motion (`useReducedMotion`).
- **Prose rule:** Zero em-dashes (`—`), en-dashes (`–`), or slashes (`/`) in public narrative prose (technical identifiers, code tags, routes, and URLs are exempt).
- **Security:** `GITHUB_TOKEN` and `RESEND_API_KEY` are server-only; never prefix with `NEXT_PUBLIC_`. Sanitize all external Markdown with `rehype-sanitize`.
- **No fake AI:** Do not port `js/chatbot.js`; real grounded RAG `/api/ask` is deferred to Phase 2.
- **Continuity:** Keep `public/resume.pdf` with both View in Browser and Download PDF actions; preserve `CNAME` or Vercel custom domain docs for `bikeeprajapati.com.np`.

## Review Focus
1. **GitHub API outage or 403 rate limit:** `getPortfolioProjects()` and `getGitHubProfile()` must catch network/HTTP errors and return `content/github-fallback.json` with zero uncaught throws or empty grids (pinned in Task 3).
2. **Relative image and link paths in fetched GitHub READMEs:** `![arch](./docs/arch.png)` or `[guide](docs/setup.md)` must be rewritten to `raw.githubusercontent.com` / `github.com` so `/projects/[slug]` never renders broken images (pinned in Task 3).
3. **XSS payload inside external GitHub README Markdown:** `<script>` tags, `javascript:` URLs, and inline `onerror` handlers must be stripped by `rehype-sanitize` before rendering (pinned in Task 3).
4. **Contact form spam & burst abuse:** Filled honeypot field must silently return `200` without calling Resend, and exceeding the per-IP window must return `429` (pinned in Task 6).
5. **Repo noise leakage:** Forks, archived repos, repos without the `portfolio` topic (and not pinned/overridden), and repos in `hiddenRepos` must never appear in the explorer (pinned in Task 3).

---

## File Structure Overview
- `package.json`, `tsconfig.json`, `next.config.ts`, `tailwind.config.ts`, `vitest.config.ts`, `.env.example`
- `public/resume.pdf`, `public/icon.svg`, `public/og-image.png`
- `content/profile.json`, `content/experience.json`, `content/education.json`, `content/projects.json`, `content/github-fallback.json`
- `src/lib/schemas.ts`, `src/lib/content.ts`, `src/lib/github.ts`, `src/lib/huggingface.ts`, `src/lib/markdown.ts`, `src/lib/rate-limit.ts`
- `src/app/layout.tsx`, `src/app/globals.css`, `src/app/page.tsx`, `src/app/projects/[slug]/page.tsx`, `src/app/api/contact/route.ts`
- `src/components/Navbar.tsx`, `src/components/HeroConsole.tsx`, `src/components/SignalWaveform.tsx`, `src/components/PipelineVisualizer.tsx`, `src/components/AvailabilityCard.tsx`, `src/components/ExperienceTimeline.tsx`, `src/components/ProjectExplorer.tsx`, `src/components/ProjectCard.tsx`, `src/components/ReadmeViewer.tsx`, `src/components/ResumeSection.tsx`, `src/components/ContactForm.tsx`
- `tests/` mirroring `src/lib/` and `src/components/`

---

### Task 1: Project Scaffolding, Tooling & Environment Setup

**Files:**
- Create: `package.json`, `tsconfig.json`, `next.config.ts`, `postcss.config.mjs`, `vitest.config.ts`, `.env.example`
- Move: `resume.pdf` -> `public/resume.pdf`
- Remove: legacy static root files (`index.html`, `css/`, `js/`, `cleanup-portfolio.sh`) once Next.js app boots cleanly
- Modify: `.gitignore`

**Interfaces:**
- Consumes: Existing `resume.pdf` in repo root.
- Produces: Working Next.js App Router + TypeScript + Tailwind + Framer Motion + Zod + Vitest workspace; `.env.example` documenting `GITHUB_TOKEN`, `RESEND_API_KEY`, `CONTACT_TO_EMAIL`, `NEXT_PUBLIC_SITE_URL`.

- [ ] **Step 1: Initialize Next.js App Router project files & dependencies**
  Configure `package.json` with `next`, `react`, `react-dom`, `framer-motion`, `zod`, `lucide-react`, `react-markdown`, `remark-gfm`, `rehype-sanitize`, `resend`, and dev deps `typescript`, `tailwindcss`, `@tailwindcss/postcss`, `vitest`, `@vitejs/plugin-react`, `@testing-library/react`, `@testing-library/jest-dom`, `jsdom`, `eslint`, `eslint-config-next`.
- [ ] **Step 2: Configure TypeScript, Next.js (`images.remotePatterns` for `avatars.githubusercontent.com` and `raw.githubusercontent.com`), Vitest (`jsdom` + `@/` alias), and `.env.example`**
  Include `GITHUB_TOKEN=`, `RESEND_API_KEY=`, `CONTACT_TO_EMAIL=workwithbikee@gmail.com`, `NEXT_PUBLIC_SITE_URL=https://bikeeprajapati.com.np`.
- [ ] **Step 3: Move `resume.pdf` to `public/resume.pdf`, update `.gitignore` for `.next/`, `coverage/`, `.env*.local`, and remove legacy `index.html`, `css/`, `js/`, `cleanup-portfolio.sh`**
- [ ] **Step 4: Add a smoke test (`tests/setup.test.ts`) and verify toolchain**
  Run: `npm run test -- --run && npm run lint && npm run typecheck`
  Expected: All three commands exit with code 0.
- [ ] **Step 5: Commit**
  ```bash
  git add -A
  git commit -m "chore: scaffold Next.js App Router, Tailwind, Framer Motion, and Vitest"
  ```

---

### Task 2: Typed Content Layer & Zod Schemas (`content/*.json`)

**Files:**
- Create: `src/lib/schemas.ts`, `src/lib/content.ts`
- Create: `content/profile.json`, `content/experience.json`, `content/education.json`, `content/projects.json`, `content/github-fallback.json`
- Test: `tests/lib/content.test.ts`

**Interfaces:**
- Consumes: Task 1 TypeScript/Zod setup.
- Produces:
  - `getProfile(): ProfileData`
  - `getExperience(): ExperienceItem[]`
  - `getEducation(): EducationItem[]`
  - `getProjectOverrides(): ProjectOverridesConfig` (`{ hiddenRepos: string[], projects: ProjectOverride[] }`)
  - `getGitHubFallback(): GitHubFallbackSnapshot`
  - Exported types: `ProfileData`, `ExperienceItem`, `EducationItem`, `ProjectOverride`, `ProjectTier` (`'flagship' | 'featured' | 'foundation'`), `ProjectCategory` (`'Agentic Workflows' | 'RAG & Search' | 'Climate & Domain AI' | 'MLOps & Backend' | 'Full-Stack Foundations'`), `GitHubFallbackSnapshot`.

- [ ] **Step 1: Write failing tests in `tests/lib/content.test.ts`**
  Assert that:
  1. `getProfile()`, `getExperience()`, `getEducation()`, `getProjectOverrides()`, and `getGitHubFallback()` parse cleanly against Zod schemas.
  2. `getExperience()[0].company` is `"28Softwares"` and `getEducation()[0].institution` contains `"Shanker Dev Campus"`.
  3. Flagship overrides include `dristi-ai-adaptation-engine`, `dristi-ai-score-card-engine`, `Mail-agent`, and `docmind`, while legacy `Dev Weekends LMS` and `ShopO` have `tier: 'foundation'`.
  4. Narrative prose fields across `profile.json`, `experience.json`, and `projects.json` contain zero em-dashes (`—`), en-dashes (`–`), or slashes (`/`).
- [ ] **Step 2: Run test to verify it fails**
  Run: `npx vitest run tests/lib/content.test.ts`
  Expected: FAIL (module not found).
- [ ] **Step 3: Implement `src/lib/schemas.ts`, `src/lib/content.ts`, and seed `content/*.json`**
  Populate authentic AI-focused copy for Bikee Prajapati (28Softwares AI Associate, Shanker Dev Campus Dec 2026, flagship AI architecture steps, trade-offs, Hugging Face `Vickypy` metadata, and initial `github-fallback.json` snapshot).
- [ ] **Step 4: Run test to verify it passes**
  Run: `npx vitest run tests/lib/content.test.ts`
  Expected: PASS.
- [ ] **Step 5: Commit**
  ```bash
  git add src/lib/schemas.ts src/lib/content.ts content/ tests/lib/content.test.ts
  git commit -m "feat: add Zod-validated git-backed content layer and fallback snapshot"
  ```

---

### Task 3: Live GitHub, Hugging Face & Safe Markdown Services (ISR + Fallback)

**Files:**
- Create: `src/lib/github.ts`, `src/lib/huggingface.ts`, `src/lib/markdown.ts`
- Test: `tests/lib/github.test.ts`, `tests/lib/huggingface.test.ts`, `tests/lib/markdown.test.ts`

**Interfaces:**
- Consumes: `getProjectOverrides()`, `getGitHubFallback()` from `src/lib/content.ts`.
- Produces:
  - `getGitHubProfile(): Promise<LiveProfileTelemetry>` (avatarUrl, bio, location, publicRepos, followers, currentlyBuildingRepo, fromFallback)
  - `getMergedProjects(): Promise<PortfolioProject[]>` (merges pinned + `portfolio`-topic + overridden repos, excludes forks/archived/`hiddenRepos`, attaches `ProjectOverride` fields, sorted by flagship/featured order)
  - `getProjectBySlug(slug: string): Promise<PortfolioProjectDetail | null>` (includes fetched & URL-rewritten README markdown)
  - `getHuggingFaceSpaceStatus(spaceId: string): Promise<HfSpaceStatus>` (`'RUNNING' | 'SLEEPING' | 'BUILDING' | 'PAUSED' | 'UNKNOWN'`)
  - `rewriteReadmeRelativeUrls(markdown: string, owner: string, repo: string, branch?: string): string`

- [ ] **Step 1: Write failing tests for GitHub, Hugging Face, and Markdown**
  - `tests/lib/github.test.ts`:
    - Mock `fetch` returning 403 rate limit -> `getGitHubProfile()` and `getMergedProjects()` return fallback data with `fromFallback: true` and do not throw.
    - Mock `fetch` returning a mix of pinned repos, a `portfolio`-topic repo, a fork, an archived repo, an untagged repo, and a repo in `hiddenRepos` -> only pinned, overridden, and non-fork `portfolio`-topic repos (not in `hiddenRepos`) are returned.
  - `tests/lib/huggingface.test.ts`:
    - Mock HF Space API returning `{ runtime: { stage: 'RUNNING' } }` -> returns `'RUNNING'`; network error -> returns `'UNKNOWN'` without throwing.
  - `tests/lib/markdown.test.ts`:
    - `rewriteReadmeRelativeUrls('![arch](./docs/arch.png) [doc](docs/guide.md)', 'bikeeprajapati', 'Mail-agent', 'main')` rewrites image to `https://raw.githubusercontent.com/bikeeprajapati/Mail-agent/main/docs/arch.png` and link to `https://github.com/bikeeprajapati/Mail-agent/blob/main/docs/guide.md`, while leaving absolute `https://` URLs untouched.
    - Sanitization helper/config strips `<script>alert(1)</script>` and `javascript:` links.
- [ ] **Step 2: Run tests to verify they fail**
  Run: `npx vitest run tests/lib/github.test.ts tests/lib/huggingface.test.ts tests/lib/markdown.test.ts`
  Expected: FAIL.
- [ ] **Step 3: Implement `src/lib/github.ts`, `src/lib/huggingface.ts`, and `src/lib/markdown.ts`**
  Use Next.js `fetch(..., { next: { revalidate: 3600 } })` (900s for HF Spaces, 21600s for READMEs) and server-only `process.env.GITHUB_TOKEN`.
- [ ] **Step 4: Run tests to verify they pass**
  Run: `npx vitest run tests/lib/github.test.ts tests/lib/huggingface.test.ts tests/lib/markdown.test.ts`
  Expected: PASS.
- [ ] **Step 5: Commit**
  ```bash
  git add src/lib/github.ts src/lib/huggingface.ts src/lib/markdown.ts tests/lib/
  git commit -m "feat: add ISR GitHub/Hugging Face services with fallback and safe README rewriting"
  ```

---

### Task 4: Robotic & AI Theme Shell, Animated Hero Console & Career Sections

**Files:**
- Create: `src/app/layout.tsx`, `src/app/globals.css`, `src/components/Navbar.tsx`, `src/components/SignalWaveform.tsx`, `src/components/PipelineVisualizer.tsx`, `src/components/AvailabilityCard.tsx`, `src/components/HeroConsole.tsx`, `src/components/ExperienceTimeline.tsx`, `src/components/ResumeSection.tsx`
- Test: `tests/components/HeroConsole.test.tsx`, `tests/components/Navbar.test.tsx`

**Interfaces:**
- Consumes: `ProfileData`, `ExperienceItem[]`, `EducationItem[]`, `LiveProfileTelemetry`, `HfSpaceStatus`.
- Produces: Complete robotic & AI theme root layout (`Space Grotesk` + `JetBrains Mono` via `next/font/google`), responsive HUD navbar with accessible mobile drawer, animated Hero Console (`● BUILDING AI`, waveform, animated `Query -> Hybrid RAG -> LangGraph -> FastAPI` pipeline, gradient-bordered availability card, live telemetry strip), Experience & Education timeline, and Résumé View + Download module.

- [ ] **Step 1: Write failing component tests (`tests/components/Navbar.test.tsx`, `tests/components/HeroConsole.test.tsx`)**
  - `Navbar`: mobile menu toggle button opens and closes the navigation drawer with `aria-expanded` and closes on `Escape`.
  - `HeroConsole`: renders `Bikee Prajapati`, `BUILDING AI`, pipeline nodes (`Query`, `Hybrid RAG`, `LangGraph`, `FastAPI`), live `Currently Building` repo name, and `OPEN TO WORK` availability card.
- [ ] **Step 2: Run tests to verify they fail**
  Run: `npx vitest run tests/components/Navbar.test.tsx tests/components/HeroConsole.test.tsx`
  Expected: FAIL.
- [ ] **Step 3: Implement `globals.css` (dark obsidian `#060D0B` grid, emerald-cyan-violet variables, `prefers-reduced-motion`), `layout.tsx`, and the Hero/Navbar/Experience/Résumé components**
  Ensure all Framer Motion animations check `useReducedMotion()`.
- [ ] **Step 4: Run tests to verify they pass**
  Run: `npx vitest run tests/components/Navbar.test.tsx tests/components/HeroConsole.test.tsx`
  Expected: PASS.
- [ ] **Step 5: Commit**
  ```bash
  git add src/app/layout.tsx src/app/globals.css src/components/ tests/components/
  git commit -m "feat: build animated robotic AI theme shell, hero console, timeline, and resume section"
  ```

---

### Task 5: Flagship AI Showcase, Dynamic Project Explorer & `/projects/[slug]` Page

**Files:**
- Create: `src/components/ProjectCard.tsx`, `src/components/ProjectExplorer.tsx`, `src/components/ReadmeViewer.tsx`, `src/app/page.tsx`, `src/app/projects/[slug]/page.tsx`
- Test: `tests/components/ProjectExplorer.test.tsx`, `tests/components/ReadmeViewer.test.tsx`

**Interfaces:**
- Consumes: `getMergedProjects()`, `getProjectBySlug()`, `getGitHubProfile()`, `getHuggingFaceSpaceStatus()`, `getExperience()`, `getEducation()`, `getProfile()`.
- Produces: Home page (`/`) wiring Hero -> Flagship AI Systems -> Interactive Project Explorer -> Experience & Education -> Résumé -> Contact; dynamic SEO-indexable detail page (`/projects/[slug]`) with architecture pipeline breakdown, engineering trade-offs, evaluation notes, and sanitized live GitHub README.

- [ ] **Step 1: Write failing tests (`tests/components/ProjectExplorer.test.tsx`, `tests/components/ReadmeViewer.test.tsx`)**
  - `ProjectExplorer`: filtering by category (`RAG & Search`), filtering by tech chip (`LangGraph`), searching by keyword, and switching sort (`Featured`, `Recently Updated`, `Most Starred`) updates visible cards deterministically.
  - `ReadmeViewer`: renders Markdown headings/code blocks and strips `<script>` tags cleanly.
- [ ] **Step 2: Run tests to verify they fail**
  Run: `npx vitest run tests/components/ProjectExplorer.test.tsx tests/components/ReadmeViewer.test.tsx`
  Expected: FAIL.
- [ ] **Step 3: Implement `ProjectCard.tsx`, `ProjectExplorer.tsx`, `ReadmeViewer.tsx`, `src/app/page.tsx`, and `src/app/projects/[slug]/page.tsx` (with `generateMetadata` and `notFound()`)**
- [ ] **Step 4: Run tests to verify they pass**
  Run: `npx vitest run tests/components/ProjectExplorer.test.tsx tests/components/ReadmeViewer.test.tsx`
  Expected: PASS.
- [ ] **Step 5: Commit**
  ```bash
  git add src/components/ProjectCard.tsx src/components/ProjectExplorer.tsx src/components/ReadmeViewer.tsx src/app/page.tsx src/app/projects/ tests/components/
  git commit -m "feat: add flagship AI showcase, dynamic project explorer, and /projects/[slug] detail route"
  ```

---

### Task 6: Contact Form API, SEO/Social Assets, Docs & Full Verification

**Files:**
- Create: `src/lib/rate-limit.ts`, `src/app/api/contact/route.ts`, `src/components/ContactForm.tsx`, `public/icon.svg`, `src/app/opengraph-image.tsx` (dynamic OG card matching the robotic waveform theme)
- Modify: `src/app/layout.tsx` (canonical URL, favicon, OG/Twitter metadata), `src/app/page.tsx` (wire `ContactForm`), `README.md`
- Test: `tests/api/contact.test.ts`

**Interfaces:**
- Consumes: `RESEND_API_KEY`, `CONTACT_TO_EMAIL` env vars; `ContactForm` posts `{ name, email, inquiryType, message, website }` (where `website` is the hidden honeypot) to `POST /api/contact`.
- Produces: Spam-protected contact endpoint, Contact UI section, complete SEO/social preview metadata, and updated `README.md` with local run and Vercel deployment steps.

- [ ] **Step 1: Write failing tests in `tests/api/contact.test.ts`**
  Assert:
  1. Invalid email or short message returns `400` with field error details.
  2. Non-empty honeypot (`website: "http://spam.test"`) returns `200` without invoking Resend.
  3. Valid payload invokes Resend once and returns `200`.
  4. Exceeding per-IP rate limit (e.g., 5 requests/10min) returns `429`.
- [ ] **Step 2: Run test to verify it fails**
  Run: `npx vitest run tests/api/contact.test.ts`
  Expected: FAIL.
- [ ] **Step 3: Implement `src/lib/rate-limit.ts`, `src/app/api/contact/route.ts`, `src/components/ContactForm.tsx`, `public/icon.svg`, `src/app/opengraph-image.tsx`, and update `layout.tsx`, `page.tsx`, and `README.md`**
- [ ] **Step 4: Run full verification suite**
  Run: `npx vitest run && npm run lint && npm run typecheck && npm run build`
  Expected: All tests pass, zero lint/type errors, production Next.js build succeeds cleanly.
- [ ] **Step 5: Commit**
  ```bash
  git add -A
  git commit -m "feat: add spam-protected contact API, robotic OG image, SEO metadata, and docs"
  ```
