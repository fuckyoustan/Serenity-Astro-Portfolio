# DESIGN.md - Stan Portfolio, "Editorial Atelier" direction

Owner: Stan (@fuckyoustan), Android Module Developer. Audience: companies and
recruiters evaluating a system-level Android engineer. The site must read as a
formal, quietly luxurious printed document, not as a startup landing page.

Reading this as: an executive engineering portfolio for company audiences, in a
luxury-editorial visual language, dial ENERGY 2 / RHYTHM 3 / MOTION 1.

## Dials (declared, hold from first section to last)

- ENERGY 2: composed confidence. One strong serif voice per screen; no shouting.
- RHYTHM 3: each section uses a visibly different composition (statement hero,
  editorial index rows, asymmetric split, definition lists, timeline, dark
  closing band). No two consecutive sections share the same skeleton.
- MOTION 1: hover and focus transitions only. No scroll animation, no loops,
  no parallax. Everything static respects prefers-reduced-motion trivially.

## Palette (verified by scripts/contrast_audit.py)

Core: ink navy + pearl white (two cores) + electric coral (the one accent).

| Token | Value | Role | Verified contrast |
|---|---|---|---|
| --ink | #141B2D | text on pearl, dark surfaces | 15.20:1 on pearl |
| --pearl | #F4F1EA | page ground, text on ink | 15.20:1 on ink |
| --coral | #FF5A4E | decorative marks on light; accent text on ink; hover fill | 5.57:1 as text on ink; 5.57:1 with ink text on coral fill |
| --coral-text | #C43A2F | coral-family accent text on pearl | 4.66:1 on pearl (AA) |
| --ink-muted | #4A5468 | secondary text on pearl | 6.75:1 |
| --pearl-muted | rgba(244,241,234,.78) | secondary text on ink | 9.64:1 |
| --hairline | rgba(20,27,45,.16) | rules, borders on light | decorative |
| --hairline-ink | rgba(244,241,234,.16) | rules on ink | decorative |
| --pearl-deep | #EAE5DB | quiet fills on pearl (code, table heads) | surface only |
| --ink-raised | #1D2740 | raised surfaces on ink | surface only |

Reasons (one line each, R-31):
- Pearl ground, not white: warm paper tone is the luxury cue; white reads clinical.
- Ink navy text and dark band: the deepest neutral in the brief carries all body
  copy, giving the formality of printed ink.
- Coral reserved for one moment per screen (the tick rule, one number, one
  underline, one hover state). Coral everywhere stops being an accent.
- No gradients, no glows, no shadows. Elevation is done with hairlines and the
  ink band, which is why the page needs none (R-01, R-12, R-13).

## Typography

- Display: Fraunces (variable, served from the Fontsource CDN), weights around
  500-600, optical sizing on. Reason: a high-contrast old-style serif with soft
  bracket serifs; reads like engraved print, the luxury register the brief asks
  for, and it is not an AI-default face (R-06).
- Body and UI: Instrument Sans (400/500/600 + 400 italic, Fontsource CDN).
  Reason: an editorial grotesque built for professional publications, crisp at
  14-17px, neutral without being Inter (R-06).
- No monospace anywhere in the interface. Formal portfolio, not a terminal (R-06).

Scale:
- Display XL (hero, project titles): Fraunces clamp(2.6rem, 5.2vw, 4.25rem),
  line-height 1.06, letter-spacing -0.01em, weight 560.
- H2 (section titles): Fraunces clamp(1.75rem, 3vw, 2.4rem), weight 500.
- H3: Fraunces 1.3125rem.
- Body: Instrument Sans 1.0625rem/1.65, color ink.
- Micro label: Instrument Sans 0.72rem, uppercase, tracking 0.14em,
  color ink-muted; the section label format is "01 / Selected work".
- Big numerals: Fraunces, oversized, used once per page at most.

## Layout system

- Container: max-width 1180px, side padding 24px (mobile) / 48px.
- 12-column grid at desktop; sections choose their own spans (asymmetry on
  purpose: 5/7 splits, 4/8 splits), single column under 720px.
- Vertical rhythm: sections separated by 88-128px and a hairline rule with the
  section label sitting on it.
- Header: static masthead. Wordmark "Stan." in Fraunces; nav in Instrument Sans
  500. Hairline under the full header. Mobile: menu button opening a panel
  (closable with Escape, focus returned to the button).
- Footer: the one ink band per page (identity moment), wordmark, nav, socials
  as text links, copyright. The dark closing CTA sits above it on some pages.

## Component specs

- Link: ink text, coral-text on hover with a 1px underline sweep. Never coral
  at rest on pearl (fails 4.5:1).
- Button, primary: ink fill, pearl text, no radius. Hover: coral fill, ink text
  (5.57:1). Active: coral-deep fill. Focus: 2px coral outline offset 3px.
- Button, secondary: hairline border, ink text. Hover: ink fill, pearl text.
- Project index row: number (Instrument Sans, ink-muted), title (Fraunces),
  summary line, tags as plain text separated by interpuncts, year right-aligned.
  Hover: title underline in coral; no card, no shadow (editorial index, R-14).
- Meta table on project pages: definition rows with hairline separators.
- Images: hairline border, zero radius, aspect-ratio reserved, loading=lazy
  except never in hero (no hero photo exists; text hero).
- Code blocks (posts): pearl-deep ground for inline, ink ground for blocks, no
  rounded window dressing.

## Copy rules (antislop-copywriting, binding)

- Formal English, first person where natural. Precise, specific, quiet.
- No em dash, anywhere (R-02). Commas, colons, parentheses only.
- No buzzwords (R-16), no invented numbers (R-17), no testimonials (R-18).
- Only real facts from the repository data: 7 open-source modules, active since
  2024, the two real roles, the real university, the four real languages.
- CTAs state their action: "View the seven modules", "Write to Stan",
  "Read the walkthrough".

## Accessibility locks (R-25, R-32, R-39, R-40)

- All text pairs use the verified table above; never coral-on-pearl as text.
- Keyboard: full tab order, visible 2px coral focus ring, Escape closes the
  mobile menu, skip-to-content link first.
- Every control is a real link or button with cursor: pointer and real
  destination; images carry alt text from the repository's real captions.
- No render-blocking third-party scripts; fonts served as CSS links from the
  Fontsource CDN with font-display: swap.
