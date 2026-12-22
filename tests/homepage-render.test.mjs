import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';

const html = await readFile(new URL('../dist/index.html', import.meta.url), 'utf8');
const homepageSource = await readFile(new URL('../src/pages/index.astro', import.meta.url), 'utf8');
const heroCss = await readFile(
  new URL('../src/sections/navigation-and-hero/style.css', import.meta.url),
  'utf8',
);
const heroApp = await readFile(
  new URL('../src/sections/navigation-and-hero/App.jsx', import.meta.url),
  'utf8',
);
const layoutSource = await readFile(new URL('../src/layouts/Layout.astro', import.meta.url), 'utf8');
const headerSource = await readFile(new URL('../src/components/Header.astro', import.meta.url), 'utf8');
const globalCss = await readFile(new URL('../src/styles/globals.css', import.meta.url), 'utf8');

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
  assert.equal([...homepageSource.matchAll(/class="section home-section"/g)].length, 2);
  assert.match(globalCss, /\.home-section\s*\{[^}]*background:\s*#000/s);
});

test('latest writing shares the continuous black surface', () => {
  assert.match(globalCss, /\.home-section\s*\{[^}]*background:\s*#000/s);
});

test('home list links keep white titles during hover and keyboard focus', () => {
  assert.match(globalCss, /\.home-section \.h2,[\s\S]*?\.home-section \.row-title[\s\S]*?color:\s*#fff/i);
  assert.match(globalCss, /\.home-section \.row-link:hover,[\s\S]*?\.home-section \.row-link:focus-visible[\s\S]*?color:\s*#fff\s*!important/i);
});

test('selected work full-bleed surface cannot widen the page', () => {
  assert.doesNotMatch(globalCss, /\.home-section::before/);
  assert.match(globalCss, /\.home-content\s*\{[^}]*width:\s*100%/s);
});

test('built homepage excludes Resend product content and links', () => {
  assert.doesNotMatch(html, /resend\.com|<title>Resend|Email for developers|Get started|Documentation/);
});

test('hero removes the Spline credit and labels the email action Email me', () => {
  assert.doesNotMatch(heroApp, /Made with Spline|spline-credit/);
  assert.equal([...heroApp.matchAll(/Email me/g)].length, 2);
  assert.doesNotMatch(heroApp, /Email \{name\}/);
  assert.doesNotMatch(heroCss, /\.section-end/);
  assert.doesNotMatch(heroCss, /#reconstruction\s*\{[^}]*min-height/);
  assert.doesNotMatch(heroApp, /className="section-end"/);
});

test('site is fixed to dark and has no theme switch', () => {
  assert.match(layoutSource, /<html[^>]*data-theme=["']dark["']/);
  assert.doesNotMatch(layoutSource, /prefers-color-scheme|localStorage|getItem\(['"]theme/);
  assert.doesNotMatch(headerSource, /themeToggle|Switch to (?:dark|light) theme|localStorage/);
});

test('hero animations stop for reduced-motion preferences', () => {
  assert.match(heroCss, /@media\s*\(prefers-reduced-motion:\s*reduce\)[\s\S]*?animation:\s*none\s*!important/i);
});
