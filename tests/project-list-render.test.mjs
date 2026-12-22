import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';

const homeHtml = await readFile(new URL('../dist/index.html', import.meta.url), 'utf8');
const workHtml = await readFile(new URL('../dist/work/index.html', import.meta.url), 'utf8');
const component = await readFile(new URL('../src/components/ProjectRow.astro', import.meta.url), 'utf8');
const styles = await readFile(new URL('../src/styles/components.css', import.meta.url), 'utf8');

const expected = {
  home: [
    ['Ultimate Low Memory Killer Engine', '/work/lmk', 'https://github.com/fuckyoustan/Ultimate-Low-Memory-Killer-Engine'],
    ['Licking Thermal', '/work/licking', 'https://github.com/fuckyoustan/Licking-Thermal'],
    ['Ultimate Thermal Destroyer', '/work/destroy', 'https://github.com/fuckyoustan/Ultimate-Thermal-Destroyer'],
    ['Force DeepSleep', '/work/dipslip', 'https://github.com/fuckyoustan/Force-DeepSleep'],
  ],
  work: [
    ['Ultimate Low Memory Killer Engine', '/work/lmk', 'https://github.com/fuckyoustan/Ultimate-Low-Memory-Killer-Engine'],
    ['Force DeepSleep', '/work/dipslip', 'https://github.com/fuckyoustan/Force-DeepSleep'],
    ['Ultimate Thermal Destroyer', '/work/destroy', 'https://github.com/fuckyoustan/Ultimate-Thermal-Destroyer'],
    ['Acceleration N Utility (ANU)', '/work/anu', 'https://github.com/fuckyoustan/Acceleration-N-Utility'],
    ['Ultimate Rendering Optimization', '/work/render', 'https://github.com/fuckyoustan/Ultimate-Rendering-Optimization'],
    ['PingPimp', '/work/pingpimp', 'https://github.com/fuckyoustan/PingPimp'],
    ['Licking Thermal', '/work/licking', 'https://github.com/fuckyoustan/Licking-Thermal'],
  ],
};

function rowsIn(html) {
  const starts = [...html.matchAll(/<div class="index-row"/g)].map((match) => match.index);
  return starts.map((start, index) => html.slice(start, starts[index + 1] ?? html.length));
}

function rowTuple(row) {
  return [
    row.match(/class="row-title">([^<]+)</)?.[1],
    row.match(/class="row-link" href="([^"]+)"/)?.[1],
    row.match(/class="row-repo" href="([^"]+)"/)?.[1],
  ];
}

test('homepage and Work preserve each project list order and destinations', () => {
  assert.deepEqual(rowsIn(homeHtml).map(rowTuple), expected.home);
  assert.deepEqual(rowsIn(workHtml).map(rowTuple), expected.work);
});

test('every project row exposes separate, named detail and repository actions', () => {
  for (const row of [...rowsIn(homeHtml), ...rowsIn(workHtml)]) {
    assert.match(row, /class="row-detail-action"[^>]*>[\s\S]*?Read project details/);
    assert.match(row, /class="row-repo"[^>]*target="_blank" rel="noopener noreferrer" aria-label="Open the [^"]+ repository on GitHub"[^>]*>[\s\S]*?GitHub/);
    assert.match(row, /class="row-summary">[^<]+</);
  }
});

test('project actions remain present when project tags are omitted', () => {
  assert.match(component, /tags\.length\s*>\s*0\s*&&\s*<span class="row-tags"/);
  const rowMarkup = component.slice(component.indexOf('<a class="row-link"'), component.indexOf('</div>\n'));
  assert.match(rowMarkup, /row-detail-action/);
  assert.match(component, /class="row-repo"/);
});

test('project actions have responsive wrapping, 44px targets, and visible keyboard focus', () => {
  assert.match(styles, /\.row-detail-action,\s*\.row-repo\s*\{[^}]*min-height:\s*44px/s);
  assert.match(styles, /\.row-detail-action:focus-visible[^{]*\{[^}]*outline:/s);
  assert.match(styles, /\.row-repo:focus-visible[^{]*\{[^}]*outline:/s);
  assert.match(styles, /@media\s*\(max-width:\s*760px\)[\s\S]*?\.row-actions[\s\S]*?flex-wrap:\s*wrap/s);
});

test('the final mobile row-side rule keeps actions in the explicit single column', () => {
  const rowSideRules = [...styles.matchAll(/\.row-side\s*\{([^}]*)\}/g)].map((match) => match[1]);
  const finalRule = rowSideRules.at(-1);
  assert.ok(finalRule, 'row-side CSS rule exists');
  assert.match(finalRule, /grid-column:\s*1\s*;/);
});

test('detail action accessible names contain their visible label', () => {
  for (const row of [...rowsIn(homeHtml), ...rowsIn(workHtml)]) {
    assert.match(row, /class="row-detail-action"[^>]*aria-label="Read project details: [^"]+"/);
  }
});

test('project actions provide a distinct pressed state', () => {
  assert.match(styles, /\.row-detail-action:active,\s*\.row-repo:active\s*\{[^}]*background:/s);
});
