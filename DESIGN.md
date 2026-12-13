---
name: Stan — Studio Lime
description: A clean product-studio portfolio — near-black or paper ground, one lime accent that marks real shipped work, numbered module index, statement typography, flat hairline surfaces.
colors:
  lime: "#DBFF00"
  lime-ink: "#0A0A08"
  lime-text: "#547000"
  ground: "#0A0A08"
  ground-raised: "#12120E"
  ink: "#F2F2EA"
  ink-dim: "#A6A69C"
  ink-faint: "#8C8C82"
  hairline: "#26261F"
  hairline-strong: "#3A3A32"
  paper: "#FAFAF2"
  paper-raised: "#F1F1E4"
  paper-ink: "#14140F"
  paper-dim: "#51514B"
  paper-faint: "#6E6E66"
  paper-hairline: "#E2E2D6"
  paper-hairline-strong: "#C9C9BA"
  focus: "#DBFF00"
typography:
  display:
    fontFamily: "Bricolage Grotesque, Manrope, system-ui, sans-serif"
    fontSize: "clamp(2.6rem, 7vw, 4.6rem)"
    fontWeight: 700
    lineHeight: 1.02
    letterSpacing: "-0.02em"
  headline:
    fontFamily: "Bricolage Grotesque, Manrope, system-ui, sans-serif"
    fontSize: "clamp(1.6rem, 3.4vw, 2.4rem)"
    fontWeight: 700
    lineHeight: 1.1
    letterSpacing: "-0.01em"
  wordmark:
    fontFamily: "Bricolage Grotesque, Manrope, system-ui, sans-serif"
    fontSize: "1.25rem"
    fontWeight: 700
    letterSpacing: "-0.01em"
  body:
    fontFamily: "Manrope, Segoe UI, system-ui, sans-serif"
    fontSize: "17px"
    fontWeight: 400
    lineHeight: 1.65
  label:
    fontFamily: "Manrope, Segoe UI, system-ui, sans-serif"
    fontSize: "0.85rem"
    fontWeight: 700
    letterSpacing: "0.1em"
    textTransform: "uppercase"
  num:
    fontFamily: "Bricolage Grotesque, Manrope, sans-serif"
    fontSize: "0.9rem"
    fontWeight: 700
    fontVariantNumeric: "tabular-nums"
  tag:
    fontFamily: "Manrope, Segoe UI, system-ui, sans-serif"
    fontSize: "0.78rem"
    fontWeight: 700
    letterSpacing: "0.1em"
    textTransform: "uppercase"
  meta:
    fontFamily: "Manrope, Segoe UI, system-ui, sans-serif"
    fontSize: "0.95rem"
    fontWeight: 400
  name:
    fontFamily: "Bricolage Grotesque, Manrope, sans-serif"
    fontSize: "1.15rem"
    fontWeight: 700
  summary:
    fontFamily: "Manrope, Segoe UI, system-ui, sans-serif"
    fontSize: "1.2rem"
    fontWeight: 400
    lineHeight: 1.55
  prose-h2:
    fontFamily: "Bricolage Grotesque, Manrope, system-ui, sans-serif"
    fontSize: "1.5rem"
    fontWeight: 700
  prose-h3:
    fontFamily: "Bricolage Grotesque, Manrope, system-ui, sans-serif"
    fontSize: "1.2rem"
    fontWeight: 700
  prose-body:
    fontFamily: "Manrope, Segoe UI, system-ui, sans-serif"
    fontSize: "1.05rem"
    fontWeight: 400
    lineHeight: 1.75
  code:
    fontFamily: "ui-monospace, SFMono-Regular, monospace"
    fontSize: "0.92em"
  case-title:
    fontFamily: "Bricolage Grotesque, Manrope, system-ui, sans-serif"
    fontSize: "clamp(2rem, 5vw, 3.4rem)"
    fontWeight: 700
  page-title:
    fontFamily: "Bricolage Grotesque, Manrope, system-ui, sans-serif"
    fontSize: "clamp(1.9rem, 4vw, 3rem)"
    fontWeight: 700
  doc-title:
    fontFamily: "Bricolage Grotesque, Manrope, system-ui, sans-serif"
    fontSize: "clamp(1.9rem, 4.6vw, 3.2rem)"
    fontWeight: 700
  error-title:
    fontFamily: "Bricolage Grotesque, Manrope, system-ui, sans-serif"
    fontSize: "clamp(2rem, 6vw, 3.4rem)"
    fontWeight: 700
  stat:
    fontFamily: "Bricolage Grotesque, Manrope, sans-serif"
    fontSize: "clamp(1.5rem, 3vw, 2.1rem)"
    fontWeight: 700
  glyph:
    fontFamily: "Manrope, system-ui, sans-serif"
    fontSize: "1rem"
    fontWeight: 400
