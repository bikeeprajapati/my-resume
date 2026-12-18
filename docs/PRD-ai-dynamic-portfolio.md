# Product Requirements Document (PRD): AI-Focused Dynamic Portfolio

- **Owner:** Bikee Prajapati (Bikki Prajapati)
- **Version:** 2.1 (AI-Focused, Serverless Dynamic Architecture)
- **Date:** December 18, 2026
- **Domain:** `bikeeprajapati.com.np`
- **Primary Profiles:** GitHub (`github.com/bikeeprajapati`), Hugging Face (`Vickypy`), LinkedIn (`linkedin.com/in/bikee-prajapati9898`)

---

## 1. Objective & Positioning

Rebuild `bikeeprajapati.com.np` into a fast, self-updating, **AI-first engineering portfolio** with a cohesive **animated robotic and AI systems theme** inspired by the dark emerald-to-cyan signal banner on `github.com/bikeeprajapati`.

### Positioning Shift
- **Primary identity:** AI Engineer specializing in Agentic Workflows, Hybrid RAG, and Production AI Systems.
- **Secondary strength:** Full-stack and DevOps engineering presented as the execution layer that ships AI systems to production, rather than the headline identity.
- **Target audience:** AI engineering hiring managers, technical founders, and ML teams who want to inspect system architecture, live demos, and real GitHub code quickly.

### Goals
- Automatically reflect new public work, repository updates, and Hugging Face Space status without manual HTML edits.
- Highlight AI engineering depth (pipelines, model choices, orchestration, failure modes, and evaluation) rather than generic project blurbs.
- Run at **$0/month** with **zero cold starts** and **zero database maintenance** by using Next.js Incremental Static Regeneration (ISR) on Vercel with git-backed structured content.
- Fix all UX, mobile navigation, SEO, and metadata gaps present in the current static site.

### Non-Goals & Anti-Goals
- **No custom backend database or `/admin` CMS** for MVP (avoiding auth surface area, DB ops, and free-tier sleep delays).
- **No unfiltered dump of every GitHub repo** (forks, coursework, and scratch repos must not dilute flagship AI work).
- **No fake "AI" chatbot** (either omit the scripted FAQ widget or replace it with a real grounded RAG assistant in Phase 2).
- **No em-dashes, en-dashes, or slashes in narrative prose** (technical labels, code identifiers, routes, and URLs remain standard).

---

## 2. Architecture Selection (Approaches Considered)

| Option | Stack | Trade-off | Decision |
| --- | --- | --- | --- |
| **Option A (Selected)** | **Next.js (App Router) on Vercel + ISR + Git-backed JSON/MDX content** | $0 hosting, zero cold starts, live GitHub & HF sync, server-side contact API; experience updates happen via git edit + push instead of a web `/admin` UI. | **Selected** |
| Option B | Next.js + FastAPI + PostgreSQL + `/admin` | Full browser CMS and live FastAPI showcase, but requires always-on VPS or paid DB to avoid 30-60s cold starts, plus auth/backup maintenance. | Rejected (over-engineered for rare content edits) |
| Option C | GitHub Pages + Scheduled GitHub Actions | Zero runtime API calls, but no on-demand server routes, no live README fetching, and requires third-party form widgets. | Rejected (too limited for dynamic exploration) |

---

## 3. Dynamic Data Architecture

### 3.1 Live GitHub Integration (Automated via ISR)
- **Source:** GitHub GraphQL API (primary) and REST API (README & fallback) for user `bikeeprajapati`, authenticated server-side via `GITHUB_TOKEN` (never exposed to the client).
- **Inclusion Rule (Noise Control):**
  - Always include **Pinned Repositories** and repositories explicitly listed in `content/projects.json`.
  - Automatically include any additional public, non-fork repository tagged with the GitHub topic `portfolio`.
  - Support an explicit `hiddenRepos` list in `content/projects.json` to suppress unwanted repos.
- **Auto-Synced Data:**
  - Profile metadata: bio, location (Kathmandu, Nepal), avatar, public repo count, recent push timestamp.
  - "Currently Building" signal: most recently pushed non-archived repository.
  - Repository cards: name, description, primary language, topics, stars, forks, last updated date, homepage URL, repo URL.
  - Contribution activity: recent commit activity summary or contribution graph.
  - On-demand `README.md`: fetched and rendered on `/projects/[slug]` with relative image and link paths automatically rewritten to `raw.githubusercontent.com` / `github.com` so visuals never break.
