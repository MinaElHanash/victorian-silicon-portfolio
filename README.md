# Victorian Silicon Portfolio & Digital Twin (Publishable Clone)

**Live:** https://minaelhanash.vercel.app/ - the deployed site this codebase runs.

> **Important Notice:** This repository is a **sanitized, publishable clone** of my actual private personal portfolio (`MinaElHanash/portfolio`). All private photographs, personal PDFs, contact details, and private knowledge base notes have been stripped and replaced with fictional placeholder data (**Alex Mercer**) and themed Victorian Silicon SVG artwork so the codebase, design system, and local RAG architecture can be shared publicly without exposing personal media or documents.
>
> **Deployment note:** the live site is built from the private `MinaElHanash/portfolio` repository. This repository is the public mirror of the same code, so a change pushed here does not deploy; it has to be made in the private repository to reach the live site.

---

## Overview

A Neo-Victorian editorial personal website ("Victorian Silicon") paired with a lightweight local-RAG AI Digital Twin. Designed to feel like an interactive heirloom folio rather than a flat resume dump.

### Key Highlights
- **Victorian Silicon Aesthetic**: Alternating obsidian/maroon velvet (`#0c0708`, `#150a0e`) and aged-parchment (`#f3ead8`) spreads, gilded antique gold accents (`#c9a55c`), self-hosted `@fontsource` serif/monospace typography (`Cormorant Garamond`, `EB Garamond`, `Cinzel`, `JetBrains Mono`), subtle film grain, damask lattice, filigree frames, and animated PCB trace overlays.
- **Scroll-Choreographed Home (`/`)**: Layered geometric mountain quote banner, centered-to-left scroll portrait choreography powered by `motion`, milestone cards, chapter portals, and a Selected Work strip.
- **Selected Work Strip (`/`)**: Three cards at the foot of the home page, each with a real screenshot of a shipped project, a one-line description, a stack note, and a link. It exists because the folio described what I am working toward without ever showing a finished thing a visitor could click. Data lives in `frontend/src/data/projects.ts`, screenshots in `frontend/public/media/projects/` as 16:10 JPEGs; add a project by adding an entry to the `PROJECTS` array and dropping its image in that folder.
- **Focused Multi-Track Career Workbench (`/career`)**: Defaults to a primary engineering track (Digital Design & Verification) with a bottom switcher for additional tracks (Embedded & Hardware, Applied AI & Software, Signals & Cloud) so visitors never face an unfocused resume dump.
- **Story-Driven Activities (`/extracurriculars`)**: Expandable photo mosaic with keyboard-accessible lightbox, interactive 6-photo featured trip scrapbook, 4-chapter campus narrative, and organization wax seals.
- **Personal Folio (`/personal`)**: 13-frame horizontal filmstrip banner, craft & hobby cards, and a flip-through personal notebook.
- **Local-RAG Digital Twin (`/twin` & `/api/twin`)**: Serverless Next.js App Router chat endpoint backed by OpenRouter free-model fallbacks, curated top-4 chunk retrieval (no external vector database needed), compact human-flexibility grounding criteria, and natural in-character busy replies when rate-limited.

---

## Tech Stack

- **Framework**: Next.js 16 (App Router), React 19, TypeScript 5
- **Styling & Motion**: Tailwind CSS v4, `motion`, self-hosted `@fontsource/*`
- **AI / RAG**: OpenRouter API (`/api/twin`) + zero-dependency TypeScript retriever (`frontend/src/lib/twin-rag.ts`)
- **Testing**: Vitest + React Testing Library + Playwright E2E + ESLint

---

## Quick Start

1. **Install dependencies:**
   ```bash
   cd frontend
   npm install
   ```

2. **Configure environment (optional, needed for live Digital Twin replies):**
   Copy `.env.example` to `.env` (in the repo root or `frontend/.env.local`) and add your free OpenRouter API key:
   ```env
   OPENROUTER_API_KEY=your_openrouter_api_key_here
   ```

3. **Run locally:**
   ```bash
   npm run dev
   ```
   Open `http://localhost:3000`.

---

## Customizing Into Your Own Portfolio

All persona content is cleanly decoupled from the UI and theme:
- `frontend/src/data/profile.ts` - Name, quote, bio, links, milestones, and chapter portals.
- `frontend/src/data/projects.ts` - Selected Work cards on the home page: numeral, title, one-line description, stack note, link, and screenshot path.
- `frontend/src/data/career.ts` - Primary career track and switchable secondary tracks.
- `frontend/src/data/extracurriculars.ts` - Featured trip, chapters, organization seals, and gallery frames.
- `frontend/src/data/personal.ts` - Filmstrip frames, hobbies, and notebook entries.
- `frontend/src/data/twin-knowledge.ts` - Core profile and modular RAG knowledge chunks for `/twin`.
- `frontend/public/media/` & `frontend/public/CV.pdf` - Replace the placeholder SVGs and sample PDF with your own media.

---

## Verification Commands

From `frontend/`:
```bash
npm test          # Vitest unit & data-integrity suite
npm run lint      # ESLint
npm run build     # Next.js production build
npm run test:e2e  # Playwright desktop & mobile integration suite
```

## Deploying on Vercel

1. Import this repository in Vercel.
2. Set **Root Directory** to `frontend`.
3. Add `OPENROUTER_API_KEY` under **Project Settings -> Environment Variables**.
4. Deploy. Both the frontend and `/api/twin` run completely serverless on Vercel.

---

## License

MIT License. See [LICENSE](LICENSE).
