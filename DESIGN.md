---
name: Stan — The Kernel Log World
description: A portfolio that boots as a kernel log — near-black ground, light-green OK markers, ruled log rows, one green action per viewport.
colors:
  kernel-ground: "#030406"
  raised-carbon: "#0b0d0e"
  terminal-ink: "#f5f5f5"
  dim-ash: "#9fa19c"
  faint-ash: "#7e817c"
  ok-green: "#bcf5a3"
  ok-green-strong: "#c0ffb2"
  ok-ink: "#061806"
  warn-amber: "#ffcf6b"
  panic-red: "#ff6d6d"
  boot-panel: "#252726"
  panel-frame: "#f9f9f7"
  bright-rule: "#fdfffc"
  dim-rule: "#3a3d3c"
  switch-fill: "#565759"
  row-rule: "#a5a8a4"
typography:
  display:
    fontFamily: "Zen Kaku Gothic Antique, Miriam Libre, system-ui, sans-serif"
    fontSize: "15.1vh"
    fontWeight: 700
    lineHeight: 1.06
    letterSpacing: "-0.01em"
  wordmark:
    fontFamily: "Fredoka, Zen Kaku Gothic Antique, sans-serif"
    fontSize: "6.2vh"
    fontWeight: 700
    letterSpacing: "0.08em"
  headline:
    fontFamily: "Zen Kaku Gothic Antique, Miriam Libre, system-ui, sans-serif"
    fontSize: "clamp(1.9rem, 4vw, 3.1rem)"
    fontWeight: 700
    lineHeight: 1.06
    letterSpacing: "-0.01em"
  title:
    fontFamily: "Zen Kaku Gothic Antique, Miriam Libre, system-ui, sans-serif"
    fontSize: "1.2rem"
    fontWeight: 700
    lineHeight: 1.06
  body:
    fontFamily: "Miriam Libre, Segoe UI, system-ui, sans-serif"
    fontSize: "17px"
    fontWeight: 400
    lineHeight: 1.62
  label:
    fontFamily: "Miriam Libre, Segoe UI, system-ui, sans-serif"
    fontSize: "0.95rem"
    fontWeight: 400
    letterSpacing: "0.06em"
  log-row:
    fontFamily: "Roboto Condensed, Miriam Libre, sans-serif"
    fontSize: "4.3vh"
    fontWeight: 700
    lineHeight: 1.5
    letterSpacing: "0.005em"
  code:
    fontFamily: "ui-monospace, SFMono-Regular, monospace"
    fontSize: "0.92em"
rounded:
  pill: "99px"
  cta: "1.4vh"
  boot-panel: "3.2vh"
  container: "10px"
  cover: "12px"
  code: "5px"
spacing:
  content-width: "880px"
  panic-width: "760px"
  gutter: "5vw"
  section-pad: "9vh 5vw 7vh"
  detail-pad: "4.5rem 5vw 6rem"
  row-pad: "0.42em 0"
  row-gap: "1.1ch"
  grid-gap: "1.5rem"
components:
  cta-pill:
    backgroundColor: "{colors.ok-green-strong}"
    textColor: "{colors.ok-ink}"
    typography: "{typography.log-row}"
    rounded: "{rounded.cta}"
    height: "4.3vh"
  switch-pill:
    backgroundColor: "{colors.switch-fill}"
    textColor: "{colors.terminal-ink}"
    rounded: "{rounded.pill}"
    height: "6.25vh"
    padding: "0.42em 1.05em"
  log-row:
    typography: "{typography.log-row}"
    textColor: "{colors.terminal-ink}"
    padding: "0.42em 0.3em"
  log-row-hover:
    backgroundColor: "{colors.raised-carbon}"
  lsmod-row:
    textColor: "{colors.terminal-ink}"
    padding: "0.9rem 1.3rem"
  back-btn:
    textColor: "{colors.dim-ash}"
    rounded: "{rounded.pill}"
    padding: "0.5em 1.1em"
  back-btn-hover:
    textColor: "{colors.ok-green}"
  config-flag:
    textColor: "{colors.dim-ash}"
  annotation:
    textColor: "{colors.dim-ash}"
    padding: "0.15rem 0 0.15rem 1.1rem"
