# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

All audiences matter equally (confirmed by the owner):
- Android power users weighing whether to flash one of Stan's Magisk/KernelSU modules; they check credibility and craft before flashing.
- Potential employers, clients, or collaborators assessing real engineering depth (hiring, paid collaboration).
- Open-source Android modding peers: contributors, repo maintainers, fellow self-taught developers.

## Product Purpose

A personal portfolio and blog for Stan, a self-taught developer and university student from Indonesia who builds open-source Magisk and KernelSU modules that tune Android at the system level: rendering performance, thermal behavior, network latency, memory management, and idle battery drain. The best visit makes the visitor trust the engineering depth (confirmed as the primary success measure — reputation and credibility, not raw download counts).

## Positioning

Every claim on the site is verifiable in public repos: the modules are real shipped open-source work with real users, and the site itself is built by the same person it presents. A neighboring portfolio template could not truthfully copy that: the proof is the shipped system-level work, not certifications or employment history.

## Operating Context

Static site (Astro 5 + Tailwind + MDX, React islands, view transitions, sitemap), deployed on GitHub Pages, also rebuildable for any static host. Content collections: `src/content/projects/` (7 modules) and `src/content/posts/` (4 write-ups). Site language: English (confirmed). Responsive from phone to desktop.

## Capabilities and Constraints

- Pages: Home, Projects index + per-project detail, Blog index + per-post, 404.
- Data: jobs, education, hard/soft skills, languages, menu (src/data/), site/person config (src/config.ts).
- Facts to preserve as-is: the 7 project modules and their covers, the 4 blog posts, the jobs/education/skills data, contact email.
- No invented claims: no fabricated testimonials, benchmarks, download numbers beyond the incumbent profile facts (2 years modding, 7 projects released, 2683 happy users — owner-supplied).
- Owner explicitly left content presentation, theme system (light/dark), and routing layout open to change; only brand identity is pinned.

## Brand Commitments

- Name "Stan", logo text "Stan.", handle @fuckyoustan — pinned by the owner.
- Public socials to keep: GitHub (github.com/fuckyoustan), Telegram (t.me/EverythingAboutArchive), X (@mpiiess), Instagram (napiies_).

## Evidence on Hand

- 7 real projects with covers in `src/content/projects/`: anu, destroy, dipslip, licking, lmk, pingpimp, render.
- 4 real blog posts in `src/content/posts/`: magisk-module-anatomy, rooting-explained, how-pingpimp-works, how-licking-thermal-works.
- Owner-supplied profile facts (2 years modding, 7 projects, 2683 happy users), about text, profile photos (`src/assets/pp2.png`), og-image.
- No testimonials, press, or case studies exist — do not fabricate any.

## Product Principles

1. Prove, don't claim: every visual or copy decision shows the shipped work rather than asserting quality.
2. The work leads: the seven modules and their system-level mechanics are the heroes; the chrome recedes.
3. Depth earns trust: the visitor should leave convinced of real engineering competence, not entertained.
4. Open source as the trust mechanism: GitHub links and real code are primary proof.
5. Shaped by users: the modules exist because of community feedback; feedback loops stay visible (Telegram, socials).

## Accessibility & Inclusion

Responsive from phone to desktop (incumbent baseline). No additional standard established yet; preserve semantic structure and keyboard/AT access during the redesign.
