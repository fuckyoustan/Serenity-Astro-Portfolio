# Project List and Hero Unification

## Intent

Make the homepage project list feel like a continuation of the existing dark hero, rather than a section from a different visual system. This is a homepage-only visual refinement; project information and destinations remain real and unchanged.

## Approved Direction

The user selected **A: one continuous dark surface** from the visual mockups. The section and project rows stay on the black hero-adjacent surface. Do not add a graphite section band or boxed project cards.

## Goals

- Carry the hero's black, white, and muted-gray palette into the project heading and rows.
- Reuse the hero's serif display voice for the project section heading while keeping project titles and descriptions readable in the existing sans-serif voice.
- Make rows feel intentional with restrained spacing, fine separators, and clear hierarchy; keep source links visible and usable.
- Preserve current project selection/order, wording, tags, year data, repository and detail destinations, and the existing hero/cube.
- Keep the treatment responsive and confined to the homepage so shared project rows and other routes are unchanged.

## Non-goals and Anti-goals

- Do not change project content, create assets, add icons, invent metrics, or add badges.
- Do not modify writing/contact sections, shared site theme tokens, or other routes.
- Do not add a separate raised panel, card grid, colored stripe, glow, or decorative gradients.
- Do not alter hero composition, animation, cube geometry, Spline scene, or mobile cube video.

## Approaches Considered

- **A. One continuous dark surface (selected):** the project area remains black with quiet row separators and hero-aligned typography. It creates the closest visual continuation and avoids introducing another surface treatment.
- **B. Graphite section band:** a subtly lighter background would mark the project section more clearly when scrolling, but introduces a surface boundary absent from the selected mockup.

## Design Reasons

- **Color:** black, white, and existing muted hero grays continue the established hero palette.
- **Typography:** reuse the hero's Domaine serif for the section title to connect the two areas; retain the existing sans-serif for dense project details.
- **Layout:** keep the content-driven list rather than converting projects into equal cards; separators and whitespace support scanning without boxing the work.
- **Scope:** use homepage-specific styling or an explicit homepage-only variant instead of changing the shared `ProjectRow` appearance on project and other routes.
- **Motion:** no new motion; preserve existing interaction and reduced-motion behavior.

## Remaining Implementation Calls

- Choose the smallest maintainable homepage-scoped CSS/component change that preserves semantic structure, accessible names, focus visibility, and current link targets.
- Check contrast for any adjusted text, separator, hover, or focus colors; verify mobile and desktop before delivery.