---

# Design System: Stan — The Kernel Log World

## Overview

**Creative North Star: "The Kernel Boot Log"**

The portfolio opens as a kernel boot log: the person is the kernel, and each shipped module is a driver subsystem that registers with an OK marker. Every surface speaks the same grammar — a faint bracketed timestamp, a light-green `tag:` subsystem name, white message text, and a green confirmation — so the world stays recognizable even with the content removed. The seven modules are the hero content; the chrome recedes into the log. Facts stay verifiable: every driver line links to a real repo, and the `/proc` readout states the owner-supplied numbers (2 years modding, 7 projects released, 2683 happy users).

The world has two screens. Dark is the native screen: near-black ground (#030406) with the log's severity palette — dim timestamps, white set text, light-green confirmations, gray panels and hairline rules. Light is the same log printed on paper: warm off-white ground with dark ink and deeper greens, toggled by the stadium `switch` pill and persisted in `localStorage`. The world refuses two defaults it was born against: the centered-hero-plus-card-grid portfolio and the neon "hacker terminal" costume — no glows, no scanlines, no faux CRT. This world replaced the incumbent Material 3 rose world outright; that palette and its Tailwind/M3 token files remain in the repo only as inert history and are not part of this system.

Motion is one orchestrated moment: on load the boot cascade appends the banner, then the driver rows in order, then the one green action — older lines settling upward like a ring buffer — and then the world is still. After boot, the only motion is the warm lamp: a hovered entry lights from within (row tint plus an amber description). `prefers-reduced-motion` zeroes the cascade, the smooth scroll, and every transition. Recorded deviation from the approved comp: the comp's CTA lettering carried a spelling defect ("View the moolhries"); the build ships the corrected words "View the modules OK" under the comp's own concession, and the finish review closed it as SHIP.

**Key Characteristics:**

- Log grammar everywhere: `[ timestamp ]` `tag:` message — tabular numerals, faint timestamps, green subsystem tags, white set text.
- Light green is the only accent, and it always means "confirmed" — OK markers, tags, links, the one action pill.
- Ruled rows, not cards: hairline-separated entries; hover tints the row (the warm lamp), never a shadow.
- Flat tonal depth: ground (#030406) → raised (#0b0d0e) → panel (#252726); no drop shadows.
- Two screens, one grammar: dark native log, light printout on paper.
- One boot cascade per load; stillness after.
- Fredoka wordmark, Zen Kaku Antique display, Roboto Condensed log rows, Miriam Libre body — the four faces load from the fontsource CDN (jsDelivr) at the exact declared weights and weight ranges, so the repository carries no binary font assets.

## Colors

A kernel console palette: near-black ground, grays for chrome, one light green that means "confirmed", amber and red reserved as severity levels.

### Primary
- **Boot Green** (#bcf5a3, `--ok`): the world's confirmation. Module names, log `tag:` prefixes, `[ OK ]` markers, in-content links, active nav item, the `.val` in annotations, dt keys in `/proc` and module-property readouts, blockquote rails.
- **Boot Green Strong** (#c0ffb2, `--ok-strong`): the one action — CTA pill fill, the 404 `reboot` pill, text selection background, skip-link. Also the dark focus color (`--focus`).
- **OK Ink** (#061806, `--ok-ink`): near-black green text on light-green fills.

### Neutral
- **Kernel Black** (#030406, `--bg`): the ground; dark theme's native screen.
- **Raised Carbon** (#0b0d0e, `--bg-raised`): one step up — hovered log rows, lsmod header, code and pre fills, toggle dot.
- **Terminal White** (#f5f5f5, `--ink`): set text and driver-row descriptions.
- **Dim Ash** (#9fa19c, `--ink-dim`): secondary text — log heads, dashes, footers, annotations, call traces.
- **Faint Ash** (#7e817c, `--ink-faint`): timestamps, scrollbar thumb.
- **Boot Panel** (#252726, `--panel`) with **Panel Frame** (#f9f9f7, `--panel-border`): the first viewport's dark-gray banner panel and its bright frame.
- **Bright Rule** (#fdfffc, `--rule`): the header-closing rule and the 2px page-bar border.
- **Dim Rule** (#3a3d3c, `--rule-dim`): all hairline borders and separators below the fold.
- **Row Rule** (#a5a8a4, `--row-rule`): the first viewport's driver-row hairlines.
- **Switch Fill** (#565759, `--toggle-fill`): the dark-gray stadium theme pill.

Severity levels, not decoration: **Warn Amber** (#ffcf6b, `--warn`) appears only as the warm-lamp hover on row descriptions and the 404 fault address; **Panic Red** (#ff6d6d, `--err`) only in the kernel-panic 404. Declared but dormant in the built pages: `--info` and `--link-underline`.

The light theme (the printout) re-tokens the same roles: ground #f4f4f1, raised #ecebe6, ink #141513, ink-dim #5c5f5a, ink-faint #9a9c96, ok #1e7d1e, ok-strong #2a8f2a, ok-ink #061806, warn #9a6a00, err #c62828, panel #e7e6e0, panel-border #1a1c1a, rule #141513, rule-dim #cfcec7, toggle-fill #dedcd4, row-rule #8c8f8a, focus #1e7d1e.

### Named Rules
**The One Green Rule.** Light green is the only accent and it always means "confirmed": a module name, a tag, an OK marker, a link to verifiable work, the single action pill. A surface earns green only by confirming something real; green is never fill, chrome, or decoration.

**The Severity Rule.** Color is information, exactly as dmesg prints it: faint gray timestamps, white message text, green confirmation; amber is the hover lamp and the fault address; red exists only in a panic. No second accent, no gradients, no color that doesn't say something.

## Typography

**Display:** Zen Kaku Gothic Antique (fontsource CDN, 400/700) — headings h1–h4, all at weight 700, line-height 1.06; a quiet rounded-antique face that reads like etched console labels, not a costume.
**Wordmark:** Fredoka (fontsource CDN variable 300–700, used at 700) — the "Stan." word in the boot-frame console bar only, letter-spacing 0.08em.
**Log-row:** Roboto Condensed (fontsource CDN variable 100–900, used at 700/500) — the driver stream and ruled rows: dense, measured, the closest obtainable face to the comp's glyphs.
**Body:** Miriam Libre (fontsource CDN variable 400–700) — 17px at line-height 1.62, the world's prose voice.
**Code:** ui-monospace, SFMono-Regular, monospace — inline code and pre blocks in article bodies, 0.92em with a 5px chip treatment.

### Hierarchy
- **Display** (Zen Kaku 700, 15.1vh in the boot frame; `clamp(2.2rem, 11vw, 3.4rem)` below 720px, letter-spacing −0.01em): the boot headline "Stan. kernel 2.0".
- **Headline** (Zen Kaku 700, `clamp(1.9rem, 4vw, 3.1rem)`, ls −0.01em): section h2 below the fold; detail pages use `clamp(2rem, 5vw, 3.4rem)` (project) and `clamp(1.9rem, 4.6vw, 3.2rem)` (post), the latter capped at 22ch.
- **Title** (Zen Kaku 700, 1.2rem, plus body-prose h2 at 1.5rem): sub-sections in article bodies.
- **Body** (Miriam Libre 400, 17px/1.62; article bodies 1.05rem/1.75 capped at 70ch): everything that reads as prose.
- **Label** (Miriam Libre 400, 0.95rem, ls 0.06em): log heads, footer, meta rows, halt lines; nav links run Miriam Libre 700 at 3.3vh with ls −0.045em (frame) / 1rem (bar).
- **Log row** (Roboto Condensed 700/500, 4.16–4.56vh per measured row on desktop, 1rem on mobile, ls 0.005em, lh 1.5): the signature type — module word bold green, description at weight 500 in white, OK marker green.
- **Wordmark** (Fredoka 700, 6.2vh, ls 0.08em): "Stan." in the console bar.

### Named Rules
**The Tabular Time Rule.** Every timestamp, date, address, and measured value sets `font-variant-numeric: tabular-nums` so the log's columns stay monospaced in place and the grammar reads as machine output.

## Layout

The first viewport is the boot frame: a fixed 100vh/100svh stage whose region boxes are measured percentages of the frame, so the approved comp scales with any viewport. Console bar at top 4.3% (height 8.72%) — wordmark left, nav (`boot / modules / docs`) and `switch` pill right — closed by the bright rule at 13.02% (0.62vh, min 3px). The dark-gray boot panel sits at left 10.64%, top 17.45%, 79.02% wide, 29.69% high, framed by a 0.26vh `--panel-border` stroke; the headline, subtitle ("Indonesia"), and tagline set at their measured boxes (21.58%/24.74%, 52.68%/37.63%, 20.68%/48.96%). Below them the driver stream: rows at left 20.24%, width 64.81%, on measured tops from 55.86% to 92.06%, separated by `--row-rule` hairlines; the CTA pill lands inline at 64.29%/92.06% (21.35% × 4.3%).

Below the fold every page is one centered log column: `max-width: 880px` with 5vw gutters; log sections pad `9vh 5vw 7vh`, detail pages `4.5rem 5vw 6rem`, the 404 panic column caps at 760px. Reading measures: 70ch article bodies, 68ch about line, 62–64ch summaries, 58ch annotations, 22ch post headlines. Content containers (lsmod table, docs list, module properties, `/proc` readout, pre blocks) are full-column rectangles with 1px `--rule-dim` borders and 10px corners.

The single breakpoint is **720px** (`max-width`): the boot frame restacks from absolute stage to a flex reading column (panel hidden, rules hidden, rows become bottom-bordered list items, CTA widens to `min(100%, 340px)`, nav wraps), and footer/about links gain 44px touch targets. Density is a console's: rows at `0.42em` vertical padding, grid gaps 1.4–1.5rem, tight `1ch`–`1.4ch` log-line gaps.

### Named Rules
**The Ruled Row Rule.** Entries are separated by hairlines (`--row-rule`, `--rule-dim`), never boxed into cards; a hover tints the row's background, never lifts it.

**The Frame-to-Flow Rule.** Below 720px the measured boot frame yields its geometry but not its grammar: the same timestamped, tagged, OK-marked lines flow as a single reading column.

## Elevation & Depth

Flat, by declaration: the world sets no drop shadows anywhere. Depth is tonal layering on one axis — ground (#030406) → raised (#0b0d0e) → panel (#252726) — plus the bright panel frame and hairline rules that read as drawn structure, not cast light. The single exception is functional: the switch pill's 9px indicator dot carries `box-shadow: inset 0 0 0 1px var(--ink-faint)` as its ring.

**Shadow Vocabulary**
- `inset 0 0 0 1px var(--ink-faint)` — the only box-shadow in the world; the 9px switch-dot ring in the page-bar toggle.
- Hover "elevation" is the warm lamp: background shifts to `--bg-raised` and the row description turns amber (#ffcf6b) over a 160ms color ease. Nothing moves, nothing floats.

### Named Rules
**The Flat Screen Rule.** No drop shadows, no glows, no blur; if a surface needs to separate, it gets a hairline or a tonal step. An audit test: a page screenshot with all text removed should show rectangles and rules only — no cast shadows at any zoom.

## Shapes

The form language is console geometry: stadiums for actions, hairline rectangles for data, one framed panel. Action pills are full stadiums (`border-radius: 99px`) — the theme `switch`, the `dmesg: back` and `dmesg --follow` controls, the 404 `reboot` pill. The first-viewport CTA pill rounds at 1.4vh (≈ its half-height); the boot panel at 3.2vh with its 0.26vh bright frame. Below the fold, data containers round at 10px (lsmod, docs list, module properties, `/proc`, pre blocks), covers at 12px, inline code chips at 5px, and the focus ring rounds its 2px outline at 2px. Borders are 1px hairlines (`--rule-dim`) except the page bar's 2px `--rule` and the boot panel's vh-scaled frame. Nothing is clipped, nothing is skewed, no decorative shape exists beyond the dash patterns in the brand mark (`· — · — · —`).

### Named Rules
**The Stadium-for-Action Rule.** The only fully-rounded form in the world is an interactive control the visitor can press; data is always rectangular with hairlines. If it's a stadium, it does something; if it just says something, it's ruled.

## Components

**Log line** — the atom of the world. Anatomy: `<span class="ts">[ 0007.1 ]</span> <span class="tag">anu:</span> <span class="msg">…</span>`; ts in Faint Ash tabular, tag in Boot Green 700, msg in Terminal White; padding 0.42em 0, lh 1.5, 1.1ch gaps. Linked variant wraps the line in a block link: hover/focus tints the row `--bg-raised`; tags underline via the log's own green.

**Driver row** — the first viewport's ruled stream: Roboto Condensed, module word green 700, description white 500, `OK` marker right-aligned green (`margin-left: auto`), sizes 4.16–4.56vh per measured row. Hover/focus (the warm lamp): description turns amber over 160ms, the module word underlines. On mobile the rows become bottom-bordered list items with inline OK markers.

**CTA pill** — the world's one action: "View the modules OK". Boot Green Strong fill (#c0ffb2), OK Ink text (#061806), Roboto Condensed 700, radius 1.4vh, hover `brightness(1.06)`. One per viewport; the 404's `reboot → home` pill is the same construction at `0.6em 1.3em` padding.

**Switch pill** — the theme toggle: stadium, Switch Fill (#565759), Terminal White 700 label "switch", hover `brightness(1.15)`. Bar-mode variant adds a 9px indicator dot (ground fill, inset faint ring). Clicking swaps `data-theme` on the root and persists to `localStorage('stan-theme')`; an inline head script restores it before first paint.

**Console bar / page bar** — navigation in two modes. Frame mode (home): measured boxes inside the boot frame — dash pattern + Fredoka "Stan.", nav in Miriam 700 at 3.3vh, active link Boot Green, hover underline 2px. Bar mode (all other pages): static flex bar, 1.1rem 5vw padding, 2px `--rule` bottom border, Zen Kaku "Stan." word at 1.35rem, same active/hover grammar.

**lsmod table** — the projects index as `/proc/modules`: `role="table"`, header row on Raised Carbon (0.9rem, ls 0.08em, Dim Ash), rows as grid links `minmax(9rem, 22%) 1fr auto` (0.9rem 1.3rem padding), subsystem `tag:` green + module name 700, description white, `[ OK ]` status green 700. Hairline row separators; hover tints the row; header collapses on mobile.

**Man-page docs list** — the blog index: entries `name(1)` in Boot Green 700, description white 0.98rem, publish date Dim Ash tabular; hairline container at 10px; hover tint.

**Modprobe header** — the project detail's front matter: `[ modprobe ]` log head, then a definition list (name / author / since / source) in a 10px hairline box, dt in Boot Green; followed by `CONFIG_X=y` flag chips (Dim Ash, 0.9rem, tabular) and the `[ fb0 ]` cover with its ruled figcaption.

**`/proc` readout** — the home facts block: uptime / drivers / users as a dt/dd grid in a 10px hairline box, dt Boot Green tabular, dd white.

**Annotation** — the engineering-annotation leader line: 1px `--rule-dim` left border at 3ch indent, 0.92rem Dim Ash, max 58ch; measured values (`.val`) in Boot Green 700 tabular — "2683 happy users", "2 years".

**Back button** — `← dmesg: back`: stadium outline pill, 1px `--rule-dim`, transparent fill, Dim Ash text at 0.95rem; hover/focus turns text and border Boot Green.

**Back-to-top** — `dmesg --follow ↑`: fixed at 1.4rem right/bottom, stadium outline on ground fill, Dim Ash; fades in (`opacity` 200ms ease) after 480px of scroll; hover turns Boot Green; smooth-scrolls to buffer start unless reduced motion is set.

**Kernel panic 404** — the world's error state: `[ 0.000000]` line, "BUG: unable to handle kernel paging request" in Panic Red, the fault address `0000000000000404` in Warn Amber, a Dim Ash call trace, "— end of panic —", then the reboot pill and two ink links (hover Boot Green). All tabular numerals.

**Footer halt block** — every page ends the log: `[ 0000 ] system ready — 7 drivers registered, log complete.` (ts in Boot Green tabular), repository line, social links in Terminal White with 44px targets on mobile.

**Focus & selection** — focus-visible everywhere is `outline: 2px solid var(--focus)` at 3px offset (focus = #c0ffb2 dark / #1e7d1e light); selection inverts to Boot Green Strong on OK Ink; the skip link is a Boot Green Strong stadium on focus; the scrollbar pairs Faint Ash on ground.

**Motion grammar** — boot-append: 180ms `cubic-bezier(0.2, 0, 0, 1)` translateY(0.8vh → 0), staggered panel 0ms → headline 30 → subtitle 50 → tagline 70 → driver rows 100–275ms (35ms steps) → CTA 310ms, hairline rules at 98–273ms. Warm lamp: 160ms color ease. Toggle/CTA/reboot hovers: `brightness()` filters (1.15 / 1.06). Back-to-top: 200ms opacity. `prefers-reduced-motion: reduce` zeroes every animation and transition (0.001ms, iteration 1), disables smooth scroll, and the back-to-top scroll becomes instant.

## Do's and Don'ts

### Do:
- **Do** write every entry in the log grammar: faint bracketed timestamp, green `tag:`, white message, tabular numerals — `[ 0007.1 ] anu: … — OK`.
- **Do** reserve Boot Green (#bcf5a3 dark / #1e7d1e light) for confirmation: module names, tags, OK markers, links, the single action pill, focus rings.
- **Do** separate entries with hairlines (`--row-rule` / `--rule-dim`) and tint hovered rows to #0b0d0e (the warm lamp) instead of lifting them.
- **Do** position the boot frame's regions in percentages of the viewport so the measured comp scales; keep the CTA inline at the last driver row.
- **Do** ship both screens from the same token roles — dark native, light printout — and persist the choice in `stan-theme`.
- **Do** zero all motion under `prefers-reduced-motion: reduce` and keep a 2px `--focus` ring at 3px offset on every interactive element.

### Don't:
- **Don't** reuse the replaced Material 3 rose world: its Tailwind config (`tailwind.config.mjs`), `scripts/gen-m3-tokens.cjs`, and M3 role utilities are dead weight, not this system.
- **Don't** add drop shadows, glows, gradients, or blur — depth is tonal (ground → raised → panel) plus hairlines.
- **Don't** introduce a second accent or decorative color; amber and red are severity meanings (hover lamp, fault address, panic) only.
- **Don't** animate beyond the single boot cascade; after boot the world is still (hovers are 150–200ms eases).
- **Don't** set prose in the display faces: Fredoka is the wordmark only, Roboto Condensed is log rows, Zen Kaku is headings.
- **Don't** box log entries in cards or rounded containers where a ruled row is the pattern; stadiums are for actions only.
