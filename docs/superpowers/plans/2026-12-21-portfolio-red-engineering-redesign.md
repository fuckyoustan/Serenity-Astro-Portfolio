# Portfolio Red Engineering Redesign Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Rebuild every portfolio route around the Editorial red engineering direction, including the supplied scroll gradient opening, a consistent red token system, responsive layouts, and Framer Motion interactions.

**Architecture:** Keep Astro pages and content collections as the server-rendered content layer. Add the supplied React `ScrollGradientReveal` under `src/components/ui`, use React islands only where interaction requires it, and use the existing Framer Motion DOM adapter for shared Astro shell animations. Consolidate visual rules in the existing global and component stylesheets instead of adding a second design system.

**Tech Stack:** Astro 5, React 19, TypeScript, Tailwind CSS v4, shadcn-compatible `src/components/ui`, Material 3 semantic tokens, `framer-motion`, `motion`, and `lucide-react`.

**Spec:** `docs/superpowers/specs/2026-12-21-portfolio-red-engineering-redesign.md`

## Global Constraints

- Use `src/components/ui` for reusable React components and keep TypeScript enabled.
- Preserve Astro content collections, route URLs, and factual portfolio data.
- Use `#C8323C` as light primary and `#FF8A80` as dark primary through semantic tokens.
- Use Framer Motion for authored entrance, scroll reveal, stagger, hover, press, and smooth anchor scroll behavior.
- The supplied WebGL reveal may retain its rendering loop; its fallback and reduced-motion behavior must remain available.
- Use transform and opacity for motion; do not animate width, height, or layout-dependent positions.
- Respect `prefers-reduced-motion`; interactive state changes must remain understandable.
- Keep body text at least 16px on mobile, maintain visible focus rings, and keep interactive targets at least 44px.
- Do not add stock photography or a second UI component library.

## Review Focus

- **WebGL unavailable or context lost:** the opening must become a plain color fade and remain readable.
  - Verify with `npm run build` and inspect the component's no-WebGL branch and accessible text in code review.
- **Reduced motion enabled:** reveal smoothing and authored movement must be disabled while content remains visible.
  - Verify the `prefers-reduced-motion` branches in `ScrollGradientReveal` and `src/lib/motion.ts`.
- **Keyboard-only navigation:** app bar, mobile menu, theme control, rows, CTAs, and back-to-top must expose names, focus, and usable state changes.
  - Verify semantic elements, `aria-*` state, focus styles, and target dimensions in the changed components.
- **Narrow viewport and long content:** no route may create horizontal overflow or truncate meaningful titles, URLs, or identifiers.
  - Verify responsive CSS and the static build after route updates.
- **Light/dark token contrast:** both requested primaries must remain readable in their semantic contexts.
  - Run the existing token contrast check after regeneration and record both theme results.

---

### Task 1: Add the scroll reveal component and shared motion primitives

**Files:**
- Create: `src/components/ui/scroll-gradient-reveal.tsx`
- Create: `src/components/ui/scroll-gradient-reveal-demo.tsx` only if a local demo is needed for type checking; do not mount it in production
- Modify: `src/lib/motion.ts`
- Modify: `src/styles/tailwind.css`
- Modify: `src/styles/globals.css`

**Interfaces:**
- Produces `ScrollGradientRevealProps` and default/named `ScrollGradientReveal` exports from `src/components/ui/scroll-gradient-reveal.tsx`.
- Keeps `initMotion(root?: ParentNode): void` as the shared Astro motion entry point.
- Adds shared Framer Motion timing values and semantic motion state without changing route APIs.

- [ ] **Step 1: Copy the supplied `ScrollGradientReveal` implementation into `src/components/ui/scroll-gradient-reveal.tsx`**
  Preserve its TypeScript props, WebGL fallback, cleanup, accessible label, reduced-motion media query, and responsive text sizing. Replace only project-specific defaults with the red engineering palette and existing font tokens where necessary.

- [ ] **Step 2: Extend the shared motion adapter in `src/lib/motion.ts`**
  Keep `animate` and `inView` from `framer-motion/dom` as the only authored animation API. Define named reveal, stagger, hover, and scroll transitions; ensure every bound interaction has a zero-duration reduced-motion path and does not leave inline hidden styles behind.

- [ ] **Step 3: Align Tailwind aliases and global motion tokens**
  Keep Tailwind aliases mapped to Material semantic variables. Add only the motion and surface aliases needed by the redesigned components, plus mobile-safe viewport and overflow rules in `globals.css`.

- [ ] **Step 4: Run the static type/build check**
  Run: `npm run build`
  Expected: Astro check reports 0 errors, 0 warnings, and 0 hints; all static pages build.

### Task 2: Rebuild the app shell and navigation states

**Files:**
- Modify: `src/layouts/Layout.astro`
- Modify: `src/components/Header.astro`
- Modify: `src/components/MobileNav.astro`
- Modify: `src/components/Footer.astro`
- Modify: `src/components/BackToTop.astro`
- Modify: `src/styles/components.css`

**Interfaces:**
- Consumes the existing `menu`, `SITE`, `withBase`, and `initMotion` interfaces.
- Produces one consistent app shell with desktop and mobile navigation, theme control, skip link, footer, and back-to-top behavior.

- [ ] **Step 1: Restructure the app bar markup for the editorial shell**
  Keep route-aware `aria-current`, theme toggle state, and the existing base-path helpers. Give icon-only controls explicit accessible names and reserve 44px minimum hit areas.

