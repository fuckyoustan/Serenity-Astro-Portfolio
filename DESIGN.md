---
name: Stan · Material Calm
description: An elegant, light-first Material 3 Expressive portfolio. One teal system color, tonal surface steps, an arch-shaped photo hero, a wavy scroll progress indicator, Fraunces display type over Roboto Flex body type, springy hover micro-motion.
dial: ENERGY 2 / RHYTHM 3 / MOTION 2
colors:
  seed: "#006A65"
  primary: "#006a65"
  primary-dark: "#4fdad2"
  primary-container-light: "#70f7ee"
  tertiary-container-light: "#d0e4ff"
  secondary-container-light: "#cce8e5"
  surface-light: "#fafdfb"
  surface-dark: "#101414"
typography:
  display: "Fraunces Variable, wght 560, optical sizing on"
  body: "Roboto Flex Variable, 400 to 570"
  code: "ui-monospace stack"
  generated-by: "material-color-utilities from seed #006A65, light and dark schemes"
shape:
  chip: "999px"
  card: "24px, morphs to 28px on hover"
  panel: "32px"
  arch: "999px 999px 24px 24px"
  media-inset: "20px"
motion:
  standard: "cubic-bezier(0.2, 0, 0, 1)"
  spring: "cubic-bezier(0.34, 1.56, 0.64, 1)"
  durations: "160ms utility, 240ms color, 380ms spatial"
---

# Design System: Stan · Material Calm

## Overview

**Creative North Star: "Material Calm."**

Stan is an Android module developer. The site is his portfolio, and this world speaks the platform's own design language with restraint: a genuine Material 3 color scheme (tonal roles, container surfaces, both light and dark), Material 3 Expressive flourishes only where they earn their place (large radii, an arch-shaped hero photo, a wavy scroll progress indicator, spring hover physics), and an elegant editorial voice on top: Fraunces for display type, one teal accent, generous whitespace, sentence-case headlines.

The brief from the owner, verbatim: elegant, clean, professional, with M3E touches. The rejected worlds are retired by name: the stock template layout, the kernel-log terminal world, and the studio-lime hairline world. This one starts from zero.

**Design Read:** a personal engineering portfolio for an Android module developer, in an elegant Material 3 Expressive studio language; dial ENERGY 2 / RHYTHM 3 / MOTION 2.

**Key characteristics:**

- Light-first tonal Material scheme from seed #006A65, generated with material-color-utilities; a full dark scheme ships behind the same toggle.
- Fraunces (variable, optical sizing) carries display and titles: the elegance. Roboto Flex (the canonical Material voice) carries body and UI: the Android tie.
- Surface containers, not borders: sections separate by tonal steps (surface, container-low, container, container-high) with hairlines (outline-variant) only where a boundary must be seen.
- The arch: the hero photo and the identity motif (fully rounded top corners).
- The wave: a wavy scroll progress indicator under the app bar, the M3E signature.
- Spring physics on hover (cards lift, morph radius 24 to 28, gain elevation), a single spring entrance reveal per section, everything off under prefers-reduced-motion.

## Colors

Generated, not invented: every role comes from material-color-utilities run on the teal seed #006A65. Teal reads calm and professional, and it is deliberately not the previous world's neon lime.

### Light (default)

- **Primary** #006a65 (on: #ffffff; container #70f7ee / on #00201e): the one saturated accent. Actions, links, the wave, the wordmark period, dates.
- **Secondary container** #cce8e5 (on #051f1e): quiet tonal chips, tag labels, the active nav pill, tonal buttons.
- **Tertiary container** #d0e4ff (on #001d34): the statement panel (final CTA) and the back-to-top FAB. One calm second hue, used twice.
- **Surface ladder** #fafdfb surface, containers #f2f4f3 / #eceeed / #e6e9e7 / #e0e3e2: section rhythm without decoration.
- **On-surface** #191c1c; **on-surface-variant** #3f4947; **outline** #6f7978 (control boundaries); **outline-variant** #bec9c7 (nonessential separation only).

### Dark

- **Primary** #4fdad2 (on #003734; container #00504c / on #70f7ee).
- **Secondary container** #324b49 / on #cce8e5. **Tertiary container** #304962 / on #d0e4ff.
- **Surface** #101414; containers #191c1c / #1d2020 / #272b2a / #323535; on-surface #e0e3e2; on-surface-variant #bec9c7; outline #889391; outline-variant #3f4947.

### Named rules

**The One Teal Rule.** Primary teal is the only saturated accent; it appears on interactive elements, links, the wave, and the wordmark period. It never fills a decorative surface, never gradients, never glows.

**The Tonal Step Rule.** Hierarchy between regions comes from the surface container ladder. Hairlines (outline-variant) only mark boundaries that must be read: list separators inside tonal panels, meta rows. No border-plus-tonal double outlines.

## Typography

