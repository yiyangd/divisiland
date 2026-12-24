/* Divisland players: the "Who's playing?" picker and each player's History & prizes screen.
 * The data lives in db.js (DivisDB); game.js shares its lists and the portrait drawer as DivisGame. Load after game.js.
 * Switching player reloads the page, so game.js starts again with that player's save.
 */
(() => {
  'use strict';
  const DB = window.DivisDB, G = window.DivisGame;
  if (!DB || !G) return;

  const $ = id => document.getElementById(id);
  const esc = s => String(s == null ? '' : s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  // an imported save file could hold anything: numbers go into the page as real numbers, lists as real lists
  const num = v => (Number.isFinite(+v) ? +v : 0);
  const arr = v => (Array.isArray(v) ? v : []);
  const ACCOUNTS = !!(window.DIVIS_ONLINE && window.DIVIS_ONLINE.url && window.DIVIS_ONLINE.key);   // then every player needs one (cloud.js)
  const PICKED = 'amc8arena.picked';           // sessionStorage: this tab already chose a player
  const PAGE = 20;                              // matches shown at a time
  const now = new Date();
  const when = t => {
    if (!t) return '';
    const d = new Date(t), o = { month: 'short', day: 'numeric' };
    if (d.getFullYear() !== now.getFullYear()) o.year = 'numeric';
    return d.toLocaleDateString(undefined, o);
  };
  const whenTime = t => (t ? `${when(t)}, ${new Date(t).toLocaleTimeString(undefined, { hour: 'numeric', minute: '2-digit' })}` : '');
  const pct = x => `${Math.round(x * 100)}%`;
  const skinById = id => G.SKINS.find(s => s.id === id) || G.SKINS[0];
  const rivalOf = m => G.RIVALS.find(r => r.id === m.rival) || G.RIVALS.find(r => r.name === m.rivalName);
  const diffLabel = k => (G.DIFFS[k] ? G.DIFFS[k].label : k || '');
  const portrait = (canvas, look, weapon) => { try { G.drawPortrait(canvas, look, weapon || 'staff', 0.72); } catch (e) { /* drawing is decoration only */ } };
  const markPicked = () => { try { sessionStorage.setItem(PICKED, '1'); } catch (e) { /* ignore */ } };

  // ------------------------------------------------------------------ styles and markup
  const css = document.createElement('style');   // reuses the game's colours and its .tile, .board, .lbl, .btn styles
  css.textContent = `
  .pl-right { display: flex; align-items: center; gap: 10px; flex-wrap: wrap; justify-content: flex-end; }
  .pl-chip { display: flex; align-items: center; gap: 8px; padding: 3px 14px 3px 3px; border: 1px solid var(--line); border-radius: 999px; background: var(--panel2); cursor: pointer; text-align: left; }
  .pl-chip:hover { border-color: var(--accent); }
  .pl-chip canvas { width: 38px; height: 38px; border-radius: 50%; background: #0d1733; }
  .pl-chip small { display: block; font-size: 11px; color: var(--muted); line-height: 1.1; }
  .pl-chip b { display: block; line-height: 1.15; max-width: 150px; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
  .pl-ov { z-index: 7; }
  .pl-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(180px, 1fr)); gap: 10px; margin-top: 14px; }
  .pl-card { display: grid; justify-items: center; align-content: start; text-align: center; gap: 2px; padding: 12px 10px; border: 2px solid var(--line); border-radius: 14px; background: var(--panel2); cursor: pointer; }
  .pl-card:hover { border-color: #3b5bab; }
  .pl-card[aria-current="true"] { border-color: var(--accent); background: #13224a; }
  .pl-card canvas { width: 76px; height: 76px; }
  .pl-card b { font-size: 17px; max-width: 100%; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
  .pl-card small { color: var(--muted); font-size: 12.5px; }
  .pl-new { border-style: dashed; align-content: center; }
  form.pl-new { cursor: default; }
  form.pl-new:hover { border-color: var(--line); }
  .pl-new input { margin: 8px 0 6px; text-align: center; }
  .pl-msg { margin-top: 12px; font-size: 14px; min-height: 20px; }
  .pl-msg.bad { color: var(--bad); }
  .pl-msg.good { color: var(--good); }
  .pf-head { display: flex; align-items: center; gap: 14px; }
  .pf-head canvas { width: 84px; height: 84px; background: #0d1733; border-radius: 16px; border: 1px solid var(--line); }
  .pf-head h2 { font-size: 28px; }
  .pf-tiles { grid-template-columns: repeat(4, minmax(0, 1fr)); }
  .pf-tiles .tile b.gold { color: var(--gold); }
  .pf-cards { display: grid; grid-template-columns: repeat(auto-fill, minmax(140px, 1fr)); gap: 10px; }
  .pf-item { display: grid; justify-items: center; align-content: start; text-align: center; gap: 2px; padding: 10px 8px; border: 2px solid var(--line); border-radius: 12px; background: var(--panel2); }
  .pf-item canvas { width: 60px; height: 60px; }
  .pf-item.got { border-color: #22603f; }
  .pf-item.locked { opacity: .55; }
  .pf-item .q { width: 60px; height: 60px; display: grid; place-items: center; font-size: 30px; font-weight: 900; color: var(--muted); }
  .pf-item small { color: var(--muted); font-size: 12px; line-height: 1.3; }
  .pf-badge { display: inline-block; font-size: 12px; font-weight: 700; padding: 1px 8px; border-radius: 999px; border: 1px solid #22603f; background: #0f2a1c; color: #bbf7d0; margin: 3px 4px 0 0; }
  .pf-badge.hard { border-color: #6b2a2f; background: #2a1416; color: #fecaca; }
  .pf-badge.gold { border-color: #a16207; background: rgba(250, 204, 21, .12); color: #fde68a; }
  .pf-filters { display: flex; gap: 6px; flex-wrap: wrap; }
  .pf-filters .btn { padding: 5px 12px; font-size: 13px; }
  .pf-filters .btn[aria-pressed="true"] { border-color: var(--accent); background: #13224a; }
  .pf-list { list-style: none; margin: 10px 0 0; padding: 0; display: grid; gap: 8px; }
  .pf-match { display: grid; grid-template-columns: 70px minmax(0, 1fr) auto; gap: 12px; align-items: start; padding: 10px 12px; border: 1px solid var(--line); border-left: 4px solid var(--bad); border-radius: 12px; background: var(--panel2); }
  .pf-match.won { border-left-color: var(--good); }
  .pf-match.draw { border-left-color: var(--muted); }
  .pf-res b { display: block; font-size: 17px; color: var(--bad); }
  .pf-match.won .pf-res b { color: var(--good); }
  .pf-match.draw .pf-res b { color: var(--muted); }
  .pf-res small, .pf-meta, .pf-nums { color: var(--muted); font-size: 13px; }
  .pf-nums b { color: var(--text); }
  .pf-side { text-align: right; white-space: nowrap; }
  .pf-side small { display: block; color: var(--muted); font-size: 12px; margin-top: 2px; }
  .pf-match details { margin-top: 6px; font-size: 13.5px; }
  .pf-match summary { cursor: pointer; color: #bfdbfe; width: fit-content; }
  .pf-confirm { margin-top: 10px; padding: 10px 12px; border: 1px solid #6b2a2f; background: #2a1416; border-radius: 12px; }
  .pf-confirm[hidden] { display: none; }
  .btn.danger { border-color: #6b2a2f; color: #fecaca; }
  @media (max-width: 700px) {
    .pf-tiles { grid-template-columns: repeat(2, minmax(0, 1fr)); }
    .pf-match { grid-template-columns: 1fr; }
    .pf-side { text-align: left; }
  }`;
  document.head.appendChild(css);

  document.body.insertAdjacentHTML('beforeend', `
  <section class="ov pl-ov" id="ov-players" hidden aria-labelledby="pl-title">
    <div class="card" style="width:min(780px,100%)">
      <div class="row between">
        <h2 id="pl-title">Who's playing?</h2>
        <button type="button" class="btn" data-pl="close">Close</button>
      </div>
      <p class="muted" style="margin:6px 0 0">Every player has their own coins, skins, rivals beaten, prizes and match history on this device. The leaderboard compares everyone.</p>
      <div class="pl-grid" id="pl-grid"></div>
      <div class="row" style="margin-top:14px">
        <button type="button" class="btn" data-pl="import">Import a save file…</button>
        <span class="muted" style="font-size:13px">to bring a player over from another computer or browser</span>
        <input type="file" id="pl-file" accept=".json,application/json" hidden>
      </div>
      <div class="pl-msg" id="pl-msg" role="status"></div>
    </div>
  </section>
  <section class="ov pl-ov" id="ov-profile" hidden aria-labelledby="pf-name">
    <div class="card" style="width:min(960px,100%)">
      <div class="row between">
        <div class="pf-head">
          <canvas id="pf-portrait" width="128" height="128" aria-hidden="true"></canvas>
          <div><div class="tag">History &amp; prizes</div><h2 id="pf-name"></h2><div class="muted" id="pf-since"></div></div>
        </div>
        <div class="row">
          <button type="button" class="btn" data-pf="switch">Switch player</button>
          <button type="button" class="btn primary" data-pf="close">Close</button>
        </div>
      </div>
      <div class="lbl">Points</div>
      <div class="tiles pf-tiles" id="pf-tiles" style="margin-top:0"></div>
      <div id="pf-sections"></div>
      <div class="lbl">Prize collection · skins</div>
      <div class="pf-cards" id="pf-skins"></div>
      <div class="lbl">Prize collection · rivals and bosses</div>
      <div class="pf-cards" id="pf-rivals"></div>
      <div id="pf-trophies"></div>
      <div class="row between" style="margin-top:16px">
        <div class="lbl" style="margin:0">Match history</div>
        <div class="pf-filters" id="pf-filters" role="group" aria-label="Show"></div>
      </div>
      <ul class="pf-list" id="pf-history"></ul>
      <div class="row" style="margin-top:8px"><button type="button" class="btn" data-pf="more" id="pf-more" hidden>Show more</button></div>
      <div class="lbl">Save file</div>
      <div class="muted" style="font-size:13.5px">To play as this player on another computer or browser, export the save file here, then on the other one choose <b>Who's playing? → Import a save file</b>.</div>
      <div class="row" style="margin-top:8px">
        <button type="button" class="btn" data-pf="export">Export save file</button>
        <button type="button" class="btn danger" data-pf="delete" id="pf-delete">Delete this player…</button>
      </div>
      <div class="pf-confirm" id="pf-confirm" hidden role="alert">
        <div id="pf-confirm-text"></div>
        <div class="row" style="margin-top:8px">
          <button type="button" class="btn danger" data-pf="delete-yes">Yes, delete</button>
          <button type="button" class="btn" data-pf="delete-no">Cancel</button>
        </div>
      </div>
    </div>
  </section>`);

  // Lobby header: the current player (click to switch) and the History & prizes button, next to the coins.
  const coins = $('lb-coins');
  if (coins) {
    const wrap = document.createElement('div');
    wrap.className = 'pl-right';
    wrap.innerHTML = `<button type="button" class="pl-chip" id="pl-chip" title="Switch player"><canvas width="76" height="76" aria-hidden="true"></canvas><span><small>Player · switch</small><b id="pl-chip-name"></b></span></button>
      <button type="button" class="btn" data-pf="open">🏆 History &amp; prizes</button>`;
    coins.parentNode.insertBefore(wrap, coins);
    wrap.appendChild(coins);
  }
  // Match summary: look at the new entry in the history right away.
  const smLobby = $('sm-lobby');
  if (smLobby) smLobby.insertAdjacentHTML('beforebegin', '<button class="btn" type="button" data-pf="open">🏆 History &amp; prizes</button>');

  function renderChip() {
    const name = $('pl-chip-name');
    if (!name) return;
    name.textContent = DB.get('name', '') || 'Player';
    portrait($('pl-chip').querySelector('canvas'), skinById(DB.get('skin', 'cobalt')));
  }
  const nameInput = $('in-name');
  if (nameInput) nameInput.addEventListener('input', renderChip);   // the lobby's name box renames the current player
  document.addEventListener('click', e => { if (e.target.closest('[data-skin]')) setTimeout(renderChip, 0); });   // wearing another skin

  // ------------------------------------------------------------------ opening and closing
  let opener = null;
  function open(id) {
    opener = document.activeElement;
    for (const o of ['players', 'profile']) $('ov-' + o).hidden = o !== id;
    const ov = $('ov-' + id);
    ov.scrollTop = 0;
    const first = ov.querySelector('[data-pl="close"], [data-pf="close"]');
    if (first) first.focus();
  }
  function close() {
    $('ov-players').hidden = true; $('ov-profile').hidden = true;
    renderChip();
    if (opener && document.contains(opener)) opener.focus();
  }
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape' && (!$('ov-players').hidden || !$('ov-profile').hidden)) { e.stopPropagation(); close(); }
  }, true);

  // ------------------------------------------------------------------ Who's playing?
  function renderPlayers() {
    const list = DB.players();
    $('pl-grid').innerHTML = list.map(p => `
      <button type="button" class="pl-card" data-pl-pick="${esc(p.id)}" aria-current="${p.current}">
        <canvas width="152" height="152" data-pl-face="${esc(p.skin)}" aria-hidden="true"></canvas>
        <b>${esc(p.name)}</b>
        <small><span class="coins">● ${num(p.coins)}</span> ·${p.matches} match${p.matches === 1 ? '' : 'es'} · ${p.wins} win${p.wins === 1 ? '' : 's'}</small>
        ${p.account ? `<small>${p.locked ? '🔒' : '☁'} ${esc(p.account)}${p.locked ? ' · log in to play' : ''}</small>` : ACCOUNTS ? '<small>No account yet · needs one to play</small>' : ''}
        <small>${p.current ? 'Playing now' : p.last ? `Last played ${when(p.last)}` : 'New player'}</small>
      </button>`).join('') + (ACCOUNTS ? `
      <button type="button" class="pl-card pl-new" id="pl-add">
        <b>+ Add another player</b>
        <small>They log in, or create their own account</small>
      </button>` : `
      <form class="pl-card pl-new" id="pl-new">
        <b>+ New player</b>
        <label class="muted" for="pl-new-name" style="font-size:12.5px">Starts with 0 coins and the Cobalt skin</label>
        <input type="text" id="pl-new-name" maxlength="16" autocomplete="off" placeholder="Name">
        <button type="submit" class="btn primary">Add player</button>
      </form>`);
    for (const c of $('pl-grid').querySelectorAll('[data-pl-face]')) portrait(c, skinById(c.dataset.plFace));
  }
  function openPlayers() { setMsg(''); renderPlayers(); open('players'); }
  function setMsg(text, kind) { const m = $('pl-msg'); m.textContent = text; m.className = 'pl-msg' + (kind ? ' ' + kind : ''); }

  function pick(id) {
    markPicked();
    const p = DB.player(id);
    if (p.locked && window.DivisCloud) { close(); window.DivisCloud.openLogin(p.account); return; }   // an online account that logged out
    if (id === DB.current()) { close(); return; }
    if (DB.switchTo(id)) location.reload();
  }

  $('ov-players').addEventListener('click', e => {
    const card = e.target.closest('[data-pl-pick]');
    if (card) { pick(card.dataset.plPick); return; }
    if (e.target.closest('#pl-add')) { if (window.DivisCloud) { markPicked(); close(); window.DivisCloud.addPlayer(); } return; }
    const b = e.target.closest('[data-pl]');
    if (!b) return;
    if (b.dataset.pl === 'close') { markPicked(); close(); }
    else if (b.dataset.pl === 'import') $('pl-file').click();
  });
  $('ov-players').addEventListener('submit', e => {
    e.preventDefault();
    const name = $('pl-new-name').value.trim().slice(0, 16);
    if (!name) { setMsg('Type a name for the new player first.', 'bad'); $('pl-new-name').focus(); return; }
    const id = DB.create(name);
    pick(id);
  });
  $('pl-file').addEventListener('change', e => {
    const file = e.target.files && e.target.files[0];
    e.target.value = '';
    if (!file) return;
    if (file.size > 2e6) { setMsg('That file is too big to be a Divisland save file.', 'bad'); return; }
    file.text().then(text => {
      let data;
      try { data = JSON.parse(text); } catch (err) { throw new Error('This is not a Divisland save file.'); }
      const name = (data && data.save && data.save.name) || 'this player';
      if (data && data.player && DB.has(String(data.player.id))
        && !confirm(`${name} is already on this device. Replace them with the save file? Their coins, prizes and history here will be swapped for the ones in the file.`)) return;
      const r = DB.importPlayer(data);
      // the player who is playing now was replaced: reload, or the game would later save its old copy over the import
      if (r.replaced && r.id === DB.current()) { markPicked(); location.reload(); return; }
      renderPlayers();
      setMsg(`${r.replaced ? 'Updated' : 'Added'} ${name}. Click their card to ${ACCOUNTS && !DB.player(r.id).account ? 'make an account for them' : 'play'}.`, 'good');
    }).catch(err => setMsg(err.message || 'Could not read that file.', 'bad'));
  });

  // ------------------------------------------------------------------ History & prizes
  let filter = 'all', shown = PAGE;
  const FILTERS = [['all', 'All'], ['won', 'Wins'], ['lost', 'Losses'], ['sky', 'Sky Smash']];

  function renderProfile() {
    const me = DB.player(), h = DB.history(), ev = DB.events();
    const owned = Array.isArray(DB.get('skins', null)) ? DB.get('skins', null) : ['cobalt'], coinsNow = num(DB.get('coins', 0));
    const beaten = arr(DB.get('beaten', [])), hard = arr(DB.get('beatenHard', []));

    $('pf-name').textContent = me.name;
    const first = h.length ? h[h.length - 1].t : 0;
    $('pf-since').textContent = `Playing since ${when(Math.min(me.created || Date.now(), first || Infinity))}`
      + (h.some(m => m.imported) ? ' · older matches came from the old leaderboard, which kept only the best 30' : '');
    portrait($('pf-portrait'), skinById(DB.get('skin', 'cobalt')));

    // Points
    const wins = h.filter(m => m.won).length;
    const withSteps = h.filter(m => typeof m.acc === 'number' && (m.steps || m.imported));
    const timed = h.filter(m => num(m.avg) > 0);
    const spent = owned.reduce((a, id) => a + (skinById(id).id === id ? skinById(id).price : 0), 0);
    const avg = (list, f) => (list.length ? list.reduce((a, m) => a + f(m), 0) / list.length : 0);
    $('pf-tiles').innerHTML = [
      [`● ${coinsNow}`, 'Coins to spend', 'gold'],
      [`● ${coinsNow + spent}`, 'Coins collected (all time)', 'gold'],
      [h.length, `Matches · ${wins} won, ${h.filter(m => !m.won && !m.draw).length} lost`],
      [h.length ? pct(wins / h.length) : '–', 'Win rate'],
      [h.length ? Math.max(...h.map(m => num(m.score))) : '–', 'Best math score'],
      [h.reduce((a, m) => a + num(m.score), 0), 'Math score, all matches'],
      [withSteps.length ? pct(avg(withSteps, m => m.acc)) : '–', 'Right first try (average)'],
      [timed.length ? `${avg(timed, m => num(m.avg)).toFixed(1)} s` : '–', 'Time per step (average)'],
    ].map(([v, l, cls]) => `<div class="tile"><b class="${cls || ''}">${v}</b><span>${l}</span></div>`).join('');

    // Math by section: where to practise next
    const bySec = new Map();
    for (const m of h) { if (!m.sec) continue; if (!bySec.has(m.sec)) bySec.set(m.sec, []); bySec.get(m.sec).push(m); }
    const secRows = G.SECTIONS.filter(s => bySec.has(s.id)).map(s => {
      const list = bySec.get(s.id), t = list.filter(m => num(m.avg) > 0);
      return `<tr><td>${esc(s.id)} · ${esc(s.title.en)}</td><td class="num">${list.length}</td><td class="num">${list.filter(m => m.won).length}</td>
        <td class="num">${pct(avg(list, m => num(m.acc)))}</td><td class="num">${t.length ? avg(t, m => num(m.avg)).toFixed(1) + ' s' : '–'}</td>
        <td class="num">${Math.max(...list.map(m => num(m.score)))}</td></tr>`;
    });
    $('pf-sections').innerHTML = secRows.length ? `<div class="lbl">Math by section</div>
      <table class="board"><thead><tr><th>Section</th><th class="num">Matches</th><th class="num">Wins</th><th class="num">Right first try</th><th class="num">Time per step</th><th class="num">Best score</th></tr></thead>
      <tbody>${secRows.join('')}</tbody></table>` : '';

    // Skins
    const skinDate = id => { const e = ev.find(x => x.k === 'skin' && x.id === id); return e ? e.t : 0; };
    $('pf-skins').innerHTML = G.SKINS.map(s => {
      const got = owned.includes(s.id), d = skinDate(s.id);
      return `<div class="pf-item ${got ? 'got' : 'locked'}"><canvas width="120" height="120" data-pf-skin="${esc(s.id)}" aria-hidden="true"></canvas>
        <b>${esc(s.name)}</b><small>${got ? (s.price ? `Unlocked${d ? ' ' + when(d) : ''}` : 'Starter skin') : `Locked · ● ${s.price}`}</small></div>`;
    }).join('');
    for (const c of $('pf-skins').querySelectorAll('[data-pf-skin]')) portrait(c, skinById(c.dataset.pfSkin));

    // Rivals and bosses (a secret boss stays a mystery card until it is unlocked)
    $('pf-rivals').innerHTML = G.RIVALS.map(r => {
      const open = !r.secret || G.isUnlocked(r);
      if (!open) return `<div class="pf-item locked"><div class="q" aria-hidden="true">?</div><b>???</b><small>Secret boss. Keep winning to find it.</small></div>`;
      const vs = h.filter(m => rivalOf(m) === r), w = vs.filter(m => m.won);
      const firstWin = (w.find(m => arr(m.prizes).includes('beat')) || {}).t;   // only when the history saw the first win
      const isBeaten = beaten.includes(r.id), isHard = hard.includes(r.id);
      return `<div class="pf-item ${isBeaten ? 'got' : ''}"><canvas width="120" height="120" data-pf-rival="${esc(r.id)}" aria-hidden="true"></canvas>
        <b>${esc(r.name)}</b><small>${esc(r.title)}</small>
        <small>${vs.length ? `${w.length} win${w.length === 1 ? '' : 's'} in ${vs.length} match${vs.length === 1 ? '' : 'es'}` : isBeaten ? 'Played before the history began' : 'Not played yet'}</small>
        <div>${isBeaten ? `<span class="pf-badge">✓ Beaten${firstWin ? ' ' + when(firstWin) : ''}</span>` : ''}${isHard ? '<span class="pf-badge hard">★ Beaten on Hard</span>' : ''}</div></div>`;
    }).join('');
    for (const c of $('pf-rivals').querySelectorAll('[data-pf-rival]')) {
      const r = G.RIVALS.find(x => x.id === c.dataset.pfRival);
      portrait(c, r.look, r.startWeapon);
    }

    // Special prizes (the reward for beating Poo Poo Head)
    const prizeWins = h.filter(m => arr(m.prizes).includes('reward')).length;
    const reward = DB.get('reward', null);
    $('pf-trophies').innerHTML = prizeWins || reward ? `<div class="lbl">Prize collection · special prizes</div>
      <div class="pf-cards"><div class="pf-item got"><div class="q" aria-hidden="true">🏆</div><b>Poo Poo Head prize</b>
      <small>Won ${prizeWins} time${prizeWins === 1 ? '' : 's'}: ${reward ? Number(reward.lives) || 3 : 3} extra lives and infinite credits for one match</small>
      <div>${reward ? '<span class="pf-badge gold">Ready for your next match</span>' : '<span class="pf-badge">Used</span>'}</div></div></div>` : '';

    // Match history
    $('pf-filters').innerHTML = FILTERS.map(([k, l]) => `<button type="button" class="btn" data-pf-filter="${k}" aria-pressed="${k === filter}">${l}</button>`).join('');
    const list = h.filter(m => filter === 'all' || (filter === 'won' ? m.won : filter === 'lost' ? !m.won : m.mode === 'sky'));
    $('pf-history').innerHTML = list.length ? list.slice(0, shown).map(matchHtml).join('')
      : `<li class="muted" style="font-size:14px">${h.length ? 'No matches here.' : 'No matches yet. Play one and it shows up here.'}</li>`;
    $('pf-more').hidden = list.length <= shown;
    $('pf-more').textContent = `Show more (${list.length - shown} left)`;

    $('pf-delete').disabled = DB.players().length < 2;
    $('pf-delete').title = DB.players().length < 2 ? 'The only player on this device can\'t be deleted' : '';
    $('pf-confirm').hidden = true;
  }

  function matchHtml(m) {
    const r = rivalOf(m), name = m.rivalName || (r ? r.name : 'Rival');
    const res = m.won ? 'won' : m.draw ? 'draw' : 'lost';
    const meta = [diffLabel(m.diff), m.mode === 'sky' ? 'Sky Smash' : 'Classic Arena', m.sec ? `Section ${m.sec}` : '', m.real ? 'real AMC problems' : '']
      .filter(Boolean).map(esc).join(' · ');
    const nums = [
      `Math score <b>${num(m.score)}</b>`,
      `<b>${pct(num(m.acc))}</b> right first try${num(m.steps) ? ` (${num(m.first)}/${num(m.steps)})` : ''}`,
      num(m.avg) ? `<b>${num(m.avg).toFixed(1)} s</b> per step` : '',
      num(m.clashes) ? `clashes won <b>${num(m.clashWins)}/${num(m.clashes)}</b>` : '',
    ].filter(Boolean).join(' · ');
    const gear = arr(m.weapons).filter(id => id !== 'staff' && Object.prototype.hasOwnProperty.call(G.WEAPONS, id)).map(id => G.WEAPONS[id].name);
    const prizes = arr(m.prizes).map(p => ({
      beat: `<span class="pf-badge">🏅 First win against ${esc(name)}</span>`,
      hard: `<span class="pf-badge hard">★ First Hard win against ${esc(name)}</span>`,
      reward: '<span class="pf-badge gold">🏆 Won the Poo Poo Head prize</span>',
      used: '<span class="pf-badge gold">🎁 Played with the prize</span>',
    }[p] || '')).join('');
    const missed = arr(m.missed).filter(s => s && typeof s === 'object');
    return `<li class="pf-match ${res}">
      <div class="pf-res"><b>${m.won ? 'Won' : m.draw ? 'Draw' : 'Lost'}</b><small>${esc(m.rounds || '')}</small></div>
      <div>
        <div><b>vs ${esc(name)}</b> <span class="pf-meta">· ${meta}</span></div>
        <div class="pf-nums">${nums}</div>
        ${gear.length ? `<div class="pf-meta">Bought: ${gear.map(esc).join(', ')}</div>` : ''}
        ${prizes ? `<div>${prizes}</div>` : ''}
        ${missed.length ? `<details><summary>Review ${missed.length} step${missed.length === 1 ? '' : 's'} missed</summary><ul class="review">${
          missed.map(s => `<li><b>${esc(s.src)}:</b> ${esc(s.q)}<div class="muted">${esc(s.a)}</div></li>`).join('')}</ul></details>` : ''}
      </div>
      <div class="pf-side">${m.imported ? '<small>from the old leaderboard</small>' : `<span class="coins">+${num(m.coins)} ●</span>`}<small>${esc(whenTime(m.t))}</small></div>
    </li>`;
  }

  function openProfile() { filter = 'all'; shown = PAGE; renderProfile(); open('profile'); }

  function exportSave() {
    const data = DB.exportPlayer();
    const name = (DB.get('name', '') || 'player').replace(/[^A-Za-z0-9_-]+/g, '-').replace(/^-|-$/g, '') || 'player';
    const d = new Date(), day = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
    const url = URL.createObjectURL(new Blob([JSON.stringify(data, null, 1)], { type: 'application/json' }));
    const a = document.createElement('a');
    a.href = url; a.download = `divisland-${name}-${day}.json`;
    document.body.appendChild(a); a.click(); a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  }

  document.addEventListener('click', e => {
    const b = e.target.closest('[data-pf]');
    if (b) {
      const act = b.dataset.pf;
      if (act === 'open') openProfile();
      else if (act === 'close') close();
      else if (act === 'switch') openPlayers();
      else if (act === 'more') { shown += PAGE; renderProfile(); }
      else if (act === 'export') exportSave();
      else if (act === 'delete') {
        $('pf-confirm-text').innerHTML = `Delete <b>${esc(DB.player().name)}</b> and all of their coins, skins, prizes and match history from this device? ${DB.player().account ? `The online account <b>${esc(DB.player().account)}</b> stays: log in to get everything back, as far as it was saved online.` : 'This can\'t be undone. Export the save file first if you might want it back.'}`;
        $('pf-confirm').hidden = false;
      } else if (act === 'delete-no') $('pf-confirm').hidden = true;
      else if (act === 'delete-yes') { if (DB.remove(DB.current())) { markPicked(); location.reload(); } }
      return;
    }
    const f = e.target.closest('[data-pf-filter]');
    if (f) { filter = f.dataset.pfFilter; shown = PAGE; renderProfile(); return; }
    if (e.target.closest('#pl-chip')) openPlayers();
  });

  renderChip();
  // More than one player on this device: ask who is playing when the game opens (once per browser tab).
  let picked = false;
  try { picked = !!sessionStorage.getItem(PICKED); } catch (e) { /* ignore */ }
  if (!picked && DB.players().length > 1) openPlayers();

  window.DivisProfile = { openProfile, openPlayers, close };   // for tests
})();
