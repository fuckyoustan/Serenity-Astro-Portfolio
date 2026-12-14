# Stan, Android Module Developer

Portfolio of Stan (@fuckyoustan), a self-taught Android module developer from
Indonesia. Seven open-source Magisk and KernelSU modules for rendering,
thermal, network, memory, and battery performance, plus engineering notes on
how they work.

Live at <https://fuckyoustan.github.io>.

## Stack

- [Astro 5](https://astro.build) with MDX content collections and a sitemap
- Hand-written CSS design system (no UI framework)
- Fraunces (display serif) and Instrument Sans (body), served from the
  Fontsource CDN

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
- `src/styles/globals.css`: the complete design system

Old `/projects` and `/blog` URLs are kept alive through the redirects in
`astro.config.mjs`.

## License

MIT. The project site content belongs to its author.
