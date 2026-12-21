// @ts-check
import { defineConfig } from 'astro/config';
import react from '@astrojs/react';
import mdx from '@astrojs/mdx';
import sitemap from '@astrojs/sitemap';
import tailwindcss from '@tailwindcss/vite';

// https://astro.build/config
export default defineConfig({
    // Deploy target can be overridden at build time:
    //   GitHub Pages root domain (default):  npm run build
    //   Any other origin:                     SITE_URL=https://example.com npm run build
    //   Any subpath:                          SITE_URL=... ASTRO_BASE=/repo-name npm run build
    site: process.env.SITE_URL || 'https://fuckyoustan.github.io',
    base: process.env.ASTRO_BASE || '/',
    // Kept alive for links and bookmarks predating the redesign.
    redirects: {
        '/projects': '/work',
        '/blog': '/writing',
        '/projects/pingpimp': '/work/pingpimp',
        '/projects/lmk': '/work/lmk',
        '/projects/licking': '/work/licking',
        '/projects/render': '/work/render',
        '/projects/destroy': '/work/destroy',
        '/projects/anu': '/work/anu',
        '/projects/dipslip': '/work/dipslip',
        '/blog/rooting-explained': '/writing/rooting-explained',
        '/blog/magisk-module-anatomy': '/writing/magisk-module-anatomy',
        '/blog/how-pingpimp-works': '/writing/how-pingpimp-works',
        '/blog/how-licking-thermal-works': '/writing/how-licking-thermal-works',
    },
    integrations: [react(), mdx(), sitemap()],
    vite: {
        plugins: [tailwindcss()],
    },
    markdown: {
        shikiConfig: {
            theme: 'github-dark-default',
            wrap: true,
        },
    },
});