- **Display (Fraunces Variable, 560, optical sizing on):** h1 at clamp(2.7rem, 6.2vw, 4.4rem), lh 1.04. Fraunces is the elegant voice of the brief; its high-contrast serif gives the portfolio an editorial, studio-grade identity that a grotesk cannot.
- **Headline (Fraunces 560):** section h2 at clamp(1.8rem, 3.4vw, 2.6rem); page h1 slightly larger.
- **Title (Fraunces 560, 1.3rem):** card and list-item titles.
- **Body (Roboto Flex, 400, 17px/1.7):** prose and description. Roboto Flex is Material's typeface; using it keeps the portfolio fluent in Android while Fraunces carries elegance.
- **Label (Roboto Flex 550, 0.95rem, sentence case):** buttons, chips, nav. No wide uppercase tracking.
- **Meta (Roboto Flex 400, tabular-nums):** dates and counts, in on-surface-variant.
- **Code:** ui-monospace stack; shiki github-dark-default blocks stay dark in both themes (documented behavior, their dimmest text passes 4.5:1 on the dark block ground).

Both faces load as variable fonts from the fontsource CDN (jsDelivr): fraunces full.css plus full-italic.css, roboto-flex index.css. The repo carries zero binary font assets.

## Shape

M3E shape scale: 12 / 16 / 20 / 24 / 28 / 32 px, and full pill.

- Buttons and chips are pills (the one stadium identity for actions).
- Cards: 24px, morphing to 28px with spring easing on hover (the expressive shape morph, on interaction only).
- Statement panels: 32px.
- Media inset: card padding 10px with media radius 20px (the M3E carousel framing).
- The arch: 999px top corners on the hero photo, the identity motif.

Not everything is a pill: cards, panels, and code blocks are rectangles on the scale above; radius variation is the hierarchy tool.

## Motion (MOTION 2)

- Utility eases (color, background): 160ms, standard ease.
- Spatial moments: 380ms with the spring curve cubic-bezier(0.34, 1.56, 0.64, 1): card hover lift (translateY -4px, radius morph, elevation 2 shadow), FAB pop-in.
- One reveal per section: opacity plus 18px rise, spring curve, optional 70ms stagger inside a declared group.
- The wave follows scroll position directly (user-driven feedback, not a looping animation). Nothing loops, nothing floats, nothing pulses.
- prefers-reduced-motion: reveals render immediately, hovers become color-only, smooth scrolling off.

## Layout

One column, max-width 1120px, gutters clamp(1.25rem, 4.5vw, 2.25rem), sections pad clamp(4rem, 8vh, 6.5rem) vertically. RHYTHM 3, each section its own composition: two-column hero (statement left, arch photo right), tonal facts panel, horizontal snap carousel of flagship modules, tonal catalog panel of all seven, skills chip cluster, two-column about with timeline, tertiary-container statement panel, tonal footer band.

Breakpoints: 880px (grids collapse, hero stacks, photo after statement) and 600px (single column, carousel cards 78vw, 44px touch targets everywhere). No horizontal overflow anywhere.

## Components

- **App bar:** surface background; on scroll it steps to surface-container-low. Wordmark "Stan" with teal period. Active nav item sits in a secondary-container pill. Wavy scroll progress rides the bar's bottom edge. Mobile: menu button opens a disclosure panel (Escape and outside click close it).
- **Buttons:** filled (primary) for the one main action; tonal (secondary-container) for secondary; text buttons for tertiary moves. Pill radius, 48px min height, spring lift on hover, scale-down on press.
- **Module card (M3E carousel framing):** surface-container-low, 10px padding, cover image at 20px radius, chip for the subsystem, Fraunces title, summary in on-surface-variant. Hover: spring lift, radius morph, elevation shadow.
- **Carousel:** scroll-snap row, edge-to-edge bleed, hidden scrollbar, prev and next icon buttons in the section head (M3E carousel arrows).
- **Catalog panel:** surface-container-low at 32px radius; rows hover to container-high with 16px radius; each row is a real link.
- **Chips:** assist chips with monochrome skill icons (fill forced to currentColor); filter chips on the modules page (selected state: secondary-container fill).
- **Facts panel:** three owner-confirmed numbers (2 years, 7 modules, 2683 users) on the container band, Fraunces numerals, hairline dividers.
- **Timeline:** hairline rows, teal dates, tonal "current" chip for ongoing entries.
- **Statement panel:** tertiary-container, 32px radius, Fraunces display line, filled plus text action.
- **FAB back-to-top:** tertiary-container circle, bottom-right, elevation shadow, spring pop after 480px scroll.
- **Footer:** tonal band, wordmark plus one-line bio, circular social icon buttons (real profiles), source link, plain copyright.
- **404:** plain statement, three real destinations. No theatrics.

## Do's and Don'ts

### Do

- Do generate every color from the teal seed; do set the dials ENERGY 2 / RHYTHM 3 / MOTION 2 and hold them.
- Do keep one saturated accent (teal) and one calm secondary hue (tertiary container, twice per page at most).
- Do use the arch and the wave as the repeated motifs; they are the identity.
- Do ship both light and dark from the same roles, and verify AA contrast in each.
- Do let cards morph radius and lift with the spring curve; that is the M3E touch, on interaction only.

### Don't

- Don't add gradients, glows, glass, blur, or decorative shadows; elevation appears only on hover and floating elements.
- Don't fabricate numbers, testimonials, badges, or logos; only the three owner-confirmed figures and the seven real repos appear.
- Don't write wide uppercase tracking, em dashes, or buzzwords; headlines are plain sentence-case statements.
- Don't resurrect the rejected worlds: the stock template, kernel-log, or studio-lime.
- Don't put lime, neon, or a second saturated accent anywhere; the scheme is teal on tonal surfaces, period.
