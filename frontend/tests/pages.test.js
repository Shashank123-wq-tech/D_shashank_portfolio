import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { projects, github, linkedin, email } from '../src/projects.js';

const read = (path) => readFileSync('dist/' + path, 'utf8');
test('Home contains six projects, section anchors, contacts and a local PDF', () => {
  const html = read('index.html');
  assert.equal(projects.length, 6);
  for (const id of ['about', 'skills', 'projects', 'approach', 'journey', 'achievements', 'contact']) {
    assert.ok(html.includes('id="' + id + '"'));
  }
  for (const contact of [github, linkedin, email]) assert.ok(html.includes(contact));
  assert.ok(read('Shashank-Dixit-Resume.pdf').startsWith('%PDF-'));
  assert.equal(new Set(projects.map((p) => p.slug)).size, 6);
});
for (const p of projects) {
  test(p.name + ' includes STAR, sources, architecture, demo and navigation', () => {
    const url = 'projects/' + p.slug + '/';
    assert.ok(read('index.html').includes('href="/' + url + '"'));
    const detail = read(url + 'index.html');
    for (const title of ['Situation', 'Task', 'Action', 'Result'])
      assert.ok(detail.includes('<dt>' + title + '</dt>'));
    assert.ok(detail.includes('System architecture'));
    assert.ok(detail.includes('href="' + p.live + '"'));
    assert.ok(detail.includes('href="' + github + '/' + p.repo + '"'));
    assert.ok(detail.includes('Next project'));
    for (const [, path] of p.sources) assert.ok(detail.includes('/blob/' + p.revision + '/' + path));
    assert.ok(read(p.slug + '.svg').includes('<svg'));
    assert.equal(detail.includes('id="activity"'), Boolean(process.env.PORTFOLIO_API_URL?.trim()));
  });
}
