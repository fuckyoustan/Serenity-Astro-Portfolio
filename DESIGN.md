# DESIGN.md - Stan Portfolio, "Material 3 Expressive atelier" direction (v4)

Owner: Stan (@fuckyoustan), Android module developer. Audience: companies and
recruiters evaluating a system-level Android engineer. Direction supplied by the
owner: a full redesign in the Material 3 Expressive theme, built under the
antislop filter.

Reading this as: an engineering portfolio for company audiences, in a Material 3
Expressive visual language, dial ENERGY 2 / RHYTHM 3 / MOTION 2.

Why this language fits: Stan tunes Android for a living, and Material 3 is
Android's own design system. The portfolio speaking the platform's language is
identity, not decoration. The execution stays editorial: tonal surfaces, hairline
dividers, expressive type, and one signature shape, never an M3 demo page.

## Dials (declared, held from first section to last)

- ENERGY 2: composed confidence. One strong expanded-width statement per
  screen; no shouting, no neon.
- RHYTHM 3: every section uses a visibly different composition (centered
  hero statement stack, index rows, tonal note cards, definition lists,
  timeline rows, one closing band). No two consecutive sections share a
  skeleton.
- MOTION 2: hover and focus transitions, app bar tonal elevation on scroll,
  one signature shape morph on hover, FAB appearing after scroll, one hero
  stat count-up (900ms, honoring prefers-reduced-motion). No scroll-reveal
  fades, no idle loops, nothing longer than 5 seconds.

## Palette (brand red #C8323C and salmon #FF8A80)

The owner selected #C8323C and #FF8A80. The light primary is exactly #C8323C;
the dark primary is exactly #FF8A80 so accents remain readable on charcoal.
Supporting M3 roles are generated from the #C8323C seed in m3-tokens.css.
All color is consumed through Material semantic roles; no raw hex values in pages.

- surface / onSurface / onSurfaceVariant: the neutral core (warm paper light,
  warm charcoal dark). Reading is the job of these three.
- primary / onPrimary: the one accent. Reserved for the primary action, body
  links, active navigation, and the wordmark's period.
- tertiaryContainer / onTertiaryContainer: the closing contact band, exactly
  once per page. It is the same seed's complement family, used for one
  controlled contrast moment instead of a second accent scattered around.
- outlineVariant: hairline dividers only. outline: never used as decoration.

Reasons (one line each, R-31):

- Red and salmon primaries: use the owner's exact colors, choosing the deeper
  red for light surfaces and the lighter salmon for dark surfaces for contrast.
- Tonal containers for hierarchy, no gradients, no glows, no shadows on
  stationary content: elevation is expressed as surface-container steps
  (M3 tonal elevation).
- Tertiary band once per page: one deliberate accent at the key moment; an
  accent everywhere stops being an accent (R-29 dose).

## Typography (the expressive move)

- Brand: Roboto Flex, variable opsz 8-144 / wdth 25-151 / wght 100-1000,
  loaded from Google Fonts with full axes.
- Display and headlines set expanded: font-stretch 120-140% with weight
  600-700. Flexible width is Material 3 Expressive's own typographic
  mechanism, and for an Android developer it is thematically his voice.
- Body: Roboto 400. UI labels: Roboto 500. Roboto Mono only inside article
  code blocks.
- No uppercase-wide-tracked labels, no monospace interface (R-06).

Scale:

- Display (home H1): brand 700, clamp(2.6rem, 6vw, 4.35rem), line-height 1.04,
  letter-spacing -0.01em, font-stretch 140%.
- Page H1: brand 650, clamp(2.1rem, 4.5vw, 3rem), stretch 130%.
- H2: brand 600, clamp(1.55rem, 3vw, 2rem), stretch 120%.
- H3: brand 600, 1.3rem, stretch 112%.
- Lead: Roboto 400, clamp(1.05rem, 1.6vw, 1.2rem)/1.65.
- Body: Roboto 400, 1rem/1.7.
- Label: Roboto 500, 0.8125rem, onSurfaceVariant, sentence case.

## Shape system (M3E, disciplined)

- Corner scale from M3 tokens: 4 / 8 / 12 / 16 / 28.
- Signature "plate" silhouette: border-radius 28px 28px 28px 0px, one square
  tucked corner. Applied to exactly two surfaces: the about-page portrait and
  the contact band. It is the identity motif, and it morphs to a full 28px
  squircle on hover, which is the one expressive shape interaction.
- Buttons: 20px radius (M3 Expressive button shape, deliberately not pill).
  Cards (writing notes): 16px. Images and code blocks: 12px.
- Everything else is a rectangle divided by hairlines. Not pill-everything
  (R-11).

## Layout

- Container 1120px, gutters clamp(20px, 4vw, 48px).
- Top app bar: wordmark "stan." (brand 800, stretch 150%, coral period), nav,
  theme icon button. Sticky; tonal elevation (surfaceContainer) and hairline
  appear on scroll, the M3 top-app-bar behavior.
- Compact screens: top bar keeps wordmark and toggle; navigation moves to the
  bottom md-navigation-bar, the M3 pattern for compact top-level destinations.
- Footer: one quiet hairline row with the copyright note. No nav links, no
  column grid.

## Components

- Index rows (modules, notes): number in expanded flex type, title, summary,
  plain-text tags with interpuncts, year, repository icon link. Hairline
  dividers, hover raises the row to surfaceContainerLow and underlines the
  title. Dense homogeneous content is a list, not a card per row.
- Note cards on home (2 latest): surfaceContainerLow, 16px radius, for
  discrete items.
- Timeline (about): hairline-separated rows, no rail, no dots.
- Meta lists: definition rows with hairlines.
- Arrows: only on the two list-footer "view all" links and the back buttons,
  where direction is the information (R-08 reason).
- Social icons: real brand marks drawn as inline SVG (GitHub, Telegram),
  never Material Symbols approximations.

## Motion (M3 schemes)

- Utility (hover, focus, row fills): easing-standard, 150ms.
- Emphasis moments (portrait morph, app bar elevation, FAB): easing-emphasized
  250-300ms.
- Everything is interruptible, state-driven, and fully disabled under
  prefers-reduced-motion.

## Copy rules (binding)

- Quiet formal English, first person where natural. Specific numbers only from
  the repository data (module count computed from the collection, dates from
  data files). No em dash anywhere in agent copy (R-02); ranges read
  "Mar 2024 to present". No buzzwords, no invented stats, no testimonials
  (R-16, R-17, R-18). CTAs name their action: "See the modules",
  "Write to Stan", "View on GitHub".

## Accessibility locks (R-25, R-32, R-39, R-40)

- All text uses M3 role pairs (generated scheme, AA-safe); the final pairs are
  re-audited by script before delivery.
- Keyboard: full tab order, 2px primary focus ring at 3px offset, skip link,
  visible focus on every control; reduced motion honored globally.
- Every control is a real link or button with a real destination; images carry
  alt text; icon-only controls carry aria-labels.
- Fonts: Google Fonts with font-display: swap, preconnects, no render-blocking
  third-party script; the hero avatar is a tiny eager img, and the about
  portrait reserves its aspect ratio.
