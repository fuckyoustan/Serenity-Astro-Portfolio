// Generate the full M3 / M3E color role set from the brand seed (#F87EA1,
// the pink fill of Stan's logo glyph). Emits CSS custom properties for the
// light (:root) and dark (.dark) schemes, plus WCAG contrast checks for the
// critical text/background pairs.
//
// Dependency (not saved into package.json — dev-time only):
//   npm install --no-save @material/material-color-utilities@0.2.7
//   (0.4.0 has a broken ESM internal import under plain Node.)
//
// Run: node scripts/gen-m3-tokens.cjs
import {
  argbFromHex,
  hexFromArgb,
  TonalPalette,
  Hct,
} from '@material/material-color-utilities';

const SEED = argbFromHex('#F87EA1'); // brand pink from the logo glyph

// Tonal palettes: primary from the seed; secondary/tertiary via the standard
// Material You chroma rotations (secondary lower chroma, tertiary 60-deg hue
// shift toward the tertiary direction); neutral + neutralVariant greys.
const hct = Hct.fromInt(SEED);
const p = TonalPalette.fromInt(SEED);
const s = TonalPalette.fromHueAndChroma(hct.hue, Math.max(hct.chroma / 12, 4));
const t = TonalPalette.fromHueAndChroma((hct.hue + 60) % 360, Math.max(hct.chroma / 3, 16));
const n = TonalPalette.fromHueAndChroma(hct.hue, 4);
const nv = TonalPalette.fromHueAndChroma(hct.hue, 8);
const e = TonalPalette.fromHueAndChroma(25, 84);

const hx = (pal, tone) => hexFromArgb(pal.tone(tone)).toUpperCase();

// role: [light, dark]
const ROLES = {
  primary: [hx(p, 40), hx(p, 80)],
  onPrimary: [hx(p, 100), hx(p, 20)],
  primaryContainer: [hx(p, 90), hx(p, 30)],
  onPrimaryContainer: [hx(p, 10), hx(p, 90)],
  secondary: [hx(s, 40), hx(s, 80)],
  onSecondary: [hx(s, 100), hx(s, 20)],
  secondaryContainer: [hx(s, 90), hx(s, 30)],
  onSecondaryContainer: [hx(s, 10), hx(s, 90)],
  tertiary: [hx(t, 40), hx(t, 80)],
  onTertiary: [hx(t, 100), hx(t, 20)],
  tertiaryContainer: [hx(t, 90), hx(t, 30)],
  onTertiaryContainer: [hx(t, 10), hx(t, 90)],
  error: [hx(e, 40), hx(e, 80)],
  onError: [hx(e, 100), hx(e, 20)],
  errorContainer: [hx(e, 90), hx(e, 30)],
  onErrorContainer: [hx(e, 10), hx(e, 90)],
  surface: [hx(n, 98), hx(n, 6)],
  surfaceDim: [hx(n, 87), hx(n, 6)],
  surfaceBright: [hx(n, 98), hx(n, 24)],
  surfaceContainerLowest: [hx(n, 100), hx(n, 4)],
  surfaceContainerLow: [hx(n, 96), hx(n, 10)],
  surfaceContainer: [hx(n, 94), hx(n, 12)],
  surfaceContainerHigh: [hx(n, 92), hx(n, 15)],
  surfaceContainerHighest: [hx(n, 90), hx(n, 17)],
  onSurface: [hx(n, 10), hx(n, 90)],
  onSurfaceVariant: [hx(nv, 30), hx(nv, 80)],
  outline: [hx(nv, 50), hx(nv, 60)],
  outlineVariant: [hx(nv, 80), hx(nv, 30)],
  inverseSurface: [hx(n, 20), hx(n, 90)],
  inverseOnSurface: [hx(n, 95), hx(n, 20)],
  inversePrimary: [hx(p, 80), hx(p, 40)],
  scrim: [hx(n, 0), hx(n, 0)],
  shadow: [hx(n, 0), hx(n, 0)],
};

const css = (mode) => {
  const idx = mode === 'dark' ? 1 : 0;
  const lines = Object.entries(ROLES).map(([role, pair]) => {
    const name = role.replace(/[A-Z]/g, (m) => '-' + m.toLowerCase());
    return `  --m3-${name}: ${pair[idx]};`;
  });
  return lines.join('\n');
};

console.log(':root {');
console.log(css('light'));
console.log('}');
console.log('.dark {');
console.log(css('dark'));
console.log('}');

// WCAG contrast checks on the critical pairs (both modes)
const lum = (hexStr) => {
  const r = parseInt(hexStr.slice(1, 3), 16) / 255;
  const g = parseInt(hexStr.slice(3, 5), 16) / 255;
  const b = parseInt(hexStr.slice(5, 7), 16) / 255;
  const f = (c) => (c <= 0.03928 ? c / 12.92 : Math.pow((c + 0.055) / 1.055, 2.4));
  return 0.2126 * f(r) + 0.7152 * f(g) + 0.0722 * f(b);
};
const ratio = (a, b) => {
  const l1 = lum(a), l2 = lum(b);
  return (Math.max(l1, l2) + 0.05) / (Math.min(l1, l2) + 0.05);
};
const pairs = [
  ['onSurface/surface', 'onSurface', 'surface'],
  ['onSurfaceVariant/surface', 'onSurfaceVariant', 'surface'],
  ['onSurface/surfaceContainerHigh', 'onSurface', 'surfaceContainerHigh'],
  ['onPrimary/primary', 'onPrimary', 'primary'],
  ['onPrimaryContainer/primaryContainer', 'onPrimaryContainer', 'primaryContainer'],
  ['onSecondaryContainer/secondaryContainer', 'onSecondaryContainer', 'secondaryContainer'],
  ['onTertiaryContainer/tertiaryContainer', 'onTertiaryContainer', 'tertiaryContainer'],
  ['primary/surface (links on bg)', 'primary', 'surface'],
  ['primary/surfaceContainer (links on card)', 'primary', 'surfaceContainer'],
];
for (const mode of ['light', 'dark']) {
  const idx = mode === 'dark' ? 1 : 0;
  console.log(`\n${mode} contrast:`);
  for (const [label, fg, bg] of pairs) {
    const r = ratio(ROLES[fg][idx], ROLES[bg][idx]);
    console.log(`  ${label}: ${r.toFixed(2)} ${r >= 4.5 ? 'AA' : r >= 3 ? 'AA-large' : 'FAIL'}`);
  }
}

// JSON dump for tooling
import { writeFileSync } from 'node:fs';
writeFileSync(
  '/home/z/my-project/work/m3-tokens.json',
  JSON.stringify(
    Object.fromEntries(Object.entries(ROLES).map(([k, v]) => [k, { light: v[0], dark: v[1] }])),
    null,
    2,
  ),
);
console.log('\nwrote /home/z/my-project/work/m3-tokens.json');