- **Caching & Resilience:**
  - Next.js server `fetch` with ISR (`revalidate: 3600` for profile/repos, `revalidate: 21600` for READMEs).
  - Fallback snapshot committed at `content/github-fallback.json` (refreshable via script at build time) so rate limits or GitHub outages never produce empty states or 500 errors.

### 3.2 Live Hugging Face Spaces Integration
- **Source:** Hugging Face Hub API for user `Vickypy` (specifically the LangGraph ReAct agent prototype and DocMind Space).
- **Auto-Synced Data:** Live Space runtime stage (`RUNNING`, `SLEEPING`, `BUILDING`, `PAUSED`) and direct launch URL.
- **UX Value:** Displays a live status pill on AI demos so visitors know whether a Space is warm or needs a brief wake-up before clicking.
- **Caching:** ISR `revalidate: 900` (15 minutes) with graceful fallback (`status: unknown` omits the pill instead of showing an error).

### 3.3 Git-Backed Structured Content (`content/`)
Non-GitHub career and AI architecture data lives in typed, schema-validated files inside `content/` (validated with Zod at build/runtime):

- `content/profile.json`:
  - Name, AI-focused headline, short narrative bio, location, toggleable availability badge (e.g., `Open to AI Engineering Roles`), email, social links, résumé PDF path.
- `content/experience.json`:
  - Structured timeline starting with **28Softwares (AI Associate)** contract details, responsibilities, and shipped AI outcomes, followed by prior AI internship, Dev Weekends Fellowship, and production Drupal engineering stint.
- `content/education.json`:
  - **Shanker Dev Campus, Tribhuvan University** (Information Management, graduating December 2026) and relevant coursework or focus areas.
- `content/projects.json`:
  - Curated overrides keyed by GitHub repo name for flagship systems:
    - `dristi-ai-adaptation-engine`
    - `dristi-ai-score-card-engine`
    - `Mail-agent`
    - `docmind` (from-scratch RAG pipeline)
    - `Vickypy` LangGraph ReAct agent Space
  - Fields per override: `slug`, `displayTitle`, `tier` (`flagship` | `featured` | `foundation`), `category`, `oneLiner`, `problemStatement`, `architectureSteps` (or Mermaid diagram string), `modelsAndStack`, `engineeringTradeoffs`, `evaluationNotes`, `demoUrl`, `hfSpaceId`, `featuredOrder`.
  - Older non-AI projects (`Dev Weekends LMS`, `ShopO`) are categorized under `foundation` so they remain accessible via filter without competing with flagship AI work.
- `content/projects/<slug>.mdx` (optional):
  - Long-form architecture deep dives for flagship systems when a repo README is too setup-focused.

---

## 4. Core Features & User Flows

### 4.1 Visual Theme: Animated Robotic & AI Systems Interface
The entire site expands the robotic, signal-driven aesthetic of your `BUILDING AI` banner into a full-page **AI Systems Command Center** (dark-first, with an optional high-contrast light mode toggle):

- **Color System & Surface Language:**
  - Deep obsidian and dark emerald-slate surfaces (`#060D0B` canvas, `#0B1714` cards, `#122620` elevated modules) over a subtle technical blueprint grid.
  - Signature tri-tone signal accents matching your banner: **Emerald (`#10B981`) -> Cyan (`#06B6D4`) -> Electric Violet (`#8B5CF6`)** for active states, gradient borders, waveforms, and pipeline pulses.
  - Crisp geometric sans + monospace HUD typography (`Space Grotesk` or `Manrope` for headings/body, `JetBrains Mono` for telemetry, status pills, and pipeline nodes).
