/** @type {import('tailwindcss').Config} */
export default {
    // The kernel-log world is drawn in src/styles/globals.css tokens.
    // Tailwind stays installed for any future utility need; the old
    // Material 3 token map went with the world it belonged to.
    content: ['./src/**/*.{astro,html,js,jsx,md,mdx,svelte,ts,tsx,vue}'],
    darkMode: ['class'],
    plugins: [require("tailwindcss-animate"), require('@tailwindcss/typography')],
}
