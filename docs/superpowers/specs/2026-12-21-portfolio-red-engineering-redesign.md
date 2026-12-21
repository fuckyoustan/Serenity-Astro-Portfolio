# Portfolio Red Engineering Redesign

**Date:** 2026-12-21
**Status:** Implemented
**Direction:** Editorial red engineering

## Goal

Rebuild the portfolio as a clear, memorable engineering portfolio for Stan's
Android module work. The site should feel authored rather than template-like:
strong editorial typography, red system accents, measured contrast, and motion
that explains hierarchy and scroll progress.

The existing Astro content collections remain the source of truth for projects
and writing. The React layer provides the interactive hero and the supplied
`ScrollGradientReveal` component. The rest of the site remains server-rendered
Astro with shared tokens and Framer Motion based behavior.

## Audience and job to be done

- **Primary audience:** engineering recruiters and companies evaluating Android
  performance and systems work.
- **Visitor task:** understand what Stan builds, see evidence of technical depth,
  inspect a module or article, and start a conversation without searching for
  the contact path.
- **Content tone:** precise, calm, technical, and direct. No invented metrics or
  decorative product claims.

## Information architecture

### Home (`/`)

1. Compact app bar with brand, route navigation, theme control, and mobile menu.
2. `ScrollGradientReveal` opening statement: a short prompt on the before color
   transitions into the red engineering message. The section receives an
   accessible label and a reduced-motion fallback.
3. Identity hero with name, role, one-sentence positioning, primary work CTA,
   secondary contact CTA, portrait, and factual stats.
4. Selected modules index: newest projects first, with purpose, category, and
   direct detail links.
5. Engineering notes preview: two latest posts with dates and reading links.
6. Closing contact band with one clear primary action and social links.

### Work (`/work` and `/work/[id]`)

- Index page uses readable rows with year, module title, technical tags, and
  an obvious target area for each link.
- Detail pages use a stable article layout: back link, title, summary, metadata,
  content, related module or external link, and next/previous navigation.

### Writing (`/writing` and `/writing/[id]`)

- Index page uses the same row grammar as work, with date and reading time or
  metadata where available.
- Detail pages prioritize readable prose, code blocks, headings, and a clear
  return path. Motion never delays article access.

### About, contact, and 404

- About presents the working principles, timeline, toolset, and selected facts
  in separate compositions so the page remains scannable.
- Contact makes email and social destinations explicit, with a single primary
  contact action.
- 404 gives a useful return-to-home action and preserves the app shell.

## Visual direction

- **Style:** editorial engineering notebook with Material 3 semantic surfaces.
- **Primary colors:** `#C8323C` on light surfaces and `#FF8A80` on dark surfaces;
  supporting roles continue to come from the generated M3 token file.
- **Surfaces:** warm paper light mode and charcoal red-black dark mode. Red is
  reserved for actions, active states, important rules, and the reveal gradient.
- **Typography:** Roboto Flex for display and Roboto for body copy, with a clear
  display/body/meta hierarchy. Body copy stays at or above 16px on mobile.
- **Shape:** mostly restrained corners, one recurring asymmetric plate shape for
  portrait and closing contact moments.
- **Icons:** Lucide icons and the existing GitHub mark; no emoji or improvised
  text symbols.
- **Layout:** max-width content container, 8px spacing rhythm, generous section
  gaps, no horizontal overflow, and mobile-first stacking.

## ScrollGradientReveal

Add the supplied component at `src/components/ui/scroll-gradient-reveal.tsx`.
It will be rendered as a React island from the home page with portfolio-specific
copy and semantic token colors passed as props. The reveal is an opening chapter,
not a navigation requirement:

- before surface: light paper / dark surface equivalent;
- gradient: red, salmon, and supporting warm tones;
- after surface: dark red-black;
- scroll length: approximately 2.5 screens;
- short before and after statements derived from the portfolio identity;
- WebGL fallback remains enabled;
- `prefers-reduced-motion` disables smoothing and uses the static/fade state;
- all text remains in the DOM with an accessible section label.

The hero content follows the reveal so visitors can continue immediately. The
component must not trap scroll, hide the header, or create a nested scroll area.

## Motion system

Framer Motion is the single animation system for authored UI behavior.

- Shared motion tokens define duration, easing, stagger, and reduced-motion
  behavior.
- Initial page content uses a small opacity plus vertical translation reveal.
- Section groups use viewport-triggered reveals once, with 30–50ms staggered
  children for rows and cards.
- Interactive links, buttons, rows, theme control, and menu controls use
  interruptible transform/opacity/color transitions with visible focus states.
- Hover is supplemental; every action works by click or keyboard.
- Motion uses transform and opacity for layout stability. No animated width,
  height, or layout-dependent position.
- Reduced-motion users receive no scroll-linked movement or decorative entrance
  motion; state changes remain immediate and understandable.
- The WebGL reveal is the only scroll-linked visual effect and has a plain fade
  fallback when WebGL is unavailable.

## Responsive and accessibility rules

- Mobile-first breakpoints around 375, 768, 1024, and 1440px.
- Navigation collapses into a keyboard-accessible mobile menu with a 44px
  minimum target size and clear open/close state.
- Preserve the skip link, sequential headings, descriptive image alt text, and
  visible focus rings.
- Maintain at least 4.5:1 contrast for normal text and 3:1 for large text and
  focus indicators; verify both themes after token changes.
- Use `min-height: 100dvh` for viewport sections and reserve image dimensions to
  prevent layout shift.
- Keep paragraphs within readable line lengths and let long URLs or identifiers
  wrap safely.

## Implementation boundaries

- Keep Astro content collections, route URLs, and portfolio facts intact unless
  a visual hierarchy change requires markup adjustments.
- Keep reusable React components in `src/components/ui` and shared utilities in
  `src/lib`.
- Use the existing shadcn-compatible `components.json`, Tailwind v4 setup, and
  TypeScript configuration.
- Avoid adding a component library or a new animation dependency; `motion` and
  the existing Framer Motion package cover the required behavior.
- Do not add stock photography. The existing portrait is the identity asset.

## Acceptance criteria

1. Every route uses the same redesigned app shell and red token system.
2. Home includes the supplied `ScrollGradientReveal` and remains usable without
   WebGL or reduced motion.
3. All authored UI animations use Framer Motion, with reduced-motion handling.
4. Interactive elements have hover, focus, and pressed feedback without relying
   on hover alone.
5. Mobile layouts fit the viewport without horizontal scrolling.
6. `astro check`, the static build, and whitespace checks pass.
7. Contrast verification passes for the light and dark semantic token pairs.
