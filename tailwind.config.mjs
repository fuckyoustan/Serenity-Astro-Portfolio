/** @type {import('tailwindcss').Config} */
export default {
    // Class-based dark mode so the theme toggle in the navbar can switch it.
    darkMode: ['class'],
    content: ['./src/**/*.{astro,html,js,jsx,md,mdx,svelte,ts,tsx,vue}'],
    theme: {
        container: {
            center: true,
            screens: {
                sm: "100%",
                md: "100%",
                lg: "1080px",
                xl: "1160px"
            },
            padding: {
                DEFAULT: '1.5rem',
                md: '2.5rem',
            },
        },
        extend: {
            fontFamily: {
                // Google Sans Flex (variable: wght 100-900 + opsz + ROND) is
                // the identity everywhere; emphasis comes from real weights
                // and the display scale, never a second family. IBM Plex Mono
                // survives only for code.
                sans: ['"Google Sans Flex"', 'Inter', 'system-ui', '-apple-system', 'sans-serif'],
                mono: ['"IBM Plex Mono"', 'ui-monospace', 'SFMono-Regular', 'monospace'],
            },
            colors: {
                // Full M3 semantic role set (RGB channel custom properties,
                // defined in globals.css). Alpha modifiers work:
                // bg-primary/10, text-on-surface/60, ...
                primary: 'rgb(var(--m3-primary) / <alpha-value>)',
                'on-primary': 'rgb(var(--m3-on-primary) / <alpha-value>)',
                'primary-container': 'rgb(var(--m3-primary-container) / <alpha-value>)',
                'on-primary-container': 'rgb(var(--m3-on-primary-container) / <alpha-value>)',
                secondary: 'rgb(var(--m3-secondary) / <alpha-value>)',
                'on-secondary': 'rgb(var(--m3-on-secondary) / <alpha-value>)',
                'secondary-container': 'rgb(var(--m3-secondary-container) / <alpha-value>)',
                'on-secondary-container': 'rgb(var(--m3-on-secondary-container) / <alpha-value>)',
                tertiary: 'rgb(var(--m3-tertiary) / <alpha-value>)',
                'on-tertiary': 'rgb(var(--m3-on-tertiary) / <alpha-value>)',
                'tertiary-container': 'rgb(var(--m3-tertiary-container) / <alpha-value>)',
                'on-tertiary-container': 'rgb(var(--m3-on-tertiary-container) / <alpha-value>)',
                error: 'rgb(var(--m3-error) / <alpha-value>)',
                'on-error': 'rgb(var(--m3-on-error) / <alpha-value>)',
                'error-container': 'rgb(var(--m3-error-container) / <alpha-value>)',
                'on-error-container': 'rgb(var(--m3-on-error-container) / <alpha-value>)',
                surface: 'rgb(var(--m3-surface) / <alpha-value>)',
                'surface-dim': 'rgb(var(--m3-surface-dim) / <alpha-value>)',
                'surface-bright': 'rgb(var(--m3-surface-bright) / <alpha-value>)',
                'surface-container-lowest': 'rgb(var(--m3-surface-container-lowest) / <alpha-value>)',
                'surface-container-low': 'rgb(var(--m3-surface-container-low) / <alpha-value>)',
                'surface-container': 'rgb(var(--m3-surface-container) / <alpha-value>)',
                'surface-container-high': 'rgb(var(--m3-surface-container-high) / <alpha-value>)',
                'surface-container-highest': 'rgb(var(--m3-surface-container-highest) / <alpha-value>)',
                'on-surface': 'rgb(var(--m3-on-surface) / <alpha-value>)',
                'on-surface-variant': 'rgb(var(--m3-on-surface-variant) / <alpha-value>)',
                outline: 'rgb(var(--m3-outline) / <alpha-value>)',
                'outline-variant': 'rgb(var(--m3-outline-variant) / <alpha-value>)',
                'inverse-surface': 'rgb(var(--m3-inverse-surface) / <alpha-value>)',
                'inverse-on-surface': 'rgb(var(--m3-inverse-on-surface) / <alpha-value>)',
                'inverse-primary': 'rgb(var(--m3-inverse-primary) / <alpha-value>)',
            },
            // M3 motion tokens as transition utilities
            transitionTimingFunction: {
                'm3-standard': 'cubic-bezier(0.2, 0, 0, 1)',
                'm3-emphasized': 'cubic-bezier(0.05, 0.7, 0.1, 1)',
                'm3-spring': 'cubic-bezier(0.34, 1.56, 0.64, 1)',
            },
            transitionDuration: {
                'm3-short': '150ms',
                'm3-medium': '300ms',
                'm3-long': '500ms',
            },
        },
    },
    plugins: [require("tailwindcss-animate"), require('@tailwindcss/typography')],
}
