# Personal Portfolio Homepage Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Replace the Resend landing page content with Stan's real portfolio while keeping the existing hero and cube motion.

**Architecture:** Keep the current navigation-and-hero React island and Spline scene, changing only identity, copy, and real portfolio navigation. Render selected projects, writing, contact links, and the existing footer in Astro using the current content collections and components.

**Tech Stack:** Astro 5, React 19, TypeScript, Astro content collections, Node.js built-in test runner.

**Spec:** `docs/superpowers/specs/2026-12-22-personal-portfolio-home-design.md`

## Global Constraints

- Preserve the current hero composition, dark styling, 3D cube, mobile cube video, geometry, and animation behavior.
- Use only identity and content from `src/config.ts`, `src/content/projects/`, and `src/content/posts/`.
- Remove Resend product navigation, copy, and external signup/docs links from the live homepage.
- Retain real portfolio routes and the existing footer; do not change project/article detail pages.
- Keep responsive layout, keyboard operation, visible focus, reduced-motion behavior, and touch targets of at least 44px.
- Use portfolio direction from `DESIGN.md`: ENERGY 2 / RHYTHM 3 / MOTION 2.

## Review Focus

- A dated project with a missing `endDate` must still sort using `startDate`; test fallback and ensure collection entries are not mutated.
- The mobile menu must expose only real routes and close on Escape; test open, route destinations, and close behavior in a browser.
- Removing section CSS must not remove styles needed by the preserved hero or introduce horizontal overflow; verify 375px and desktop widths.
- Posts may be empty or fewer than two; verify the page renders without errors and never creates placeholder content.
- The Spline scene must remain desktop-only as before while the mobile video remains visible; verify both viewport modes and reduced motion.

---

### Task 1: Select homepage content from collections

**Files:**
- Create: `src/lib/homepage-content.mjs`
- Create: `tests/homepage-content.test.mjs`
- Modify: `package.json`

**Interfaces:**
- Produces `selectHomepageProjects(projects, limit = 4)` and `selectHomepagePosts(posts, limit = 2)`, returning new arrays ordered newest-first and limited without mutating inputs.
- Project ordering uses `endDate` when available, otherwise `startDate`; writing ordering uses `publishDate`.

- [x] **Step 1: Write failing tests** for end-date ordering, start-date fallback, limits, empty arrays, and input immutability; for posts assert publish-date ordering and limit.
- [x] **Step 2: Run `node --test tests/homepage-content.test.mjs` and confirm failure** because the module exports do not yet exist.
- [x] **Step 3: Implement the two selectors** in `src/lib/homepage-content.mjs` using copied arrays and date comparisons.
- [x] **Step 4: Add the package script `test:homepage`** running `node --test tests/homepage-content.test.mjs`.
- [x] **Step 5: Run `npm run test:homepage` and confirm all selector tests pass.**

### Task 2: Personalize the retained hero

**Files:**
- Modify: `src/sections/navigation-and-hero/App.jsx`
- Modify: `src/sections/navigation-and-hero/style.css`

**Interfaces:**
- Keep the default `NavigationAndHero` component and existing `Cube` Spline initialization/disposal lifecycle.
- `NavigationAndHero({ workHref, aboutHref, writingHref, contactHref, email, name, handle, introduction })` receives route-safe links and configured profile data from Astro.
- Navigation destinations are `/work`, `/about`, `/writing`, and `/contact`; Astro supplies them through `withBase`.

- [x] **Step 1: Run a real-browser baseline at 375px** and confirm the current menu exposes product-only labels and lacks the required personal destinations.
- [x] **Step 2: Replace product-only hero copy, logo, account links, and dropdowns** with the actual name, role, accurate introduction, contact/work CTAs, and route navigation. Preserve cube markup, Spline URL, video, background assets, and hero sizing/positioning. Keep a keyboard-operable mobile navigation with Escape close and 44px controls.
- [x] **Step 3: Update only hero/nav selectors needed for the simplified navigation** and retain visible focus and reduced-motion support.
- [x] **Step 4: Inspect the diff** to confirm cube source and geometry declarations are unchanged.
- [x] **Step 5: In the browser, verify desktop and mobile nav destinations, menu open/close with Escape, and that the desktop Spline cube/mobile cube video still render.**

### Task 3: Replace the product landing sections with portfolio content

**Files:**
- Modify: `src/pages/index.astro`
- Modify: `src/components/ResendHome.tsx`
- Modify: `src/components/ResendHome.css`
- Create: `tests/homepage-render.test.mjs`
- Modify: `package.json`
- Remove from homepage imports only: all copied Resend sections except `navigation-and-hero`.

**Interfaces:**
- Astro page uses the selectors from Task 1 and passes real profile copy/contact information into the hero island.
- Existing `ProjectRow.astro`, `PostRow.astro`, `SectionHead.astro`, `Footer.astro`, `withBase`, and `formatDatetime` remain the rendering/link utilities.
- `index.astro` imports the real `Footer.astro` as `SiteFooter` because the Resend hero still requires `showSiteChrome={false}`; place it after the page content.

- [x] **Step 1: Write `tests/homepage-render.test.mjs`** to read `dist/index.html` and assert a personal title, real project/post/contact/social text, and absence of Resend product content.
- [x] **Step 2: Run the test against the current built page and confirm it fails** for missing personal portfolio content.
- [x] **Step 3: Render the selected work, up to two latest posts, and configured email/social links in Astro**; use `withBase` for internal routes and keep all links real.
- [x] **Step 4: Replace the Resend title/description with `SITE` metadata, retain `showSiteChrome={false}` for the current hero composition, and render the imported `SiteFooter` after the page content.**
- [x] **Step 5: Remove obsolete section imports and wrappers** from `ResendHome.tsx`; keep only the hero island and its stylesheet. Do not delete copied source directories or unrelated page content.
- [x] **Step 6: Add the render test to `test:homepage`, run `npm run build`, then run `npm run test:homepage`; confirm the tests pass and Astro reports no errors.**
- [x] **Step 7: Inspect generated homepage and run browser checks at 375px and 1440px** for section content, no horizontal overflow, working links, focus visibility, and reduced-motion behavior.

### Task 4: Final regression and delivery gate

**Files:**
- No additional production files unless a verified regression requires a minimal fix.

- [x] **Step 1: Run `npm run build` followed by `npm run test:homepage`** and confirm all assertions pass.
- [x] **Step 2: Record the successful Astro check/build from Step 1**, including non-failing pre-existing hints and Spline chunk warnings accurately.
- [x] **Step 3: Run `git diff --check`** and confirm no whitespace errors.
- [x] **Step 4: Search homepage-rendered source for Resend branding, unrelated product copy, and dead destinations; confirm none remain.**
- [x] **Step 5: Recheck 375px/mobile and 1440px/desktop** for overflow, hero cube/video presence, nav links and Escape behavior, and reduced-motion response.
- [x] **Step 6: Report the implemented scope and concrete verification evidence; do not commit or push unless separately requested.**
