import test from 'node:test';
import assert from 'node:assert/strict';
import {
  selectHomepagePosts,
  selectHomepageProjects,
} from '../src/lib/homepage-content.mjs';

const date = (value) => new Date(`${value}T00:00:00Z`);

test('projects sort by end date and fall back to start date without mutating input', () => {
  const older = { id: 'older', data: { startDate: date('2024-01-01'), endDate: date('2024-06-01') } };
  const fallback = { id: 'fallback', data: { startDate: date('2025-01-01') } };
  const newest = { id: 'newest', data: { startDate: date('2024-02-01'), endDate: date('2026-12-11') } };
  const projects = [older, fallback, newest];

  const selected = selectHomepageProjects(projects);

  assert.deepEqual(selected.map(({ id }) => id), ['newest', 'fallback', 'older']);
  assert.deepEqual(projects, [older, fallback, newest]);
});

test('project and post selectors return only their requested number of entries', () => {
  const projects = Array.from({ length: 5 }, (_, index) => ({
    id: `project-${index}`,
    data: { startDate: date(`202${index}-01-01`), endDate: date(`202${index}-06-01`) },
  }));
  const posts = Array.from({ length: 3 }, (_, index) => ({
    id: `post-${index}`,
    data: { publishDate: date(`202${index}-01-01`) },
  }));

  assert.equal(selectHomepageProjects(projects).length, 4);
  assert.equal(selectHomepagePosts(posts).length, 2);
});

test('post selector sorts by publish date and handles empty collections', () => {
  const posts = [
    { id: 'older', data: { publishDate: date('2024-01-01') } },
    { id: 'newer', data: { publishDate: date('2025-01-01') } },
  ];

  assert.deepEqual(selectHomepagePosts(posts).map(({ id }) => id), ['newer', 'older']);
  assert.deepEqual(selectHomepageProjects([]), []);
  assert.deepEqual(selectHomepagePosts([]), []);
});
