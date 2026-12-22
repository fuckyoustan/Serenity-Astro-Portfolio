import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';

const routes = [
  ['/work/', /Modules in production/],
  ['/work/render/', /Render/],
  ['/writing/', /Engineering notes/],
  ['/writing/rooting-explained/', /Rooting explained/],
  ['/about/', /A developer who works below the interface/],
  ['/contact/', /Write to Stan/],
  ['/404.html', /Page not found/],
];
const redirects = ['/projects/', '/projects/render/', '/blog/', '/blog/rooting-explained/'];

test('every secondary route is rendered with the fixed dark site shell', async () => {
  for (const [route, expectedContent] of routes) {
    const file = route === '/404.html'
      ? new URL('../dist/404.html', import.meta.url)
      : new URL(`../dist${route}index.html`, import.meta.url);
    const html = await readFile(file, 'utf8');
    assert.match(html, /<html lang="en" data-theme="dark">/, `${route} must be dark before first paint`);
    if (expectedContent) assert.ok(expectedContent.test(html), `${route} must preserve its page content`);
    if (route === '/contact/') assert.ok(html.includes('mailto:fckyoustan666@gmail.com'), 'contact must retain the email destination');
    assert.doesNotMatch(html, /id="themeToggle"|Switch to (?:dark|light) theme/);
  }
});

test('legacy routes remain direct redirects to their canonical pages', async () => {
  for (const route of redirects) {
    const html = await readFile(new URL(`../dist${route}index.html`, import.meta.url), 'utf8');
    assert.match(html, /<meta http-equiv="refresh"/i, `${route} must remain a redirect page`);
    assert.match(html, /url=\/(?:work|writing)/i, `${route} must point to its canonical route`);
  }
});

test('shared secondary-page styles use the approved editorial dark system', async () => {
  const globals = await readFile(new URL('../src/styles/globals.css', import.meta.url), 'utf8');
  const components = await readFile(new URL('../src/styles/components.css', import.meta.url), 'utf8');

  assert.ok(/--font-display:\s*Domaine,\s*Georgia,\s*serif/.test(globals));
  assert.ok(/--font-body:\s*Inter,\s*Arial,\s*sans-serif/.test(globals));
  assert.ok(/--md-sys-color-background:\s*#000000/.test(globals));
  assert.ok(/\.article\s*\{[^}]*color:\s*#ededed/s.test(components));
  assert.ok(/\.index-row\s*\+\s*\.index-row,\s*\.post-row\s*\+\s*\.post-row,[\s\S]*?border-color:\s*#383838/.test(components));
});
