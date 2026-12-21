# Framer Motion Animations Design

## Intent

Use Framer Motion consistently for the portfolio's site-authored motion: add scroll-triggered fades and staggered reveals, make interactive hover feedback feel smooth, and replace the current hand-written animation paths.

## Approaches

- **Framer Motion DOM API in Astro scripts (chosen):** use `animate` and `inView` against the existing server-rendered elements. This keeps the current Astro structure and avoids adding a React runtime to a static portfolio.
- **React islands and `motion` components:** install Astro's React integration and migrate animated markup into hydrated React components. This adds dependencies and client hydration without a clear benefit for the existing static pages.
- **Keep CSS transitions and add Framer Motion only for reveals:** smaller initial change, but leaves two animation systems and does not meet the request for consistent motion.

## Goals

- Use Framer Motion for site-authored animation behavior across the shared layout and all pages.
- Fade page content in as it enters view and stagger related lists, cards, and section content.
- Give interactive links, buttons, cards, and icon controls consistent, restrained hover feedback.
- Preserve server-rendered content when JavaScript is unavailable and respect `prefers-reduced-motion`.
- Replace the existing stat count-up, app-bar scroll state transition, back-to-top visibility transition, smooth-anchor behavior, and authored CSS hover transitions with Framer Motion behavior.

## Non-goals and anti-goals

- Do not migrate pages to React or introduce broad client-side hydration.
- Do not change page content, layout, navigation, or Material 3 visual styling.
- Do not add large movement, long delays, or motion that interferes with reading or navigation.
- Material Web's internal component animations remain owned by Material Web; Framer Motion will animate the surrounding custom site elements and custom-element hosts where appropriate.

## Constraints

- The project uses Astro 5 and server-rendered `.astro` pages; `framer-motion` 15.0.3 is installed and its DOM API exports `animate` and `inView`.
- Keep final content visible in the HTML so no-JavaScript visitors do not lose content.
- Short-circuit nonessential movement for reduced-motion preferences.
- Keep existing interaction semantics and keyboard focus feedback.

## Implementation calls left to the builder

- Centralize shared animation setup in a browser-loaded module from the layout, with page-level hooks only where needed for the stat counter or specific page groups.
- Use short opacity and small vertical-offset reveals; stagger sibling elements with bounded delays so long lists do not wait excessively.
- Use small scale or vertical changes and color/background interpolation for hover states, returning smoothly on pointer leave and avoiding hover-only effects on touch devices.
