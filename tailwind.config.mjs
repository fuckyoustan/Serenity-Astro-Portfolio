/** @type {import('tailwindcss').Config} */
// The Material Calm world is drawn in src/styles/globals.css tokens.
// Tailwind stays installed for any future utility need; the design
// system itself is plain CSS custom properties (see DESIGN.md).
export default {
    content: ['./src/**/*.{astro,html,js,jsx,md,mdx,svelte,ts,tsx,vue}'],
    darkMode: ['class'],
    plugins: [require("tailwindcss-animate"), require('@tailwindcss/typography')],
}
