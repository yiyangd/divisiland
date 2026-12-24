/* A stand-in for Supabase, for testing online accounts on this computer only:   node online/test-server.mjs 4187
 * Serves the game plus the few Auth and database calls cloud.js makes, following the rules of schema.sql.
 * Everything is in memory and is forgotten when it stops. POST /test/set changes how it behaves:
 *   { "down": true } answers like a paused project, { "ttl": 5 } makes logins expire after 5 seconds,
 *   { "off": true } switches accounts off, { "real": true } uses the real online-config.js: the real database!
 */
import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';

const PORT = Number(process.argv[2]) || 4187, ROOT = path.resolve(import.meta.dirname, '..');
const TYPES = { '.html': 'text/html', '.js': 'text/javascript', '.png': 'image/png', '.jpg': 'image/jpeg', '.svg': 'image/svg+xml', '.webp': 'image/webp' };
const users = new Map(), access = new Map(), refresh = new Map(), saves = new Map(), leaders = new Map(), log = [];
const opt = { down: false, ttl: 3600 };
const id = () => crypto.randomUUID();
const num = v => (typeof v === 'number' ? v : null);

function session(u) {
  const at = id(), rt = id();
  access.set(at, { uid: u.id, exp: Date.now() + opt.ttl * 1000 }); refresh.set(rt, u.id);
  return { access_token: at, refresh_token: rt, token_type: 'bearer', expires_in: opt.ttl, user: { id: u.id, email: u.email, user_metadata: { username: u.username } } };
}
const fail = (status, error_code, msg) => ({ status, body: { code: status, error_code, msg } });

function api(req, url, body) {
  const p = url.pathname, q = url.searchParams;
  if (req.headers.apikey !== 'test-key') return fail(401, 'no_api_key', 'No API key');
  const tok = access.get((req.headers.authorization || '').replace('Bearer ', ''));
  const uid = tok && tok.exp > Date.now() ? tok.uid : null, user = [...users.values()].find(u => u.id === uid);
  if (p === '/auth/v1/signup') {
    const key = body.email.split('@')[0];
    if (!/^[a-z0-9_]{3,16}@yiyangd\.github\.io$/.test(body.email) || key === 'admin') return fail(500, 'unexpected_failure', 'Database error saving new user');
    if (users.has(body.email)) return fail(422, 'user_already_exists', 'User already registered');
    const u = { id: id(), email: body.email, password: body.password, username: body.data.username };
    users.set(u.email, u);
    return { status: 200, body: session(u) };
  }
  if (p === '/auth/v1/token' && q.get('grant_type') === 'password') {
    const u = users.get(body.email);
    return u && u.password === body.password ? { status: 200, body: session(u) } : fail(400, 'invalid_credentials', 'Invalid login credentials');
  }
  if (p === '/auth/v1/token') {
    const u = [...users.values()].find(x => x.id === refresh.get(body.refresh_token));
    refresh.delete(body.refresh_token);                   // each one works once
    return u ? { status: 200, body: session(u) } : fail(400, 'refresh_token_not_found', 'Invalid Refresh Token');
  }
  if (!user) return { status: 401, body: { code: 'PGRST303', message: 'JWT expired' } };
  if (p === '/auth/v1/logout') return { status: 204 };
  if (p === '/auth/v1/user' && req.method === 'PUT') { user.password = body.password; return { status: 200, body: { id: uid } }; }
  if (p === '/rest/v1/saves') { const s = saves.get(uid); return { status: 200, body: s ? [q.get('select') === 'rev' ? { rev: s.rev } : s] : [] }; }
  if (p === '/rest/v1/leaders') return { status: 200, body: [...leaders.values()].sort((a, b) => b.score - a.score || b.acc - a.acc).slice(0, Number(q.get('limit'))) };
  if (p === '/rest/v1/rpc/push_save') {
    const s = saves.get(uid);
    if (s && s.rev !== body.p_rev) return { status: 200, body: { ok: false, rev: s.rev, save: s.save } };
    const next = { rev: s ? s.rev + 1 : 1, save: body.p_save };
    saves.set(uid, next);
    const h = Array.isArray(body.p_save['db.history']) ? body.p_save['db.history'] : [];
    const best = h.filter(m => num(m.score) >= 1 && num(m.score) <= 10000).sort((a, b) => b.score - a.score)[0];
    if (best) leaders.set(uid, { username: user.username, score: best.score, acc: num(best.acc) || 0, avg: num(best.avg) || 0, rival: best.rivalName || '', sec: best.sec || '', diff: best.diff || '', wins: h.filter(m => m.won === true).length, matches: h.length });
    else leaders.delete(uid);
    return { status: 200, body: { ok: true, rev: next.rev } };
  }
  if (p === '/rest/v1/rpc/delete_my_account') { users.delete(user.email); saves.delete(uid); leaders.delete(uid); return { status: 204 }; }
  return fail(404, 'not_found', 'Not found');
}

http.createServer(async (req, res) => {
  const url = new URL(req.url, 'http://x'), send = (status, body, type = 'application/json') => {
    res.writeHead(status, { 'Content-Type': type, 'Cache-Control': 'no-store' });
    res.end(body === undefined ? undefined : typeof body === 'string' || Buffer.isBuffer(body) ? body : JSON.stringify(body));
  };
  let text = ''; for await (const c of req) text += c;
  let body = {}; try { body = text ? JSON.parse(text) : {}; } catch (e) { /* not JSON */ }
  if (url.pathname === '/test/set') { Object.assign(opt, body); return send(200, opt); }
  if (url.pathname === '/test/state') return send(200, { users: [...users.values()].map(u => u.username), saves: Object.fromEntries([...saves].map(([k, s]) => [[...users.values()].find(u => u.id === k)?.username, s])), log: log.slice(-30) });
  if (url.pathname.startsWith('/auth/') || url.pathname.startsWith('/rest/')) {
    if (opt.down) return send(540, { message: 'Project paused' });
    const r = api(req, url, body);
    log.push(`${req.method} ${url.pathname}${url.search.slice(0, 40)} ${r.status}`);
    return send(r.status, r.body);
  }
  if (url.pathname === '/online-config.js' && !opt.real) return send(200, `window.DIVIS_ONLINE = { url: ${opt.off ? "''" : 'location.origin'}, key: 'test-key' };`, 'text/javascript');
  const file = path.join(ROOT, url.pathname === '/' ? 'index.html' : decodeURIComponent(url.pathname));
  if (!file.startsWith(ROOT + path.sep) || !fs.existsSync(file) || !fs.statSync(file).isFile()) return send(404, 'Not found', 'text/plain');
  send(200, fs.readFileSync(file), TYPES[path.extname(file)] || 'application/octet-stream');
}).listen(PORT, '127.0.0.1', () => console.log(`Divisland test server with stand-in accounts: http://localhost:${PORT}`));