- **Signature Animated Robotic & AI Elements (GPU-friendly, 60fps, `prefers-reduced-motion` compliant):**
  1. **Animated Signal Waveform Hero:** Smoothly oscillating emerald-to-cyan-to-violet vertical signal bars spanning the hero banner, with subtle pointer reactivity on desktop.
  2. **Live Animated AI Pipeline Visualizer:** Interactive node-and-edge flow (`Query -> Hybrid RAG -> LangGraph -> FastAPI`) with traveling light pulses along the connectors so visitors immediately see your agentic architecture motif in motion.
  3. **Robotic HUD Framing & Live Telemetry:** Subtle corner brackets, live pulsing `● BUILDING AI` status LED, live **Currently Building** GitHub repo ticker, and live **Hugging Face Space** runtime indicator (`RUNNING` / `SLEEPING`).
  4. **Gradient-Bordered Availability & Capabilities Card:** Animated emerald-to-violet border card displaying `OPEN TO WORK · remote · full-time or contract`, color-coded capability pills (`RAG & LangGraph Agents`, `Python · FastAPI`, `FAISS · PostGIS`, `MERN · Next.js`), and the animated 6-bar signal mark + `workwithbikee@gmail.com`.
  5. **Motion & Micro-Interactions:** Staggered HUD reveal animations on scroll, smooth layout transitions when filtering/sorting AI projects, and subtle hover glow/LED feedback on system cards.
- **Navigation:** Sticky translucent dark HUD navbar (`Overview`, `AI Systems`, `Repos`, `Experience`, `Résumé`, `Contact`) with a clean mobile slide-out drawer below `768px`.

### 4.2 Flagship AI Systems Showcase (Above the Fold / Primary Section)
- Dedicated top section for the 3 to 4 flagship AI systems before the full repository explorer.
- Each flagship card displays:
  - AI domain badge (e.g., `Agentic Systems`, `Climate AI`, `Hybrid RAG`).
  - Concise summary of what the system does and the core engineering problem solved.
  - Model & infrastructure chips (`LangGraph`, `FastAPI`, `FAISS`, `PostgreSQL`, `Mistral`, `Hybrid RAG`).
  - Live Hugging Face status badge (when linked to a Space) and direct links (`Architecture & Details`, `GitHub`, `Live Demo`).

### 4.3 Interactive Project & Repository Explorer
- **Dynamic Filtering:**
  - By AI category: `All`, `Agentic Workflows`, `RAG & Search`, `Climate & Domain AI`, `MLOps & Backend`, `Full-Stack Foundations`.
  - By tech stack tag (auto-derived from GitHub topics + project metadata).
  - Instant keyword search across title, summary, and stack.
- **Dynamic Sorting:** `Featured` (curated order), `Recently Updated` (live GitHub timestamp), `Most Starred`.

### 4.4 Project Architecture Detail Page (`/projects/[slug]`)
- Clicking any flagship system or synced repo opens a dedicated route (SEO-indexable and shareable) containing:
  1. **System Overview:** Problem, solution, and live links (GitHub, Hugging Face Space, Docker Hub).
  2. **Architecture & Pipeline Breakdown:** Visual pipeline diagram (Mermaid or structured step-flow) showing ingestion, retrieval, agent state/tools, and serving layers.
  3. **Engineering Trade-offs & Evaluation:** Key technical decisions (e.g., why raw FAISS/PyMuPDF over LangChain, fallback logic, reliability/latency lessons).
  4. **Live GitHub README Preview:** Sanitized Markdown rendered from GitHub with syntax highlighting and fixed relative image URLs, plus repo stats (stars, primary language, last push).

### 4.5 Experience & Education Timeline
- Clean vertical timeline rendered from `content/experience.json` and `content/education.json`.
- Highlights **28Softwares (AI Associate)** at the top with concrete responsibilities and AI deliverables, followed by **Shanker Dev Campus (December 2026)** and earlier engineering milestones.

### 4.6 Résumé Module
- Serves `public/resume.pdf` with **both** `View in Browser` (new tab) and `Download PDF` actions, plus a short summary of focus areas.

### 4.7 Working Contact Form (`/api/contact`)
- Validated form (name, email, message, optional inquiry type such as `AI Engineering Role`, `Contract / Advisory`, `Collaboration`).
- Protected against spam via a hidden honeypot field and per-IP rate limiting.
- Sends formatted email directly to `workwithbikee@gmail.com` via Resend (with clear success/error feedback and direct email fallback).

### 4.8 Phase 2 Enhancement: Grounded AI Portfolio Assistant
- Replaces the legacy scripted keyword FAQ bot (`chatbot.js`) with an **optional Phase 2** real RAG assistant powered by a Next.js streaming Route Handler (`/api/ask`).
- Grounded strictly on `content/*.json`, résumé text, and cached flagship READMEs, with citations to project pages, per-IP rate limits, and automatic fallback to curated quick-answers if API quota is exhausted.
- *MVP Decision:* Ship Phase 1 without the old scripted FAQ bot so the portfolio never undermines its AI credibility; add `/api/ask` in Phase 2 once MVP is live.

