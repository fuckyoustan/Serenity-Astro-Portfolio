# Elias Hero Integration Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Integrate the adapted Elias author hero into the Astro home page as a React island, using Stan's portfolio data and existing theme.

**Architecture:** Add Astro's React integration and a shadcn-compatible Tailwind setup while preserving the existing Astro site. Place the hero in `src/components/ui`, hydrate it on the home page, and bridge Tailwind styles to Material 3 CSS variables.

**Tech Stack:** Astro 5, React, TypeScript, Tailwind CSS, `motion`, `lucide-react`, existing Material 3 token CSS.

**Spec:** `docs/superpowers/specs/2026-12-21-elias-hero-integration-design.md`

## Global Constraints

- Mount React only for the home page hero; keep all other pages Astro-native.
- Use the existing Material 3 theme and do not introduce a competing visual theme.
- Use Stan's configured identity, portrait, projects, and public social links; do not invent facts or URLs.
- Preserve Astro base-path-aware URLs and honor reduced-motion preferences.

## Review Focus

- Dark and light theme changes must reach hero surfaces and text through existing CSS variables.
- Reduced-motion preference must suppress or simplify React hero entrance motion.
- Portrait and links must work when Astro is deployed under a non-root base path.
- Small screens must retain readable content and reachable controls.
- Astro server rendering must not require browser globals; the page must compile with strict TypeScript.

---

### Task 1: Add React, Tailwind, and shadcn-compatible project setup

**Files:**
- Modify: `package.json`
- Modify: `astro.config.mjs`
- Modify: `tsconfig.json`
- Modify: `src/layouts/Layout.astro`
- Modify: `astro.config.mjs` Vite configuration to register `@tailwindcss/vite`
- Create: `src/styles/tailwind.css` with Tailwind import and shadcn-compatible theme variables
- Create or modify: `components.json`
- Modify: `docs/` setup documentation

**Interfaces:**
- Produces: React JSX support with `@/*` resolving to `src/*`; Tailwind utilities loaded without breaking existing global styles; shadcn CLI configured with `src/components/ui` as the component path.

- [ ] **Step 1: Add compatible dependencies** — install `@astrojs/react`, `react`, `react-dom`, Tailwind integration dependencies, `motion`, and `lucide-react` using versions compatible with the existing Astro 5 and TypeScript setup.
- [ ] **Step 2: Configure integrations and aliases** — register React in Astro and `@tailwindcss/vite` in Vite, import the Tailwind stylesheet from `Layout.astro`, preserve strict TypeScript and `@/*`, and configure `components.json` with `src/components/ui` and `src/styles/tailwind.css`.
- [ ] **Step 3: Document setup** — add the commands and project-specific paths needed to add future shadcn components.
- [ ] **Step 4: Check configuration** — run `npm run build`; expected: Astro check and production build pass with no React island required yet.

### Task 2: Implement the portfolio Elias hero component

**Files:**
- Create: `src/components/ui/elias-hero.tsx`
- Create or modify: `src/components/ui/elias-hero.css` (only if component-scoped CSS is needed)

**Interfaces:**
- Produces: `EliasHero` props for identity, portrait source, project facts, links, and base-path-resolved destinations; renderable as an Astro React island.

- [ ] **Step 1: Port the supplied hero structure** — retain its intended author-hero composition, remove demo book/letter content, and use semantic landmarks and accessible link names.
- [ ] **Step 2: Bind portfolio data** — populate the component from typed props using `ME`, `SOCIALS`, existing projects, and the existing portrait asset; use only real sourced project facts.
- [ ] **Step 3: Apply site tokens and motion** — use existing CSS variables for colors and typography, make the layout responsive, and respect reduced-motion preferences in `motion/react` animations.
- [ ] **Step 4: Check the component** — run `npm run build`; expected: strict Astro/TypeScript checks and production build pass.

### Task 3: Mount the hero in the home page

**Files:**
- Modify: `src/pages/index.astro`

**Interfaces:**
- Consumes: `EliasHero` props from Task 2 and `withBase` for all local site destinations.
- Produces: home page hero hydrated with `client:load`; existing module list, writing list, and contact band remain server-rendered in Astro.

- [ ] **Step 1: Replace the current hero markup** — render `EliasHero` as a React island and pass its typed portfolio data and base-aware links.
- [ ] **Step 2: Remove superseded hero-only behavior** — remove the existing hero stats counter script and selectors only if the new hero no longer uses them; preserve unrelated page motion and all lower sections.
- [ ] **Step 3: Check integration** — run `npm run build`; expected: Astro check and static production build pass, and the hero island is emitted without changing the Astro-rendered project and writing sections.