rounded:
  cta: "99px"
  card: "14px"
  input: "10px"
  chip: "8px"
  focus-ring: "4px"
spacing:
  content-width: "1080px"
  reading-width: "72ch"
  gutter: "5vw"
  section-pad: "7.5rem 5vw"
  card-pad: "1.6rem"
  row-pad: "1.05rem 0.4rem"
  grid-gap: "1.1rem"
  hero-top: "9vh"
components:
  cta-pill:
    backgroundColor: "{colors.lime}"
    textColor: "{colors.lime-ink}"
    typography: "{typography.label}"
    rounded: "{rounded.cta}"
    padding: "0.9em 1.6em"
  ghost-link:
    textColor: "{colors.ink}"
    hoverUnderline: "2px solid {colors.lime}"
  index-row:
    gridColumns: "3.2rem 1fr auto"
    padding: "{spacing.row-pad}"
    numberColor: "{colors.lime}"
  card:
    border: "1px solid {colors.hairline}"
    rounded: "{rounded.card}"
    padding: "{spacing.card-pad}"
    hoverBorder: "{colors.hairline-strong}"
  theme-toggle:
    backgroundColor: "{colors.ground-raised}"
    textColor: "{colors.ink}"
    rounded: "{rounded.cta}"
---

# Design System: Stan — Studio Lime

## Overview

**Creative North Star: "The Clean Studio, Measured"**

The reference is atlasuiuxdesign.com — a digital product studio whose site reads as one calm, confident page: a statement hero ("From idea to launch"), a numbered index of what the studio does, case-study cards, a plain-spoken founder section, and a direct call to action. Stan's portfolio borrows that *grammar* — statement typography, a numbered module index, hairline surfaces, one accent that always means something — and fills it with Stan's verifiable content: seven shipped Magisk/KernelSU modules, real user counts, open repos.

The accent is measured, not invented: the reference site's own brand mark is a neon lime rounded square (#DBFF00 measured ±) with a black pinwheel emblem, and its founder states his philosophy as "Clean UI · Smooth UX · Real Results." Lime on near-black (or lime on paper) is the one deliberate accent of this system. **The One Lime Rule:** lime marks *real and shipped* — module index numbers, links into real repos, the primary action, focus rings, and the period in the "Stan." wordmark. It is never decorative fill, never a gradient, never a glow.

The world has two screens that share every rule: **near-black studio dark** (default — the brand mark is lime-on-black, and the previous world was dark) and **warm paper light** (off-white with the same lime and near-black inks). The toggle stays in the navbar and persists in `localStorage`.

Motion is deliberately quiet (MOTION 1): 150–200ms eases on hover and a fading back-to-top button; nothing cascades, nothing floats, `prefers-reduced-motion` zeroes every transition. Depth is flat: hairlines and tonal steps, no drop shadows anywhere. The numbered index (01…07) is the identity motif — the editorial spine that runs from the home module list through the projects page to the docs.

**Design Read:** a personal engineering portfolio for an Android module developer, in a clean product-studio language; dial ENERGY 2 / RHYTHM 2 / MOTION 1.

**Key Characteristics:**

- Statement typography: Bricolage Grotesque display at clamp(2.6rem, 7vw, 4.6rem), tight leading, sentence-case headlines that read like a studio, not a dashboard.
- One lime accent with one meaning (real and shipped); zero decorative color.
- Numbered index rows (01…07) as the recurring motif; case-study cards for selected work.
- Flat hairline surfaces: 1px borders and tonal steps, never shadows, never glows.
- Two screens, one grammar: dark studio and paper light, both AA+ everywhere.
- Both faces (Bricolage Grotesque, Manrope) load as variable fonts from the fontsource CDN (jsDelivr); the repo carries zero binary font assets.

## Colors

A studio palette measured against the reference's own brand mark: near-black ground, warm paper alternate, one neon lime that always means "real shipped work."

