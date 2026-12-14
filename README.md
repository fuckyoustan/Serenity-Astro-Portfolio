# Stan, Android Module Developer

Portfolio of Stan (@fuckyoustan), a self-taught Android module developer from
Indonesia. Seven open-source Magisk and KernelSU modules for rendering,
thermal, network, memory, and battery performance, plus engineering notes on
how they work.

Live at <https://fuckyoustan.github.io>.

## Stack

- [Astro 5](https://astro.build) with MDX content collections and a sitemap
- Material 3 Expressive design system: [@material/web](https://github.com/material-components/material-web)
  components on official M3 system tokens, plus a hand-written expressive
  layer (expanded-width type, one plate silhouette)
- Roboto Flex (display, width axis 25-151), Roboto (body), Roboto Mono
  (article code), Material Symbols Rounded (icons), served from Google Fonts
- Light and dark themes generated from the brand seed `#FF5A4E` via
  `scripts/generate-theme.mjs`; regenerate with `npm run theme -- --seed=#RRGGBB`

The design direction, tokens, and the contrast values behind them live in
[DESIGN.md](./DESIGN.md).

## Commands

| Command           | Action                                       |
| ----------------- | -------------------------------------------- |
| `npm run dev`     | Start the local dev server                   |
| `npm run build`   | Type-check with `astro check`, then build     |
| `npm run preview` | Preview the production build locally         |

## Structure

- `src/pages/work` and `src/pages/writing`: the two content indexes
- `src/content/projects`, `src/content/posts`: MDX content collections
- `src/data`: identity, roles, education, languages, and toolset
- `src/styles/m3-tokens.css`: generated Material 3 color roles (light + dark)
- `src/styles/globals.css`: base tokens, type scale, app bar, footer
- `src/styles/components.css`: page components (hero, index rows, band)

Old `/projects` and `/blog` URLs are kept alive through the redirects in
`astro.config.mjs`.

## License

MIT. The project site content belongs to its author.