- [ ] **Step 2: Make mobile navigation keyboard complete**
  Preserve the existing menu behavior while adding explicit expanded state, close behavior, focus-visible styles, and safe-area-aware spacing. Do not depend on hover.

- [ ] **Step 3: Restyle footer, skip link, and back-to-top as quiet shell elements**
  Use semantic surface tokens, compact metadata, and Framer Motion state transitions through existing `data-motion-*` hooks.

- [ ] **Step 4: Remove competing legacy hover transitions**
  Keep CSS as the no-JavaScript baseline only where needed; ensure the motion-ready path is controlled by `src/lib/motion.ts` and that no interactive element snaps between authored states.

- [ ] **Step 5: Verify shell markup and build**
  Run: `npm run build`
  Expected: all routes build and no Astro diagnostics are introduced.

### Task 3: Redesign the home page around the reveal and engineering index

**Files:**
- Create: `src/components/ui/home-reveal.tsx` if a typed wrapper is needed to keep page props small
- Modify: `src/pages/index.astro`
- Modify: `src/components/ui/elias-hero.tsx`
- Modify: `src/components/SectionHead.astro`
- Modify: `src/components/ProjectRow.astro`
- Modify: `src/components/PostRow.astro`
- Modify: `src/styles/components.css`

**Interfaces:**
- Consumes `getCollection('projects')`, `getCollection('posts')`, `ME`, `SOCIALS`, `withBase`, and `formatDatetime`.
- Produces a home page with a labeled reveal island, identity hero, selected module index, writing preview, and one closing CTA.

- [ ] **Step 1: Mount `ScrollGradientReveal` before the identity hero**
  Pass the existing red semantic values, a 2.5-screen scroll length, concise before/after copy, and the portfolio font family. Keep the island isolated and ensure the page remains usable if the client bundle is unavailable.

- [ ] **Step 2: Refine `EliasHero` for the editorial hierarchy**
  Preserve factual props and portrait loading dimensions. Use one primary CTA, a subordinate contact CTA, responsive two-column composition, clear social labels, and Framer Motion entrance/stagger transitions with reduced-motion support.

- [ ] **Step 3: Recompose module and writing sections**
  Keep index rows instead of generic card grids. Add section numbering or labels only where it improves scanning, keep titles wrap-safe, and apply `data-motion-stagger` / `data-motion-item` to the actual repeated elements.

- [ ] **Step 4: Rework the contact band as the single closing action**
  Keep the asymmetric signature plate, improve contrast and mobile stacking, and ensure the CTA has visible hover, focus, and press feedback.

- [ ] **Step 5: Verify the home route**
  Run: `npm run build`
  Expected: home, work, writing, about, contact, detail, and 404 pages all build with no diagnostics.

### Task 4: Apply the redesign to work, writing, detail, about, contact, and 404 routes

**Files:**
- Modify: `src/pages/work/index.astro`
- Modify: `src/pages/work/[id].astro`
- Modify: `src/pages/writing/index.astro`
- Modify: `src/pages/writing/[id].astro`
- Modify: `src/pages/about.astro`
- Modify: `src/pages/contact.astro`
- Modify: `src/pages/404.astro`
- Modify: `src/styles/components.css`

**Interfaces:**
- Consumes existing content schemas, route params, `Layout`, `ProjectRow`, `PostRow`, and base-path utilities.
- Produces consistent page heads, readable detail articles, responsive metadata, and clear navigation between related pages.

- [ ] **Step 1: Update work and writing index compositions**
  Keep collection ordering and route URLs. Use the editorial page head, compact index rows, labels, and stagger hooks without introducing a filter that the content model does not support.

- [ ] **Step 2: Update work and writing detail templates**
  Preserve rendered MDX/content, add stable back links and metadata hierarchy, keep code/prose readable, and animate only the page head and noncritical supporting elements.

- [ ] **Step 3: Recompose about and contact information**
  Keep the factual timeline/toolset and social destinations. Use split sections and definition rows with clear heading hierarchy, responsive stacking, and one obvious contact action.

- [ ] **Step 4: Finish the 404 state**
  Provide a concise explanation, a home action, and the same shell/focus behavior as the rest of the site.

- [ ] **Step 5: Verify all route output**
  Run: `npm run build`
  Expected: Astro check is clean and all generated pages are present.

### Task 5: Validate tokens, motion, responsive behavior, and finish the branch

**Files:**
- Modify: `DESIGN.md` if implementation details or final token usage need documenting
- Modify: `README.md` if setup instructions change
- Modify: `src/styles/m3-tokens.css` only through `npm run theme` when token inputs change

**Interfaces:**
- Consumes the completed site implementation.
- Produces a verified, documented branch ready for commit and push after user direction.

- [ ] **Step 1: Run the requested palette contrast check**
  Confirm exact light primary `#c8323c`, dark primary `#ff8a80`, button text contrast, normal text pairs, and focus indicator contrast in both themes.

- [ ] **Step 2: Run whitespace and build verification**
  Run: `git diff --check` and `npm run build`
  Expected: no whitespace errors; Astro check and static build pass.

- [ ] **Step 3: Review the changed UI against the acceptance criteria**
  Check the reveal fallback, reduced-motion branches, keyboard labels/focus, target sizes, mobile overflow rules, and route consistency in the changed source.

- [ ] **Step 4: Report the result with changed files and verification evidence**
  Include the build result, contrast result, any limitation such as lack of browser screenshot verification, and the final working-tree state.