---

## 5. Technical Stack (Option A)

| Layer | Technology | Purpose |
| --- | --- | --- |
| **Framework** | Next.js (App Router, TypeScript) | Server Components, dynamic `/projects/[slug]` routes, ISR caching, API routes |
| **Styling & Motion** | Tailwind CSS + Framer Motion | Dark-first robotic & AI command-center UI (`#060D0B` grid, emerald-to-violet signal gradients, animated waveforms, pipeline pulse diagrams, smooth filter transitions) |
| **Validation & Content** | Zod + JSON/MDX in `content/` | Typed, git-versioned experience, education, and AI architecture metadata |
| **Markdown Rendering** | `react-markdown` + `remark-gfm` + `rehype-sanitize` + Shiki/Prism | Safe, well-styled GitHub README & architecture deep-dive rendering |
| **External APIs** | GitHub GraphQL/REST API, Hugging Face Hub API | Live repos, stats, READMEs, and Space runtime status |
| **Email Delivery** | Resend (via `/api/contact` Route Handler) | Reliable contact form delivery without a separate backend server |
| **Hosting & DNS** | Vercel (`bikeeprajapati.com.np`) | Zero-cost serverless hosting, automatic previews, instant custom domain SSL |

---

## 6. Non-Functional Requirements

- **Resilience:** External API failures or rate limits must gracefully fall back to `content/github-fallback.json` with zero unhandled exceptions.
- **Performance:** Target Lighthouse score **90+** across Performance, Accessibility, Best Practices, and SEO. All GitHub and Hugging Face calls run server-side and are cached via ISR.
- **Security:** `GITHUB_TOKEN` and `RESEND_API_KEY` stored strictly in Vercel environment variables. All external Markdown sanitized via `rehype-sanitize`. Contact endpoint rate-limited and honeypot-protected.
- **SEO & Social Sharing:** Custom favicon, canonical URL (`https://bikeeprajapati.com.np`), dynamic `<title>` and `<meta description>` per `/projects/[slug]`, and Open Graph / Twitter Card preview images.
- **Accessibility:** Semantic landmarks, keyboard-navigable filters/mobile menu, `prefers-reduced-motion` support, and WCAG AA contrast in both dark and light themes.
- **Copy Discipline:** All public narrative prose is direct, authentic, and free of em-dashes, en-dashes, and slashes.

---

## 7. Phased Rollout & Acceptance Criteria

### Phase 1: MVP (Core AI-Focused Dynamic Portfolio)
- [ ] Next.js App Router project deployed on Vercel and connected to `bikeeprajapati.com.np`.
- [ ] Pushing a new public repo tagged `portfolio` or updating a pinned repo on `github.com/bikeeprajapati` reflects automatically after ISR revalidation.
- [ ] Flagship AI systems (`dristi-ai-adaptation-engine`, `dristi-ai-score-card-engine`, `Mail-agent`, `DocMind`) render with custom AI architecture summaries, stack tags, and live GitHub metadata.
- [ ] Hugging Face Space status for `Vickypy` displays live runtime state with graceful fallback.
- [ ] Visitors can filter projects by AI category, tech stack, and keyword, and sort by Featured, Recently Updated, or Most Starred.
- [ ] Clicking any project opens `/projects/[slug]` with architecture breakdown and sanitized live GitHub README (with working images).
- [ ] Experience (28Softwares AI Associate) and Education (Shanker Dev Campus, December 2026) render from `content/experience.json` and `content/education.json`.
- [ ] Fallback snapshot (`content/github-fallback.json`) prevents broken UI when GitHub API is unavailable or rate-limited.
- [ ] Contact form validates input, blocks honeypot spam, and delivers email via `/api/contact`.
- [ ] Mobile navigation, dark/light mode, résumé View + Download, favicon, and Open Graph tags all pass verification.

### Phase 2: Real AI Portfolio Assistant (Post-MVP)
- [ ] Streaming `/api/ask` RAG endpoint grounded exclusively on `content/` and flagship READMEs, with source links, rate limiting, and quota fallback.
