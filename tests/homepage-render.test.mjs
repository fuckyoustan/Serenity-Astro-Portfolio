import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';

const html = await readFile(new URL('../dist/index.html', import.meta.url), 'utf8');
const homepageSource = await readFile(new URL('../src/pages/index.astro', import.meta.url), 'utf8');
const heroCss = await readFile(
  new URL('../src/sections/navigation-and-hero/style.css', import.meta.url),
  'utf8',
);

test('built homepage contains Stan’s portfolio content and contact links', () => {
  assert.match(html, /Stan · Android Module Developer/);
  assert.match(html, /Ultimate Low Memory Killer Engine/);
  assert.match(html, /Rooting explained: what it is, how to do it, and what it costs/);
  assert.match(html, /Anatomy of a Magisk module/);
  assert.match(html, /mailto:fckyoustan666@gmail\.com/);
  assert.match(html, /https:\/\/github\.com\/fuckyoustan/);
  assert.match(html, /https:\/\/t\.me\/EverythingAboutArchive/);
  assert.match(html, /Selected work/);
  assert.match(html, /Latest writing/);
  assert.match(html, /href="\/work"/);
  assert.match(html, /href="\/writing"/);
});

test('selected work keeps its real project content and empty fallback', () => {
  assert.match(html, /Selected work/);
  assert.match(html, /Ultimate Low Memory Killer Engine/);
  assert.match(html, /https:\/\/github\.com\/fuckyoustan\/Ultimate-Low-Memory-Killer-Engine/);
  assert.match(homepageSource, /No modules published yet\./);
});

test('selected work uses the hero black surface', () => {
  assert.match(
    homepageSource,
    /section\[aria-labelledby=["']selected-work["']\][^{]*\{[^}]*background(?:-color)?\s*:\s*#000/i,
  );
});

test('selected work text stays readable against black in every theme', () => {
  assert.match(
    homepageSource,
    /section\[aria-labelledby=["']selected-work["']\].*:global\(\.row-title\)[^{]*\{[^}]*color:\s*#fff/i,
  );
  assert.match(
    homepageSource,
    /section\[aria-labelledby=["']selected-work["']\].*:global\(\.index-foot a\)[^{]*\{[^}]*color:\s*#fff/i,
  );
  assert.match(
    homepageSource,
    /section\[aria-labelledby=["']selected-work["']\]\s*>\s*p\s*\{[^}]*color:\s*#fff/i,
  );
  assert.match(
    homepageSource,
    /:global\(\.row-link:hover \.row-title\)[^{]*\{[^}]*color:\s*#fff\s*!important/i,
  );
  assert.match(
    homepageSource,
    /:global\(\.row-link:focus-visible \.row-title\)[^{]*\{[^}]*color:\s*#fff\s*!important/i,
  );
});

test('selected work full-bleed surface cannot widen the page', () => {
  assert.match(
    homepageSource,
    /:global\(main#main\.resend-landing:has\(section\[aria-labelledby=["']selected-work["']\]\)\)\s*\{[^}]*overflow-x\s*:\s*clip/i,
  );
});

test('built homepage excludes Resend product content and links', () => {
  assert.doesNotMatch(html, /resend\.com|<title>Resend|Email for developers|Get started|Documentation/);
});

test('Spline credit keeps readable contrast over the hero', () => {
  assert.doesNotMatch(heroCss, /\.spline-credit\{[^}]*color:#555[^}]*opacity:\.5/);
  assert.match(heroCss, /\.spline-credit\{[^}]*background:#000/);
});
