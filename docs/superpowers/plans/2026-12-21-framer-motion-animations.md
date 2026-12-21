# Framer Motion Animations Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Apply Framer Motion DOM animations consistently across the Astro portfolio for scroll reveals, staggered content, and interactive hover feedback.

**Architecture:** Add one browser-side `src/lib/motion.ts` module using `animate` and `inView` from `framer-motion/dom`, loaded by the shared layout. The module enhances existing server-rendered elements through data attributes and shared selectors; Astro pages remain server rendered without React hydration.

**Tech Stack:** Astro 5, TypeScript, Framer Motion 15.0.3 DOM API, existing CSS custom properties.

**Spec:** `docs/superpowers/specs/2026-12-21-framer-motion-animations-design.md`

## Global Constraints

- Use the existing Astro pages and server-rendered HTML; do not add React integration or broad client-side hydration.
- Keep content visible when JavaScript is unavailable.
- Respect `prefers-reduced-motion` by skipping nonessential motion and using immediate scroll behavior.
- Keep existing page content, layout, navigation, Material 3 styling, semantic markup, and keyboard focus behavior.
- Material Web internal component animations remain owned by Material Web.
- Do not add or run tests or build checks for this change; the user has not requested verification.

## Review Focus

- Reduced-motion users: reveal, hover, counter, and scroll interactions settle immediately.
- JavaScript-disabled visitors: page content and navigation remain visible and usable.
- Keyboard users: focus feedback remains visible and custom hover motion also responds to focus.
- Touch-only devices: hover motion does not leave controls in an altered state.
- Long lists and repeated scroll entry: staggering stays bounded and reveals do not replay distractingly.

---

### Task 1: Shared Framer Motion DOM Behaviors

**Files:**
- Create: `src/lib/motion.ts`
- Modify: `src/layouts/Layout.astro`
- Modify: `src/components/Header.astro`
- Modify: `src/components/BackToTop.astro`

**Interfaces:**
- Produces: `initMotion(root?: ParentNode): void` in `src/lib/motion.ts`, imported by the shared layout's Astro client script.
- Uses Framer Motion's `animate` and `inView` from `framer-motion/dom`.

- [x] Add `initMotion(root?: ParentNode): void` and implement shared reveal, one-time stagger, hover/focus, and smooth anchor-scroll behavior using Framer Motion DOM APIs.
- [x] Have the layout import and call `initMotion()` in a client script so all routes use the same behavior.
- [x] Move the app-bar scrolled background/border interpolation into Framer Motion in `src/lib/motion.ts` and remove the old scroll-state listener from `Header.astro`.
- [x] Move the back-to-top visibility and scroll-to-top animation into Framer Motion in `src/lib/motion.ts`; remove the old listener and smooth-scroll implementation from `BackToTop.astro`.
- [x] Keep reduced-motion handling in the shared module and make in-page anchor scrolling immediate for reduced-motion preferences.

### Task 2: Page Reveals, Staggers, and Counter

**Files:**
- Modify: `src/pages/index.astro`
- Modify: `src/pages/about.astro`
- Modify: `src/pages/contact.astro`
- Modify: `src/pages/404.astro`
- Modify: `src/pages/work/index.astro`
- Modify: `src/pages/work/[id].astro`
- Modify: `src/pages/writing/index.astro`
- Modify: `src/pages/writing/[id].astro`
- Modify: `src/components/SectionHead.astro`
- Modify: `src/components/ProjectRow.astro`
- Modify: `src/components/PostRow.astro`

**Interfaces:**
- Consumes: `initMotion()` from Task 1 and its reveal/stagger/hover data attributes.
- Produces: semantic page markup annotated for shared scroll reveals and staggered groups; the home stat count-up uses Framer Motion `animate`.

- [x] Annotate page headings, home hero pieces, sections, detail figures/articles/pagers, and the 404 composition for short opacity and small vertical-offset reveals.
- [x] Annotate project rows, post rows, latest-writing cards, timeline and metadata rows, toolset entries, social rows, and pager links as stagger groups/items with bounded delays.
- [x] Annotate custom interactive links and cards for shared Framer Motion hover/focus feedback while preserving their existing focus styles and touch behavior.
- [x] Replace the home page's `requestAnimationFrame` stat count-up with Framer Motion's `animate`; keep server-rendered final values and reduced-motion behavior.
- [x] Ensure all annotations are progressive enhancements and no page content starts hidden in CSS.

### Task 3: Remove Duplicate CSS Motion

**Files:**
- Modify: `src/styles/globals.css`
- Modify: `src/styles/components.css`

**Interfaces:**
- Consumes: the shared Framer Motion behaviors and page annotations from Tasks 1–2.
- Produces: static visual and focus styles without competing site-authored transitions.

- [x] Remove authored `transition` declarations and transition-dependent state rules for links, navigation, skip link, app bar, back-to-top control, project/post rows, cards, portrait plate, and pager.
- [x] Keep the existing hover/focus colors, backgrounds, borders, and shape values as state targets for the shared motion helper; keep outlines and other static visual styling.
- [x] Remove `scroll-behavior: smooth` and any broad reduced-motion transition overrides that would compete with Framer Motion; preserve reduced-motion support in the shared module.
- [x] Leave Material Web component styling and its internal motion untouched.
