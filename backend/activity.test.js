import test from 'node:test';
import assert from 'node:assert/strict';
import { api, repositories } from './activity.js';

async function setup(t, request) {
  const app = api(request);
  await new Promise((ok) => app.listen(0, '127.0.0.1', ok));
  t.after(() => app.close());
  return (path, options) => fetch('http://127.0.0.1:' + app.address().port + path, options);
}
test('Health and unsupported routes do not call GitHub', async (t) => {
  let calls = 0;
  const get = await setup(t, () => calls++);
  assert.equal((await get('/health')).status, 200);
  assert.equal((await get('/api/activity/unknown')).status, 404);
  assert.equal((await get('/api/activity/papeer', { method: 'POST' })).status, 405);
  assert.equal(calls, 0);
});
test('All six activity routes return a public commit reference and share requests', async (t) => {
  let calls = 0;
  const get = await setup(t, async (url) => {
    calls++;
    assert.ok(url.startsWith('https://api.github.com/repos/Shashank123-wq-tech/'));
    return Response.json([
      { sha: 'a'.repeat(40), commit: { committer: { date: '2026-11-01T00:00:00Z' } } },
    ]);
  });
  for (const [slug, repo] of repositories) {
    const [one, two] = await Promise.all([get('/api/activity/' + slug), get('/api/activity/' + slug)]);
    assert.equal(one.status, 200);
    assert.equal(one.headers.get('access-control-allow-origin'), '*');
    const result = await one.json();
    assert.deepEqual(result, await two.json());
    assert.ok(result.url.includes('/' + repo + '/commit/'));
    assert.equal(result.sha, 'aaaaaaa');
  }
  assert.equal(calls, 6);
});
test('GitHub failures return a temporary error and are cached', async (t) => {
  let calls = 0;
  const get = await setup(t, async () => {
    calls++;
    throw Error();
  });
  for (let i = 0; i < 2; i++) assert.equal((await get('/api/activity/papeer')).status, 503);
  assert.equal(calls, 1);
});