### Primary
- **Signal Lime** (#DBFF00, `--lime`): the one accent, as a fill. CTA pill fill, selection background, the toggle dot, and as text/border accent in the dark theme (17.3:1 on near-black).
- **Lime Ink** (#0A0A08, `--lime-ink`): near-black text on lime fills (17.3:1 on lime).
- **Read Lime** (#547000, `--lime-text`, light theme only): the lime family darkened to olive for text and borders on paper (5.4:1 on paper); dark theme sets `--lime-text` to Signal Lime. Every lime-colored *text* or *border* uses `--lime-text`, never raw lime, so the accent stays legible on both screens.

### Neutral (dark, default)
- **Studio Black** (#0A0A08, `--bg`): the ground.
- **Studio Raised** (#12120E, `--bg-raised`): hover tints, code fills, the toggle pill fill.
- **Warm Ink** (#F2F2EA, `--ink`): primary text (17.6:1).
- **Dim Ink** (#A6A69C, `--ink-dim`): secondary text (8.1:1) — meta rows, descriptions, footer.
- **Quiet Ink** (#8C8C82, `--ink-faint`): tertiary text (5.8:1) and dates.
- **Hairline** (#26261F, `--rule`): card and row borders (decorative; functional borders use `--rule-strong`).
- **Hairline Strong** (#3A3A32, `--rule-strong`): borders that must be seen: inputs, hover-state cards.

### Neutral (light)
- **Paper** (#FAFAF2, `--bg`): warm off-white ground.
- **Paper Raised** (#F1F1E4, `--bg-raised`): hover tints and code fills.
- **Paper Ink** (#14140F, `--ink`), **Paper Dim** (#51514B, `--ink-dim`, 7.6:1), **Paper Faint** (#6E6E66, `--ink-faint`, 4.9:1), **Paper Hairline** (#E2E2D6, `--rule`), **Paper Hairline Strong** (#C9C9BA, `--rule-strong`). Focus shifts to near-black outlines on paper (lime rings fail contrast on paper).

### Named Rules
**The One Lime Rule.** Lime is the only accent, and it always marks something real and verifiable: a module number in the shipped index, a link into a real repo, the single primary action, the brand period. Lime never fills a decorative surface, never grades, never glows.

**The Flat Screen Rule.** No drop shadows, no blurs, no glows; surfaces separate by 1px hairlines and tonal steps (ground → raised). An audit test: remove all text from a screenshot — only rectangles, rules, and one lime action should remain.

## Typography

**Display/Headline:** Bricolage Grotesque (fontsource CDN variable, wght 200–800, used at 700) — a geometric grotesk with engineered terminals: it reads like instrumentation, matching an Android systems developer with studio-grade presentation. h1 at clamp(2.6rem, 7vw, 4.6rem), lh 1.02, ls −0.02em; section h2 at clamp(1.6rem, 3.4vw, 2.4rem).
**Body:** Manrope (fontsource CDN variable, wght 200–800, used at 400/500/700) — 17px at 1.65; a modern grotesk with human warmth, chosen over the AI-default Inter/Roboto pairing. Article bodies 1.05rem/1.75 capped at 70ch.
**Label:** Manrope 700 at 0.85rem, uppercase, ls 0.1em — used sparingly: nav links, CTA text, and the theme-toggle surface only: no kicker text sits above any heading.
**Number:** Bricolage Grotesque 700 at 0.9rem with `font-variant-numeric: tabular-nums` — the index digits 01–07, dates, and counts.
**Code:** ui-monospace stack, 0.92em, on raised ground with an 8px chip radius. Article code blocks highlight with shiki's `github-dark-default` theme (its dimmest text, comments, passes 4.5:1 on its ground), which stays dark in both themes.

### Hierarchy
1. **Display** (Bricolage Grotesque 700): the home hero statement "From idea to installed."
2. **Headline** (Bricolage Grotesque 700): section headings and page titles ("All modules", "Notes from the workshop").
3. **Title** (Bricolage Grotesque 700, 1.15rem): card titles and article h3.
4. **Body** (Manrope 400): prose.
5. **Label** (Manrope 700 caps 0.85rem): nav links and CTAs.
6. **Number** (Bricolage Grotesque 700 tabular): index digits and dates.

### Named Rules
**The Tabular Figure Rule.** Every digit sets `font-variant-numeric: tabular-nums` — index columns and date rows stay aligned like an instrument readout.

## Layout

A single centered studio column, `max-width: 1080px` with 5vw gutters; sections pad 7.5rem vertically (rhythm with a few deliberate breaks: the hero's tall top margin, the CTA band's asymmetric lime rule). Home order: **hero** (statement + sub + two CTAs) → **facts strip** (three real numbers on a hairline row) → **selected work** (three case cards) → **module index** (numbered 01–07 rows) → **about + timeline** → **contact band** → footer. Reading measures: 70ch prose, 62ch descriptions, 30ch card titles wrap naturally.

**Breakpoints:** 900px (grids collapse to two columns, hero scale relaxes) and 640px (single column, facts stack, index rows keep number+name+arrow). Touch targets ≥44px on mobile. No horizontal overflow anywhere; no fixed widths on body.

## Elevation & Depth

Flat by declaration. Ground → raised is the only depth. The one functional outline is the theme toggle dot's inset ring. Hovers tint or strengthen a border; nothing translates more than a color ease.

## Shapes

Action pills are full stadiums (CTA, theme toggle, back-to-top, back button): **if it is a stadium, it does something**. Content is rectangular: cards at 14px, code chips at 8px, inputs at 10px, focus outline rounds at 4px. No clipped corners, no skew, no decorative shapes — the only glyph ornament is the wordmark's lime period and functional arrows: `→` for internal flow, `↗` for external links (never both, never decorative).

## Components

**CTA pill** — "See the modules": Signal Lime fill, Lime Ink label (Manrope 700 caps), radius 99px, padding 0.9em 1.6em; hover: brightness(1.04) plus label underline; focus: 2px outline at 3px offset. One per viewport.

**Ghost link** — the secondary action ("Read the docs"): Warm Ink text, 2px lime underline on hover, `→` arrow that nudges 3px right on hover.

**Index row** — the signature motif: grid `3.2rem 1fr auto`, number ("01") in Signal Lime tabular, name in Bricolage Grotesque 700, one-line description in Dim Ink, optional status date; whole row is a link; hover raises background and underlines the name. Used for the module index (home and /projects) and the docs list.

**Case card** — selected work: 1px hairline border, 14px radius, Bricolage Grotesque title, Manrope description, subsystem label in caps lime; hover strengthens border and underlines title. No image treatment beyond the real cover photo at its natural aspect.

**Facts strip** — three real numbers (from the owner-confirmed config: 2 years, 7 modules, 2683 users) on a hairline-separated row: number in Bricolage Grotesque 700, label in Dim Ink caps.

**Navbar** — "Stan." wordmark (lime period) left; nav links (Home / Modules / Docs) center-right; theme toggle pill far right; 1px hairline bottom. Active link: lime underline 2px. Mobile: links wrap, targets 44px.

**Footer** — brand + one-line bio, nav links, socials with `↗`, source link to the repository, plain copyright. No four-column template; a single flexible row that wraps.

**Back button** — "← back" stadium outline (hairline-strong border, transparent fill); hover: lime text and border.

**Back-to-top** — fixed bottom-right stadium, appears after 480px scroll, smooth-scrolls unless reduced motion.

**404** — plain statement: "Page not found." + one line + three real links (home, modules, docs). No theatrics.

**Focus & selection** — dark: 2px `--lime` outline at 3px offset; light: 2px near-black outline. Selection: lime background with lime-ink text. Skip link stadium.

**Motion grammar** — 150–200ms eases for color/border/underline; back-to-top opacity fade; the hero enters with one 240ms rise on load only (respecting reduced motion). Nothing else moves.

## Do's and Don'ts

### Do:
- **Do** write headlines as plain sentences in sentence case — "From idea to installed." — the studio voice.
- **Do** number every module list 01…07 in lime tabular digits; the index is the identity motif.
- **Do** keep one primary action per viewport; make every link point at real content.
- **Do** set both screens (studio dark, paper light) from the same roles and verify AA contrast in each.
- **Do** carry both faces from the fontsource CDN as two variable files with preloads.

### Don't:
- **Don't** add a second accent, gradients, glows, or shadows — hairlines and tonal steps only.
- **Don't** fabricate testimonials, stats, or badges; only the three owner-supplied numbers appear.
- **Don't** reuse the retired kernel-log world (bracketed timestamps, `tag:` prefixes, `[ OK ]` markers, boot cascade) or its rose Material 3 predecessor; both are inert history.
- **Don't** set prose in Bricolage Grotesque, and don't set labels in lowercase tracking; prose is Manrope, labels are Manrope 700 caps.
- **Don't** stack animations or choreograph scroll; motion is hover-ease only.
