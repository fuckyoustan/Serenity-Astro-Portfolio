// @ts-check
import {defineConfig} from 'astro/config';
import mdx from "@astrojs/mdx";

import react from "@astrojs/react";

import tailwind from "@astrojs/tailwind";

import icon from "astro-icon";

import sitemap from "@astrojs/sitemap";

// https://astro.build/config
export default defineConfig({
    // Deploy target can be overridden at build time:
    //   GitHub Pages root domain (default):  npm run build
    //   Any other origin:                     SITE_URL=https://example.com npm run build
    //   Any subpath:                          SITE_URL=... ASTRO_BASE=/repo-name npm run build
    site: process.env.SITE_URL || 'https://fuckyoustan.github.io',
    base: process.env.ASTRO_BASE || '/',
    integrations: [
        mdx(),
        react(),
        tailwind({
            applyBaseStyles: false,
        }),
        icon(),
        sitemap(),
    ],
    markdown: {
        shikiConfig: {
            theme: 'github-dark-default',
            wrap: true,
        },
    },
    experimental: {
        svg: true,
    }
});
