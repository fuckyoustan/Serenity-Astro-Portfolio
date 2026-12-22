# Personal Portfolio Homepage Design

## Intent

Replace the Resend product landing content with Stan's existing portfolio content. The Resend page is a visual reference only. Preserve the current hero composition, dark styling, 3D cube, mobile cube video, and animation behavior while replacing its identity, copy, and destinations with real portfolio information.

## Goals

- Keep the hero's visual composition and cube/Spline motion as they currently appear.
- Replace Resend branding, copy, and dead/product destinations with Stan's identity and actual portfolio routes.
- Present a short selection of real projects, recent writing, and direct contact/social links from the existing Astro content and configuration.
- Remove customer-logo, email-product feature/demo, fabricated testimonial, and SaaS conversion sections that do not belong to this personal portfolio.
- Retain the existing site's real footer and keep the other portfolio routes intact.

## Non-goals and anti-goals

- Do not redesign or replace the hero cube, its 3D scene, mobile video, geometry, or animation.
- Do not invent biography details, project facts, client logos, testimonials, metrics, or social accounts.
- Do not modify project/article detail pages or rewrite their source content.
- Do not leave Resend product navigation, copy, or external signup/docs links in the live homepage.

## Existing source of truth

- `src/config.ts`: Stan's name, handle, role, profile summary, email, GitHub, and Telegram.
- `src/content/projects/`: project names, descriptions, dates, tags, and repository URLs.
- `src/content/posts/`: published writing and descriptions.
- `DESIGN.md`: the portfolio's editorial Material 3 Expressive identity, selected red/salmon palette, type, spacing, and motion direction.
- `src/sections/navigation-and-hero/`: the current hero and cube implementation to preserve visually.
- `src/components/ProjectRow.astro`, `PostRow.astro`, and `SectionHead.astro`: existing personal portfolio presentation patterns.

## Page structure

1. **Hero and navigation:** Keep the current hero layout, background treatment, cube, and cube motion. Replace the Resend logo/announcement/headline/body/actions with Stan's name, Android Module Developer role, accurate short introduction, and real portfolio destinations. The navigation becomes Work, About, Writing, and Contact, mapped to the existing routes. Preserve keyboard and mobile-menu behavior while removing product-only dropdowns.
2. **Selected work:** Show the four most recently updated projects from the Astro project collection, using the site's existing project-row presentation and real repository/detail links.
3. **Latest writing:** Show up to two latest published posts using existing post presentation and routes.
4. **Contact:** Provide the configured `mailto:` address and enabled social links from `SOCIALS`.
5. **Footer:** Use the portfolio's existing site footer rather than the Resend footer.

Remove the customer logo strip, SaaS feature sections, email editor/product demos, customer testimonials, Vercel product quote, generic product CTA, and Resend footer. The hero's personal copy and navigation are data/content replacements; its visual composition and cube remain unchanged.

## Visual and interaction direction

Use the identity and dials already declared in `DESIGN.md`: ENERGY 2 / RHYTHM 3 / MOTION 2. The retained hero is a deliberate visual exception requested by the owner; portfolio sections below it follow the site's own Material 3 Expressive presentation. Preserve responsive layouts, real routes, keyboard operation, visible focus, reduced-motion behavior, and minimum touch targets.

## Approaches considered

1. Keep every Resend section and swap its text. Rejected because product feature layouts and demos remain misleading and irrelevant to a personal portfolio.
2. Keep the current hero/cube and replace the remaining page with Stan's project, writing, and contact content. Selected because it preserves the requested visual while making every remaining section useful and factual.
3. Restore the previous homepage and hero wholesale. Rejected because it would discard the currently requested cube hero.

## Acceptance criteria

- The hero cube and its desktop/mobile motion remain present and visually unchanged in composition.
- Homepage-visible identity, project, writing, email, and social information comes from the existing portfolio source of truth.
- Every homepage navigation item has a real portfolio destination; no Resend branding/product links, customer claims, or unrelated sections remain.
- At mobile and desktop sizes there is no horizontal overflow; menu, links, and existing interactions remain keyboard-operable.
- `npm run build` succeeds and `git diff --check` passes.

## Implementation notes

Prefer Astro-rendered content and existing portfolio components for projects, writing, and footer. Keep the current React hero as an island so the Spline runtime can initialize in the browser. Remove or stop importing only Resend sections made obsolete by this homepage; do not remove unrelated site routes or content.
