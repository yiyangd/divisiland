/* Divisland online accounts: log in with a username and password, and the player's save follows them to any computer.
 * Load last. Does nothing until online-config.js has a Supabase project (the database is online/schema.sql).
 *
 * Everyone needs an account to play: while nobody is logged in, the login screen covers the game (see gate()).
 * Someone who is already logged in can keep playing without internet.
 *
 * How it fits with db.js: an account is linked to one player on this device, and the game always plays from the
 * local copy, so it keeps working offline. Changes are sent a moment after they happen. Every save online has a
 * version number: when another device has saved in between, the two saves are combined (see merge()).
 * New online data is only put into the local save in the lobby, followed by a reload, because game.js keeps the
 * save in memory while it runs.
 */
(() => {
  'use strict';
  const CFG = window.DIVIS_ONLINE || {}, DB = window.DivisDB, G = window.DivisGame;
  if (!CFG.url || !CFG.key || !DB || !G) return;
  const URL_ = String(CFG.url).replace(/\/+$/, '');
  const MAIL = '@yiyangd.github.io';               // Supabase wants an email; this address receives no mail (see schema.sql)
  const $ = id => document.getElementById(id);
  const esc = s => String(s == null ? '' : s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const num = v => (Number.isFinite(+v) ? +v : 0);
  const arr = v => (Array.isArray(v) ? v : []);

  // ------------------------------------------------------------------ talking to Supabase
  class NetError extends Error {}                  // no connection, or the project is paused: try again later
  class LoginError extends Error {}                // this device has to log in again

  async function call(path, { method = 'GET', body, token } = {}) {
    const headers = { apikey: CFG.key };
    if (token) headers.Authorization = 'Bearer ' + token;
    if (body !== undefined) headers['Content-Type'] = 'application/json';
    const stop = new AbortController(), timer = setTimeout(() => stop.abort(), 15000);
    let res, data = null;
    try {
      res = await fetch(URL_ + path, { method, headers, body: body === undefined ? undefined : JSON.stringify(body), signal: stop.signal, cache: 'no-store' });
      const text = await res.text();
      try { data = text ? JSON.parse(text) : null; } catch (e) { data = null; }
    } catch (e) { throw new NetError('No connection to the online save right now.'); } finally { clearTimeout(timer); }
    if (res.ok) return data;
    const code = String((data && (data.error_code || data.code)) || ''), msg = String((data && (data.msg || data.message || data.error_description)) || '');
    if (res.status >= 500 && !/saving new user|divisland/i.test(msg)) throw new NetError('The online save is not answering right now.');
    const err = new Error(msg || `Error ${res.status}`);
    err.status = res.status; err.code = code;
    throw err;
  }

  // A valid access token for a player's account. They last an hour; the refresh token gets the next one.
  const locks = navigator.locks ? (name, fn) => navigator.locks.request(name, fn) : (name, fn) => fn();
  const keep = (id, r, extra) => DB.setAuth(id, Object.assign({ at: r.access_token, rt: r.refresh_token, exp: Date.now() + num(r.expires_in) * 1000 }, extra));
  async function tokenFor(id, force) {
    const before = DB.auth(id);
    if (!before || before.expired) throw new LoginError('Please log in again.');
    if (!force && before.exp - 60000 > Date.now()) return before.at;
    return locks('divis-auth-' + id, async () => {
      const a = DB.auth(id);                       // another tab may have just done it
      if (!a || a.expired) throw new LoginError('Please log in again.');
      if (a.at !== before.at && a.exp - 60000 > Date.now()) return a.at;
      let r;
      try { r = await call('/auth/v1/token?grant_type=refresh_token', { method: 'POST', body: { refresh_token: a.rt } }); }
      catch (e) {
        if (e instanceof NetError || e.status === 429) throw e instanceof NetError ? e : new NetError('Busy, trying again soon.');
        DB.setAuth(id, Object.assign({}, a, { expired: true }));
        throw new LoginError('Please log in again.');
      }
      keep(id, r);
      return r.access_token;
    });
  }
  async function asPlayer(id, path, opts) {
    try { return await call(path, Object.assign({}, opts, { token: await tokenFor(id) })); }
    catch (e) {
      if (e.status !== 401) throw e;
      return call(path, Object.assign({}, opts, { token: await tokenFor(id, true) }));
    }
  }
  const rpc = (id, fn, body) => asPlayer(id, '/rest/v1/rpc/' + fn, { method: 'POST', body: body || {} });

  // ------------------------------------------------------------------ combining two saves
  const LISTS = new Set(['skins', 'beaten', 'beatenHard']), FLAGS = new Set(['secret', 'poo']);
  const same = (a, b) => JSON.stringify(a) === JSON.stringify(b);
  const small = save => { const o = Object.assign({}, save); delete o['db.history']; delete o['db.events']; return o; };
  function joinRecords(a, b, key, max) {
    const seen = new Set();
    return arr(a).concat(arr(b)).filter(r => r && typeof r === 'object' && !Array.isArray(r)).filter(r => { const k = key(r); if (seen.has(k)) return false; seen.add(k); return true; })
      .sort((x, y) => num(y.t) - num(x.t)).slice(0, max);
  }
  // base = what this device and the online save last agreed on. Both sides' changes since then are kept:
  // coins earned or spent on either side are added up, collections are joined, and any other value comes from the side that changed it.
  function merge(base, mine, theirs) {
    const out = {};
    base = base || {};
    for (const k of new Set([...Object.keys(theirs), ...Object.keys(mine)])) {
      const m = mine[k], t = theirs[k], b = base[k];
      if (k === 'db.history') out[k] = joinRecords(m, t, r => [r.t, r.rival || r.rivalName, r.score].join('|'), DB.HISTORY_MAX);
      else if (k === 'db.events') out[k] = joinRecords(m, t, r => [r.t, r.k, r.id].join('|'), DB.EVENTS_MAX);
      else if (k === 'coins') out[k] = Math.max(0, Math.floor(num(t) + num(m) - num(b)));
      else if (LISTS.has(k)) out[k] = [...new Set([...arr(t), ...arr(m)])];
      else if (FLAGS.has(k)) out[k] = !!(m || t);
      else out[k] = same(m, b) || m === undefined ? t : m;
      if (out[k] === undefined) out[k] = m;
      if (out[k] === undefined) delete out[k];
    }
    return out;
  }

  // ------------------------------------------------------------------ keeping the online save up to date
  let state = 'idle', busy = null, again = false, timer = 0;
  const inLobby = () => G.mode() === 'lobby';
  const signedIn = (id = DB.current()) => { const a = DB.auth(id); return !!(DB.acct(id) && a && !a.expired); };
  function setState(s) { state = s; renderButton(); if (s === 'login' && inLobby()) gate(); }   // never in the middle of a match

  function sync() {
    if (busy) { again = true; return busy; }
    busy = run().finally(() => { busy = null; if (again) { again = false; soon(300); } });
    return busy;
  }
  async function run() {
    const id = DB.current(), a = DB.acct(id);
    if (!a) { setState('idle'); return; }
    if (!signedIn(id)) { setState('login'); return; }
    try {
      const seen = DB.dirty(id);
      let remote;
      if (seen || !a.rev) {
        setState('saving');
        const snap = DB.snapshot(id);
        const r = await rpc(id, 'push_save', { p_save: snap, p_rev: num(a.rev) });
        if (r && r.ok) {
          DB.setAcct(id, Object.assign({}, a, { rev: r.rev, base: small(snap) }));
          DB.clean(id, seen);
          setState(DB.dirty(id) ? 'saving' : 'saved');
          if (DB.dirty(id)) soon(1500);
          loadBoard();
          return;
        }
        remote = r;
      } else {
        const head = arr(await asPlayer(id, '/rest/v1/saves?select=rev'))[0];
        if (!head) { DB.setAcct(id, Object.assign({}, a, { rev: 0 })); DB.markDirty(id); again = true; return; }   // nothing online (any more): send ours
        if (num(head.rev) === num(a.rev)) { setState('saved'); return; }
        remote = arr(await asPlayer(id, '/rest/v1/saves?select=rev,save'))[0];
      }
      if (!remote || !remote.save || typeof remote.save !== 'object') throw new NetError('The online save could not be read.');
      // Another device has saved since. Bring it in when the player is in the lobby.
      if (!inLobby() || DB.current() !== id) { setState('waiting'); return; }
      const mineChanged = DB.dirty(id) > 0;
      const next = mineChanged ? merge(a.base, DB.snapshot(id), remote.save) : remote.save;
      if (!DB.applySave(id, next)) { setState('full'); return; }
      DB.setAcct(id, Object.assign({}, a, { rev: remote.rev, base: small(remote.save) }));
      if (!mineChanged) DB.clean(id, DB.dirty(id));       // otherwise the combined save is sent after the reload
      location.reload();
    } catch (e) {
      if (e instanceof LoginError) setState('login');
      else if (e instanceof NetError) setState('offline');
      else { console.warn('Divisland online save:', e.message); setState('offline'); }
    }
  }
  function soon(ms) {
    clearTimeout(timer);
    timer = setTimeout(() => { if (G.mode() === 'fight' || G.mode() === 'clash') soon(2000); else sync(); }, ms);
  }
  DB.onChange(() => { if (signedIn()) { if (state === 'saved') setState('saving'); soon(1500); } });
  window.addEventListener('online', () => soon(200));
  document.addEventListener('visibilitychange', () => { if (!document.hidden || DB.dirty()) soon(document.hidden ? 0 : 500); });
  let ticks = 0;
  setInterval(() => {
    ticks++;
    if (!signedIn() && inLobby()) gate();
    if (!signedIn() || busy) return;
    if (state === 'waiting' && inLobby()) sync();
    else if (state === 'offline' && ticks % 6 === 0 && !document.hidden) soon(0);   // try again every 30 s
  }, 5000);

  // ------------------------------------------------------------------ accounts
  const NAME = /^[A-Za-z0-9_]{3,16}$/;
  function explain(e, signup) {
    if (e instanceof NetError) return 'Could not reach the online accounts. Check your internet and try again.';
    if (/already|exists/i.test(e.code + e.message)) return 'That username is taken. Try another one.';
    if (/not_confirmed|not confirmed/i.test(e.code + e.message)) return 'Accounts are not fully set up yet ("Confirm email" is still on in Supabase).';
    if (/weak_password/i.test(e.code) || (signup && /password/i.test(e.message))) return 'That password is too easy to guess. Make it longer.';
    if (/signup_disabled|signups not allowed/i.test(e.code + e.message)) return 'New accounts are turned off right now.';
    if (/saving new user|divisland/i.test(e.message)) return 'That username is not allowed. Try another one.';
    if (e.status === 429 || /rate limit/i.test(e.message)) return 'Too many tries. Wait a few minutes and try again.';
    if (e.status === 400 && !signup) return 'Wrong username or password.';
    return 'That did not work. Try again in a moment.';
  }
  const signInCall = (name, password) => call('/auth/v1/token?grant_type=password', { method: 'POST', body: { email: name.toLowerCase() + MAIL, password } });

  // A player nobody has used yet: every computer that is new to the game starts with one.
  const unused = p => !p.account && !p.coins && !p.matches && ['Player', 'Guest'].includes(p.name)
    && Object.keys(DB.snapshot(p.id)).every(k => ['beatenHard', 'db.history', 'name', 'reward'].includes(k));

  // Puts the account on this device: links the current player to it (adopt), or adds it as a new player here.
  async function attach(r, username, adopt) {
    const uid = r.user && r.user.id;
    if (!r.access_token || !uid) { const e = new Error('Email not confirmed'); e.code = 'email_not_confirmed'; throw e; }
    let id = DB.byAccount(uid);
    if (!id) {
      const online = arr(await call('/rest/v1/saves?select=rev,save', { token: r.access_token }))[0];
      const local = DB.player();
      if (online && online.save && typeof online.save === 'object') {
        id = DB.create(username);
        if (!DB.applySave(id, online.save)) { DB.remove(id); throw new Error('This browser has no space left for another player.'); }
        DB.setAcct(id, { uid, username, rev: online.rev, base: small(online.save) });
      } else {
        const has = !local.account && (local.coins > 0 || local.matches > 0);
        const take = has && (adopt === null ? confirm(`Your account is empty. Put ${local.name}'s coins, skins and history from this device into it?`) : adopt);
        const blank = !local.account && !has;       // a player with nothing yet simply becomes the account
        id = take || blank ? local.id : DB.create(username);
        if (blank && ['Player', 'Guest'].includes(local.name)) DB.applySave(id, Object.assign(DB.snapshot(id), { name: username }));
        DB.setAcct(id, { uid, username, rev: 0, base: {} });
        DB.markDirty(id);
      }
    }
    keep(id, r);
    if (!DB.auth(id)) { const e = new Error('no storage'); e.friendly = 'This browser does not let the game save anything, so it can\'t keep you logged in. Try a normal (not private) window.'; throw e; }
    DB.switchTo(id);
    for (const p of DB.players()) if (p.id !== id && unused(p)) DB.remove(p.id);      // don't leave blank players in the list next to the account
    try { sessionStorage.setItem('amc8arena.picked', '1'); } catch (e) { /* ignore */ }
    location.reload();
  }

  async function logOut() {
    const id = DB.current();
    if (DB.dirty(id) && signedIn(id)) { await Promise.race([sync(), new Promise(ok => setTimeout(ok, 6000))]); }
    if (DB.dirty(id) && !confirm('Your latest changes are not saved online yet. They stay on this device and go online the next time you log in here. Log out anyway?')) return;
    const a = DB.auth(id);
    if (a && !a.expired) call('/auth/v1/logout?scope=local', { method: 'POST', token: a.at }).catch(() => { /* the login below is forgotten anyway */ });
    DB.setAuth(id, null);
    setTimeout(() => location.reload(), 150);        // the login screen opens
  }

  // ------------------------------------------------------------------ screens
  const css = document.createElement('style');
  css.textContent = `
  .ac-btn { padding: 7px 12px; }
  .ac-btn.warn { border-color: #a16207; color: #fde68a; }
  #ov-account { z-index: 8; }
  #ov-account.gate { background: rgba(5, 8, 18, .93); }
  .ac-here { display: grid; gap: 8px; margin-top: 16px; padding-top: 14px; border-top: 1px solid var(--line); }
  .ac-here[hidden] { display: none; }
  .ac-here .btn { text-align: left; }
  .ac-here small { color: var(--muted); }
  .ac-form { display: grid; gap: 4px; margin-top: 12px; }
  .ac-form label.f { font-weight: 700; font-size: 14px; margin-top: 8px; }
  .ac-form input[type=password] { width: 100%; padding: 10px 12px; border-radius: 10px; border: 1px solid var(--line); background: var(--panel2); }
  .ac-form .tip { font-size: 13px; color: var(--muted); }
  .ac-check { display: flex; gap: 10px; align-items: flex-start; margin-top: 12px; padding: 10px 12px; border: 1px solid var(--line); border-radius: 12px; background: var(--panel2); cursor: pointer; }
  .ac-check input { width: 18px; height: 18px; margin-top: 2px; flex: none; }
  .ac-msg { min-height: 22px; margin-top: 10px; font-size: 14px; }
  .ac-msg.bad { color: var(--bad); } .ac-msg.good { color: var(--good); }
  .ac-tabs { display: grid; grid-template-columns: 1fr 1fr; gap: 8px; margin-top: 14px; }
  .ac-tabs .btn[aria-pressed="true"] { border-color: var(--accent); background: #13224a; }
  #ac-danger summary { cursor: pointer; color: var(--muted); font-size: 14px; }`;
  document.head.appendChild(css);

  document.body.insertAdjacentHTML('beforeend', `
  <section class="ov" id="ov-account" hidden aria-labelledby="ac-title">
    <div class="card" style="width:min(460px,100%)">
      <div class="row between"><h2 id="ac-title">Online account</h2><button type="button" class="btn" data-ac="close" id="ac-close">Close</button></div>
      <div id="ac-out">
        <p class="muted" id="ac-intro" style="margin:6px 0 0"></p>
        <div class="ac-tabs" role="group" aria-label="Log in or create an account">
          <button type="button" class="btn" data-ac="tab-login">Log in</button>
          <button type="button" class="btn" data-ac="tab-signup">Create account</button>
        </div>
        <form class="ac-form" id="ac-form">
          <label class="f" for="ac-name">Username</label>
          <input type="text" id="ac-name" name="username" maxlength="16" autocomplete="username" autocapitalize="none" spellcheck="false">
          <div class="tip" data-signup>3–16 letters, numbers or _. Other players can see it, so <b>don't use your real name</b>.</div>
          <label class="f" for="ac-pass">Password</label>
          <input type="password" id="ac-pass" name="password" maxlength="72">
          <div class="tip" data-signup>At least 8 characters. Write it down: there is no email to reset it. Don't reuse a password from somewhere else.</div>
          <label class="f" for="ac-pass2" data-signup>Password again</label>
          <input type="password" id="ac-pass2" maxlength="72" autocomplete="new-password" data-signup>
          <label class="ac-check" id="ac-adopt-row" data-signup><input type="checkbox" id="ac-adopt" checked><span id="ac-adopt-text"></span></label>
          <button type="submit" class="btn primary big" id="ac-go"></button>
          <div class="tip" id="ac-forgot">Forgot your password? Ask the person who runs this game to set a new one.</div>
        </form>
        <div id="ac-lost" style="margin-top:14px"><button type="button" class="btn" data-ac="unlink">I can't log in: put this game into a new account</button></div>
        <div class="ac-here" id="ac-here" hidden></div>
      </div>
      <div id="ac-in" hidden>
        <p style="margin:10px 0 0">Logged in as <b id="ac-user"></b></p>
        <p class="muted" id="ac-state" role="status" style="margin:4px 0 0"></p>
        <p class="muted" style="margin:10px 0 0;font-size:13.5px">You stay logged in on this device. On a computer you share, log out when you finish.</p>
        <div class="row" style="margin-top:12px"><button type="button" class="btn primary" data-ac="logout">Log out</button><button type="button" class="btn" data-ac="now">Save online now</button></div>
        <details id="ac-danger" style="margin-top:18px"><summary>Change password or delete account</summary>
          <form class="ac-form" id="ac-manage">
            <input type="text" id="ac-manage-name" autocomplete="username" hidden>
            <label class="f" for="ac-old">Current password</label><input type="password" id="ac-old" maxlength="72" autocomplete="current-password">
            <label class="f" for="ac-new">New password (at least 8 characters)</label><input type="password" id="ac-new" maxlength="72" autocomplete="new-password">
            <div class="row" style="margin-top:12px"><button type="submit" class="btn">Change password</button><button type="button" class="btn danger" data-ac="delete">Delete online account…</button></div>
          </form>
        </details>
      </div>
      <div class="ac-msg" id="ac-msg" role="status"></div>
    </div>
  </section>`);

  const wrap = document.querySelector('.pl-right');
  if (wrap) wrap.insertAdjacentHTML('afterbegin', '<button type="button" class="btn ac-btn" id="ac-btn" data-ac="open"></button>');
  const boardLabel = $('lobby-board') && $('lobby-board').previousElementSibling;
  if (boardLabel) boardLabel.insertAdjacentHTML('beforebegin', '<div class="lbl">Leaderboard · online</div><div id="online-board"></div>');

  const STATES = {
    idle: ['', ''], saving: ['saving…', 'Saving online…'], saved: ['saved', 'Everything is saved online.'],
    waiting: ['saved elsewhere', 'You also played on another computer. Both games are combined when you are back in the lobby.'],
    offline: ['not online', 'No connection right now. Keep playing: it is saved on this device and goes online later.'],
    login: ['log in again', 'Please log in again. Your game is safe on this device.'],
    full: ['browser full', 'This browser has no space left, so the newer online save could not be loaded.'],
  };
  function renderButton() {
    const a = DB.acct(), b = $('ac-btn'), s = STATES[state] || STATES.idle;
    if (b) {
      b.textContent = a ? `☁ ${a.username}${s[0] ? ' · ' + s[0] : ''}` : '☁ Log in';
      b.classList.toggle('warn', !!a && ['offline', 'login', 'full'].includes(state));
    }
    $('ac-state').textContent = s[1];
  }

  let tab = 'login', opener = null;
  let gated = false, adding = false;               // gated: nobody is logged in; adding: someone is, and another player logs in too
  const say = (text, kind) => { const m = $('ac-msg'); m.textContent = text || ''; m.className = 'ac-msg' + (kind ? ' ' + kind : ''); };
  function renderAccount() {
    const a = DB.acct(), inside = !!a && signedIn() && !adding, p = DB.player(), signup = tab === 'signup';
    $('ac-title').textContent = gated ? 'Log in to play' : adding ? 'Add another player' : 'Online account';
    $('ac-intro').textContent = gated ? 'Everyone who plays Divisland needs an account. It keeps your coins, skins, prizes and history on any computer.'
      : 'Each player has their own account. After this, switch between players with the player button in the lobby.';
    $('ac-close').hidden = gated;
    $('ac-in').hidden = !inside; $('ac-out').hidden = inside;
    if (inside) { $('ac-user').textContent = a.username; $('ac-manage-name').value = a.username; }
    for (const el of document.querySelectorAll('#ac-out [data-signup]')) el.hidden = !signup;
    const has = !p.account && (p.coins > 0 || p.matches > 0);
    $('ac-adopt-row').style.display = signup && has ? '' : 'none';
    $('ac-adopt-text').innerHTML = `Put <b>${esc(p.name)}</b>'s game into this account: ● ${p.coins} coins, skins, prizes and ${p.matches} match${p.matches === 1 ? '' : 'es'}. (Off = start from zero.)`;
    $('ac-forgot').hidden = signup;
    const login = DB.auth();
    $('ac-lost').hidden = !(gated && a && login && login.expired);   // the login ran out, maybe because the account was deleted (not after a normal log out: that would open someone's game without their password)
    renderHere();
    $('ac-pass').autocomplete = signup ? 'new-password' : 'current-password';
    $('ac-go').textContent = signup ? 'Create account' : 'Log in';
    for (const t of ['login', 'signup']) document.querySelector(`[data-ac="tab-${t}"]`).setAttribute('aria-pressed', String(t === tab));
    renderButton();
  }
  // The login screen also lists the other players on this computer, so siblings can switch and older games can get an account.
  function renderHere() {
    const list = gated ? DB.players().filter(p => !p.current && !unused(p)) : [], el = $('ac-here');
    el.hidden = !list.length;
    el.innerHTML = '<b>Already played on this computer?</b>' + list.map(p => `<button type="button" class="btn" data-ac="here" data-id="${esc(p.id)}">${
      signedIn(p.id) ? `☁ ${esc(p.account)} <small>· play` : p.account ? `🔒 ${esc(p.account)} <small>· type the password` : `${esc(p.name)} <small>· ● ${p.coins} coins · make an account for this game`}</small></button>`).join('');
  }
  function pickHere(id) {
    const p = DB.player(id);
    if (p.account && !signedIn(id)) { tab = 'login'; say(''); renderAccount(); $('ac-name').value = p.account; $('ac-pass').value = ''; $('ac-pass').focus(); return; }
    try { sessionStorage.setItem('amc8arena.picked', '1'); } catch (e) { /* ignore */ }
    if (DB.switchTo(id)) location.reload();        // logged in: the game starts; no account yet: this screen comes back for that game
  }
  // Nobody is logged in: cover the game with the login screen until someone is. Logging in reloads the page.
  function gate() {
    if (gated) return;
    gated = true; adding = false;
    for (const el of document.querySelectorAll('.ov')) if (el.id !== 'ov-account') el.inert = true;
    for (const id of ['ov-players', 'ov-profile']) if ($(id)) $(id).hidden = true;
    $('ov-account').classList.add('gate');
    const a = DB.acct(), anyone = DB.players().some(p => p.account);
    openAccount(a || (anyone && unused(DB.player())) ? 'login' : 'signup', a ? a.username : '');
  }
  function mayPlay() { if (signedIn()) return true; gate(); return false; }

  function openAccount(which, name) {
    opener = document.activeElement;
    tab = which || 'login';
    say('');
    $('ac-form').reset(); $('ac-manage').reset(); $('ac-danger').open = false;
    if (name) $('ac-name').value = name;
    renderAccount();
    $('ov-account').hidden = false;
    ($('ac-out').hidden ? document.querySelector('#ov-account [data-ac="close"]') : name ? $('ac-pass') : $('ac-name')).focus();
  }
  function closeAccount() { if (gated) return; adding = false; $('ov-account').hidden = true; if (opener && document.contains(opener)) opener.focus(); }

  let working = false;
  async function work(text, fn, signup) {
    if (working) return;
    working = true; say(text);
    for (const b of document.querySelectorAll('#ov-account button')) b.disabled = true;
    try { await fn(); } catch (e) { say(e.friendly || explain(e, signup), 'bad'); } finally {
      working = false;
      for (const b of document.querySelectorAll('#ov-account button')) b.disabled = false;
    }
  }
  const stopWith = text => { const e = new Error(text); e.friendly = text; throw e; };

  $('ac-form').addEventListener('submit', e => {
    e.preventDefault();
    const name = $('ac-name').value.trim(), pass = $('ac-pass').value, signup = tab === 'signup';
    if (!NAME.test(name)) { say('A username has 3–16 letters, numbers or _ (no spaces).', 'bad'); $('ac-name').focus(); return; }
    if (signup && pass.length < 8) { say('Use at least 8 characters for the password.', 'bad'); $('ac-pass').focus(); return; }
    if (signup && pass.toLowerCase().includes(name.toLowerCase())) { say('Don\'t put your username in your password.', 'bad'); $('ac-pass').focus(); return; }
    if (signup && pass !== $('ac-pass2').value) { say('The two passwords are different.', 'bad'); $('ac-pass2').focus(); return; }
    if (!pass) { say('Type your password.', 'bad'); $('ac-pass').focus(); return; }
    const adopt = signup ? $('ac-adopt').checked : null;
    work(signup ? 'Creating your account…' : 'Logging in…', async () => {
      const r = signup
        ? await call('/auth/v1/signup', { method: 'POST', body: { email: name.toLowerCase() + MAIL, password: pass, data: { username: name } } })
        : await signInCall(name, pass);
      const shown = String((r.user && r.user.user_metadata && r.user.user_metadata.username) || name);
      await attach(r, NAME.test(shown) ? shown : name, adopt);
      say('Done! Loading your game…', 'good');
    }, signup);
  });
  $('ac-manage').addEventListener('submit', e => {
    e.preventDefault();
    const old = $('ac-old').value, next = $('ac-new').value, id = DB.current();
    if (next.length < 8) { say('Use at least 8 characters for the new password.', 'bad'); return; }
    work('Changing the password…', async () => {
      const r = await signInCall(DB.acct(id).username, old).catch(err => (err.status === 400 ? stopWith('The current password is wrong.') : Promise.reject(err)));
      keep(id, r);
      await asPlayer(id, '/auth/v1/user', { method: 'PUT', body: { password: next, current_password: old } })
        .catch(err => (/same_password/.test(err.code) ? stopWith('That is already your password.') : Promise.reject(err)));
      $('ac-manage').reset();
      say('Password changed.', 'good');
    }, true);
  });
  function deleteAccount() {
    const id = DB.current(), a = DB.acct(id), old = $('ac-old').value;
    if (!old) { say('Type your current password above first.', 'bad'); $('ac-old').focus(); return; }
    if (!confirm(`Delete the online account "${a.username}"? Its login, online save and leaderboard place are erased for good. The game on this device stays, but it needs a new account before you can play it again.`)) return;
    work('Deleting the online account…', async () => {
      const r = await signInCall(a.username, old).catch(err => (err.status === 400 ? stopWith('The current password is wrong.') : Promise.reject(err)));
      keep(id, r);
      await rpc(id, 'delete_my_account');
      DB.setAuth(id, null); DB.setAcct(id, null); DB.clean(id, DB.dirty(id));
      location.reload();
    });
  }

  function unlink() {
    const id = DB.current(), a = DB.acct(id);
    if (!a || !confirm(`Take this game out of the account "${a.username}" and make a new account for it? The old account is not deleted.`)) return;
    DB.setAuth(id, null); DB.setAcct(id, null); DB.clean(id, DB.dirty(id));
    location.reload();
  }

  document.addEventListener('click', e => {
    const b = e.target.closest('[data-ac]');
    if (!b) return;
    const act = b.dataset.ac;
    if (act === 'here') pickHere(b.dataset.id);
    else if (act === 'open') openAccount(b.dataset.tab, !signedIn() && DB.acct() ? DB.acct().username : '');
    else if (act === 'close') closeAccount();
    else if (act === 'tab-login' || act === 'tab-signup') { tab = act.slice(4); say(''); renderAccount(); $('ac-name').focus(); }
    else if (act === 'logout') work('Logging out…', logOut);
    else if (act === 'now') work('Saving…', async () => { await sync(); say(STATES[state][1], state === 'saved' ? 'good' : 'bad'); });
    else if (act === 'delete') deleteAccount();
    else if (act === 'unlink') unlink();
  });
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape' && !$('ov-account').hidden) { e.stopImmediatePropagation(); closeAccount(); }
  }, true);

  // ------------------------------------------------------------------ online leaderboard: every player's best match
  let boardFor = 0;
  async function loadBoard() {
    const el = $('online-board');
    if (!el) return;
    if (!signedIn()) {
      el.innerHTML = '<div class="muted" style="font-size:14px">Log in to see how you compare with players on other computers. <button type="button" class="btn" data-ac="open" data-tab="signup" style="padding:4px 10px">Create account</button></div>';
      return;
    }
    const me = DB.acct().username.toLowerCase(), turn = ++boardFor;
    let rows;
    try { rows = arr(await asPlayer(DB.current(), '/rest/v1/leaders?select=username,score,acc,avg,rival,sec,diff,wins,matches&order=score.desc,acc.desc&limit=50')); }
    catch (e) { if (turn === boardFor && !el.querySelector('table')) el.innerHTML = '<div class="muted" style="font-size:14px">The online leaderboard is not available right now.</div>'; return; }
    if (turn !== boardFor) return;
    const mine = rows.findIndex(r => String(r.username).toLowerCase() === me);
    const show = rows.slice(0, 10).map((r, i) => [r, i]);
    if (mine >= 10) show.push([rows[mine], mine]);
    el.innerHTML = show.length ? `<table class="board"><thead><tr><th>#</th><th>Player</th><th class="num">Best score</th><th class="num">Accuracy</th><th class="num">Avg / step</th><th>vs</th><th class="num">Wins</th></tr></thead><tbody>${
      show.map(([r, i]) => `<tr class="${i === mine ? 'me' : ''}"><td>${i + 1}</td><td>${esc(r.username)}</td><td class="num">${num(r.score)}</td><td class="num">${Math.round(num(r.acc) * 100)}%</td><td class="num">${num(r.avg).toFixed(1)} s</td><td>${esc(r.rival)} · ${esc(r.sec)}${r.diff ? ' · ' + esc((G.DIFFS[r.diff] || {}).label || r.diff) : ''}</td><td class="num">${num(r.wins)}/${num(r.matches)}</td></tr>`).join('')
    }</tbody></table>` : '<div class="muted" style="font-size:14px">No matches yet. Win one to be first!</div>';
  }

  window.DivisCloud = {
    openLogin(name) { adding = signedIn(); openAccount('login', name); },
    addPlayer() { adding = signedIn(); openAccount('signup'); },
    mayPlay, sync, merge, state: () => state,
  };
  window.addEventListener('storage', () => { if (gated && !working && signedIn()) location.reload(); });   // logged in from another tab

  // ------------------------------------------------------------------ start
  renderButton();
  if (!signedIn()) { gate(); return; }
  loadBoard();
  sync();
})();
