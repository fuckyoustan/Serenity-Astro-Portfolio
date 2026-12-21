# Elias Hero Integration Design

## Intent

Replace the home page's centered statement hero with the supplied Elias author hero, adapted to Stan's Android module portfolio. Keep the hero's identity, project, and social content factual and consistent with the existing site.

## Goals

- Add React rendering to Astro and mount the hero as a single client-hydrated React island.
- Set up Tailwind and the shadcn-compatible component structure, with TypeScript path aliases and concise setup notes where needed.
- Put the adapted reusable hero at `src/components/ui/` and use the requested `motion` and `lucide-react` dependencies.
- Match the existing Material 3 theme, typography, responsive layout, portrait, accessible motion behavior, and site links.
- Preserve the rest of the home page and its Astro-driven project and writing sections.

## Non-goals and anti-goals

- Do not migrate the site or other pages to React.
- Do not replace the existing Material 3 theme or add invented portfolio facts or social links.
- Avoid a competing Tailwind visual theme: the hero should use existing CSS custom properties for colors and type where practical.

## Constraints

- The site is Astro 5 with strict TypeScript, existing site-wide DOM animations, Material Web components, and CSS design tokens.
- React, Tailwind, and shadcn are not currently configured. Existing `@/*` aliases point to `src/*`.
- The home hero currently uses `ME`, `SOCIALS`, `pp2.png`, and `withBase`; URLs must continue to support Astro's configured base path.

## Approaches

- **React island (selected):** Configure Astro React plus Tailwind and the shadcn-compatible `src/components/ui` setup, then mount Elias only on the home page. This honors the supplied React component and keeps other pages Astro-native.
- **Native Astro port:** Recreate the design in Astro with existing CSS and DOM motion. This would fit the current stack but would not provide the requested React component or `motion/react` integration.
- **React migration:** Move more of the site into React. This adds broader scope without helping the single-hero goal.

## Design and implementation calls

- The hero component will own only the hero markup and entrance/interactivity behavior; project lists, posts, and lower contact section remain in Astro.
- Replace demo author/book/social copy with Stan's name, Android performance focus, existing projects and public links. Reuse the existing portrait asset and configured site URLs.
- Bridge Astro's active theme tokens into Tailwind so dark/light theme changes continue to apply. Retain accessible semantic headings/links and honor reduced-motion preferences.
- Use the current landing page container rhythm and responsive constraints; avoid bringing demo fonts or base64 assets into the app.

## Builder discretion

Choose the smallest compatible Astro React and Tailwind integration versions, organize component CSS/configuration within the existing `src` structure, and document any setup commands needed for future shadcn components.
