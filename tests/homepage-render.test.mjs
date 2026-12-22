import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';

const html = await readFile(new URL('../dist/index.html', import.meta.url), 'utf8');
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

test('built homepage excludes Resend product content and links', () => {
  assert.doesNotMatch(html, /resend\.com|<title>Resend|Email for developers|Get started|Documentation/);
});

test('Spline credit keeps readable contrast over the hero', () => {
  assert.doesNotMatch(heroCss, /\.spline-credit\{[^}]*color:#555[^}]*opacity:\.5/);
  assert.match(heroCss, /\.spline-credit\{[^}]*background:#000/);
});
