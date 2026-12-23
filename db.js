/* Divisland player database, kept on this device (in the browser's localStorage, so it works offline and on GitHub Pages).
 *
 * Every player has a profile with their own save, match history and prize log:
 *   amc8arena.db                   { v, current, players: [{ id, created }] }   the list of players on this device
 *   amc8arena.p.<id>.<key>         that player's save: the same keys game.js used before profiles (name, coins, skins, beaten, …)
 *   amc8arena.p.<id>.db.history    their matches, newest first (at most HISTORY_MAX)
 *   amc8arena.p.<id>.db.events     prizes collected outside a match (skins bought with coins), newest first
 *   amc8arena.<zh|mute|gfx|board>  shared by everyone on this device; the leaderboard compares all players
 *
 * The first time this runs, the save that was already here becomes the first player, and the old leaderboard
 * (it kept only the best 30 matches) becomes that player's history. The old keys are left as they were, as a backup.
 *
 * Load this before game.js: game.js reads and writes its save through DivisDB.key().
 */
(() => {
  'use strict';
  const P = 'amc8arena.';
  const META = P + 'db';
  const SHARED = new Set(['zh', 'mute', 'gfx', 'board']);   // settings and the leaderboard are per device, not per player
  const HISTORY_MAX = 300, EVENTS_MAX = 200;
  const SAFE_KEY = /^[A-Za-z0-9_.\-]{1,64}$/;

  let ls = null;
  try { ls = window.localStorage; ls.getItem(META); } catch (e) { ls = null; }   // private mode: nothing is kept

  const read = (k, fb) => { try { const v = ls && ls.getItem(k); return v == null ? fb : JSON.parse(v); } catch (e) { return fb; } };
  const write = (k, v) => { try { if (ls) ls.setItem(k, JSON.stringify(v)); return true; } catch (e) { return false; } };
  const allKeys = () => { const out = []; if (ls) for (let i = 0; i < ls.length; i++) out.push(ls.key(i)); return out; };
  const pKey = (id, k) => `${P}p.${id}.${k}`;
  const newId = () => 'p' + Date.now().toString(36) + Math.random().toString(36).slice(2, 6);

  let meta = read(META, null);
  if (!meta || !Array.isArray(meta.players) || !meta.players.length) migrate();
  if (!meta.players.some(p => p.id === meta.current)) { meta.current = meta.players[0].id; saveMeta(); }

  function saveMeta() { write(META, meta); }

  // First run: the save already on this device becomes player 1.
  function migrate() {
    const id = newId();
    const old = allKeys().filter(k => k.startsWith(P) && !k.startsWith(P + 'p.') && k !== META && !SHARED.has(k.slice(P.length)));
    for (const k of old) { try { ls.setItem(pKey(id, k.slice(P.length)), ls.getItem(k)); } catch (e) { /* full */ } }
    const me = String(read(P + 'name', '') || 'Player').toLowerCase();
    const board = read(P + 'board', []);
    const history = (Array.isArray(board) ? board : [])
      .filter(e => e && typeof e === 'object' && String(e.name || 'Player').toLowerCase() === me)
      .map(e => ({ t: +e.date || 0, rivalName: e.rival, sec: e.sec, diff: e.diff, mode: 'classic', won: !!e.won,
        rounds: e.rounds, score: +e.score || 0, acc: +e.acc || 0, avg: +e.avg || 0, imported: true }))
      .sort((a, b) => b.t - a.t);
    write(pKey(id, 'db.history'), history);
    const dates = history.map(h => h.t).filter(Boolean);
    meta = { v: 1, current: id, players: [{ id, created: dates.length ? Math.min(...dates) : Date.now() }] };
    saveMeta();
  }

  const has = id => meta.players.some(p => p.id === id);
  const get = (k, fb, id = meta.current) => read(pKey(id, k), fb);
  // (only real records: an imported save file could hold anything)
  const records = v => (Array.isArray(v) ? v.filter(x => x && typeof x === 'object' && !Array.isArray(x)) : []);
  const history = (id = meta.current) => records(read(pKey(id, 'db.history'), []));
  const events = (id = meta.current) => records(read(pKey(id, 'db.events'), []));

  // Newest first. If the browser's storage is full, keep the newest half and try again.
  function prepend(id, k, item, max) {
    let list = [item].concat(records(read(pKey(id, k), []))).slice(0, max);
    while (!write(pKey(id, k), list) && list.length > 1) list = list.slice(0, Math.ceil(list.length / 2));
  }

  function summary(p) {
    const h = history(p.id);
    return {
      id: p.id, created: p.created, current: p.id === meta.current,
      name: get('name', '', p.id) || 'Player', skin: get('skin', 'cobalt', p.id), coins: Math.max(0, Math.floor(Number(get('coins', 0, p.id))) || 0),
      matches: h.length, wins: h.filter(m => m.won).length, last: h.length ? h[0].t : 0,
    };
  }

  function create(name) {
    const id = newId();
    write(pKey(id, 'name'), String(name || '').trim().slice(0, 16));
    write(pKey(id, 'beatenHard'), []);   // a new player starts with no Hard wins (game.js would otherwise read them off the shared leaderboard)
    write(pKey(id, 'db.history'), []);
    meta.players.push({ id, created: Date.now() });
    saveMeta();
    return id;
  }

  function remove(id) {
    if (!has(id) || meta.players.length < 2) return false;
    for (const k of allKeys()) if (k.startsWith(`${P}p.${id}.`)) ls.removeItem(k);
    meta.players = meta.players.filter(p => p.id !== id);
    if (meta.current === id) meta.current = meta.players[0].id;
    saveMeta();
    return true;
  }

  function exportPlayer(id = meta.current) {
    const save = {};
    const pre = `${P}p.${id}.`;
    for (const k of allKeys()) if (k.startsWith(pre)) save[k.slice(pre.length)] = read(k, null);
    const p = meta.players.find(x => x.id === id) || { id, created: Date.now() };
    return { app: 'divisland', kind: 'player', v: 1, exported: new Date().toISOString(), player: { id: p.id, created: p.created }, save };
  }

  // Adds the player from a save file. A file of a player who is already here replaces them (the caller asks first).
  function importPlayer(data) {
    if (!data || data.app !== 'divisland' || data.kind !== 'player' || !data.save || typeof data.save !== 'object') throw new Error('This is not a Divisland save file.');
    const entries = Object.entries(data.save).filter(([k]) => SAFE_KEY.test(k) && !SHARED.has(k));
    if (!entries.length || entries.length > 500) throw new Error('This save file is empty or damaged.');
    const id = data.player && SAFE_KEY.test(String(data.player.id)) ? String(data.player.id) : newId();
    const replaced = has(id);
    if (replaced) for (const k of allKeys()) if (k.startsWith(`${P}p.${id}.`)) ls.removeItem(k);
    for (const [k, v] of entries) if (!write(pKey(id, k), v)) throw new Error('There is not enough space on this device to import it.');
    if (!replaced) meta.players.push({ id, created: +(data.player && data.player.created) || Date.now() });
    saveMeta();
    return { id, replaced };
  }

  window.DivisDB = {
    // game.js: the localStorage key for one of its save keys, inside the current player's profile
    key: k => (SHARED.has(k) ? P + k : pKey(meta.current, k)),
    current: () => meta.current,
    has,
    players: () => meta.players.map(summary),
    player: (id = meta.current) => summary(meta.players.find(p => p.id === id) || meta.players[0]),
    get, history, events,
    addMatch: rec => prepend(meta.current, 'db.history', rec, HISTORY_MAX),
    addEvent: ev => prepend(meta.current, 'db.events', Object.assign({ t: Date.now() }, ev), EVENTS_MAX),
    create,
    switchTo(id) { if (!has(id)) return false; meta.current = id; saveMeta(); return true; },
    remove, exportPlayer, importPlayer,
  };
})();
