# Project List and Hero Unification Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Restyle the homepage project list as a continuous dark visual extension of the existing hero.

**Architecture:** Keep the current project selection, content, destinations, and shared `ProjectRow` behavior intact. Apply a homepage-only presentation variant using existing hero color and typography tokens, with no separate section band or card surfaces.

**Tech Stack:** Astro 5, React 19, existing project rows and CSS, Node.js homepage test suite, browser verification.

**Spec:** `docs/superpowers/specs/2026-12-22-project-list-hero-unification-design.md`

## Global Constraints

- Use the selected A direction: one continuous black surface, not a graphite band.
- Keep project information, selection/order, tags, year data, and destinations unchanged.
- Do not change other homepage sections, shared site tokens, or non-homepage routes.
- Do not alter hero composition, cube geometry, Spline scene, animation, or mobile video.
- Use no new visual assets, decorative icons, badges, cards, glow, or gradients.
- Preserve semantic structure, contrast, keyboard focus, mobile reflow, and reduced-motion behavior.

## Review Focus

- Long project titles and descriptions must wrap without clipping or horizontal overflow; verify at 375px and 768px.
- Source links must remain visible, named, and keyboard-focusable with a discernible focus indicator; inspect desktop and mobile.
- Empty project collections must retain the current empty state and not leave a decorative empty list region.
- The project area must remain a single black surface in all color-scheme modes; no forced theme-specific band may appear.
- The row hierarchy must remain distinguishable against black; compute any new text and focus colors rather than relying on visual estimation.

---

### Task 1: Apply the Homepage-Scoped Project List Treatment

**Files:**
- Modify: `src/pages/index.astro`
- Modify: `src/components/ProjectRow.astro` only if a homepage-only variant is required to preserve the shared component's current route styling
- Test: `tests/homepage-render.test.mjs`

**Interfaces:**
- Consumes: Existing `projects` selection, `ProjectRow` props, project link destinations, and homepage content wrapper.
- Produces: A homepage-only project list appearance that continues the hero's black/white/muted-gray palette and serif section-heading voice without changing rendered project content or shared route appearance.

- [x] **Step 1: Add focused homepage-project assertions.** Assert the first selected project title and real GitHub destination plus the semantic section heading in built output; preserve the empty-state fallback in source. Add visual regression assertions tied to `section[aria-labelledby="selected-work"]`, not a project-specific CSS class, including clipping the full-bleed surface at the homepage main boundary.
- [x] **Step 2: Run `npm run test:homepage` against the current built homepage.** Confirm content assertions pass and the new black-surface visual assertion fails because the homepage-specific treatment is not implemented yet. If the built output is stale, run `npm run build` first and record the baseline.
- [x] **Step 3: Add homepage-scoped styles in `src/pages/index.astro`.** Keep the work section on the black surface, use the hero display serif for its heading, retain the existing sans-serif for row details, and tune separators/spacing/source-link states to be quiet but legible. Clip the 100vw pseudo-element at this homepage’s main content boundary to avoid scrollbar-width overflow. Do not change `ProjectRow` globally; use a scoped variant only if necessary.
- [x] **Step 4: Run `npm run build` and `npm run test:homepage`.** Confirm Astro reports no errors and all homepage tests pass.
- [x] **Step 5: Verify the browser at 375px, 768px, and 1440px.** Confirm the project list reads as a continuation of the hero, titles wrap, no horizontal overflow occurs, source links and focus states remain usable, and other homepage sections are unchanged.
- [x] **Step 6: Run `git diff --check` and inspect the final diff.** Confirm only the homepage project-list treatment and its focused regression assertion changed.
