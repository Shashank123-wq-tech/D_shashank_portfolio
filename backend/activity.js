import { createServer } from 'node:http';

// Only these six public projects can be requested. No login or API key needed.
export const repositories = new Map([
  ['grid-sentinel', 'Grid-Sentinel-System'],
  ['papeer', 'Research-Paper-Assistant'],
  ['ecommerce-chatbot', 'E-commerce-Chatbot'],
  ['localelive', 'Local-Live'],
  ['coding-assistant', 'AI-Coding-Assistant'],
  ['fraud-detection', 'Fraud-Detection-System-'],
]);
const owner = 'Shashank123-wq-tech';

async function latest(repo, request) {
  const path = owner + '/' + repo;
  const response = await request('https://api.github.com/repos/' + path + '/commits?per_page=1', {
    headers: { Accept: 'application/vnd.github+json', 'User-Agent': 'Shashank-Dixit-Portfolio' },
    signal: AbortSignal.timeout(18000),
  });
  if (!response.ok) throw Error('GitHub temporarily unavailable');
  const [commit] = await response.json();
  if (!/^[a-f0-9]{40}$/.test(commit?.sha)) throw Error('Invalid commit');
  return {
    date: new Date(commit.commit.committer.date).toISOString(),
    sha: commit.sha.slice(0, 7),
    url: 'https://github.com/' + path + '/commit/' + commit.sha,
  };
}

export function api(request = fetch) {
  const cache = new Map();
  async function activity(repo) {
    const current = cache.get(repo);
    if (current && current.until > Date.now()) return current.result;
    const entry = { until: Date.now() + 1800000 };
    // Share an in-flight request. Back off briefly after a failure.
    entry.result = latest(repo, request).catch(() => {
      entry.until = Date.now() + 120000;
      return null;
    });
    cache.set(repo, entry);
    return entry.result;
  }
  return createServer(async (req, res) => {
    const headers = {
      'Content-Type': 'application/json; charset=utf-8',
      'Access-Control-Allow-Origin': '*',
      'Cache-Control': 'no-store',
    };
    const send = (code, obj) => {
      res.writeHead(code, headers);
      res.end(JSON.stringify(obj));
    };
    if (req.method !== 'GET' && req.method !== 'HEAD') {
      headers.Allow = 'GET, HEAD';
      return send(405, { error: 'Read-only service' });
    }
    const path = req.url.split('?')[0];
    if (path === '/health' || path === '/') return send(200, { status: 'ok' });
    const slug = path.match(/^\/api\/activity\/([a-z-]+)$/)?.[1];
    if (!repositories.has(slug)) return send(404, { error: 'Project not found' });
    const item = await activity(repositories.get(slug));
    if (!item) return send(503, { error: 'Activity temporarily unavailable' });
    headers['Cache-Control'] = 'public, max-age=600';
    send(200, item);
  });
}
