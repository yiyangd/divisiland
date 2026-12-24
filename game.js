/* Divisland (AMC 8 math fighting game) — prototype.
 *
 * Match loop: Lobby (pick section, rival, skin) → for each round: Armory (one AMC 8 problem, step by step,
 * earns credits) → Shop (weapons / shield) → first-person Fight → next round. First to 3 round wins.
 * Clash: when one fighter fires a finisher while the other's finisher is also charged, the fight freezes and
 * both race on the same question step. The rival is a computer opponent whose math is simulated from its profile.
 */
(() => {
  'use strict';

  // ------------------------------------------------------------------ constants
  const W = 1280, H = 720;
  const AR = { x: 40, y: 100, w: 1200, h: 596 };           // arena floor
  const MID_Y = AR.y + AR.h / 2;
  const PILLARS = [
    { x: 430, y: MID_Y - 130, r: 30 }, { x: 850, y: MID_Y - 130, r: 30 },
    { x: 430, y: MID_Y + 130, r: 30 }, { x: 850, y: MID_Y + 130, r: 30 },
  ];
  const PLAYER_SPEED = 255;
  const DASH_T = 0.17, DASH_CD = 1.1, DASH_SPEED = 880;
  const SWING_T = 0.18;
  const ULT_WIND = 0.5, ULT_R = 190, ULT_DMG = 40;
  const ULT_GAIN_DEAL = 1.3, ULT_GAIN_TAKE = 0.6;
  const CLASH_DMG = 45;
  const ROUND_TIME = 60, WINS_NEEDED = 3, MAX_ROUNDS = 7;
  // Reading time: the answers stay hidden while you read, and the answer clock only starts after that.
  const READ_FIRST = 10, READ_STEP = 3;   // seconds for a new question / for each later step
  const SHIELD_PRICE = 80, SHIELD_HP = 25;
  const TOTEM_PRICE = 1000;        // the shop's Tiki Tiki Totem: kept until it saves you, one at a time
  const TOTEM_SAFE = 1.2;          // Tiki Totem: one revive per round; a short safe time after it
  // Block-game PvP feel: jump (hits while falling are critical), sprint (extra knockback), healing pies, hotbar.
  const GRAVITY = 1500, JUMP_V = 430, CRIT_MUL = 1.5, SPRINT_MUL = 1.32, SPRINT_KNOCK = 2.2;
  const PIE_PRICE = 120, PIE_MAX = 3, EAT_TIME = 1.1, PIE_HEAL = 40, PIE_GOLD = 20;
  // Sky Smash mode: everyone has the Gravity Mace, Gust Charges and a glider. 1 "block" = 50 height units.
  const SKY = {
    block: 50, pillarTop: 170,
    gustSpeed: 760, gustLife: 1.2, gustR: 140, selfLaunch: 1000, gustLaunch: 760, gustPush: 520, gustDmg: 3, gustCd: 0.5,
    gustBase: 2, gustMax: 8, gustPrice: 60, gustExtraMax: 4,
    glideFall: 90, glideSpeed: 370, diveSpeed: 420,
    fallSafe: 5, fallDmg: 6,                                   // landing from more than 5 blocks hurts (not while gliding)
  };
  // Gravity Mace damage: 12, plus a smash bonus for every block you fell before the hit
  // (+16 each for the first 3 blocks, +8 each for the next 5, +4 for every block after that).
  const smashBonus = blocks => Math.round(16 * Math.min(blocks, 3) + 8 * Math.min(Math.max(blocks - 3, 0), 5) + 4 * Math.max(blocks - 8, 0));
  const RAINBOW = ['#ef4444', '#f97316', '#facc15', '#22c55e', '#3b82f6', '#6366f1', '#a855f7'];

  const T = (en, zh) => ({ en, zh });

  const WEAPONS = {
    staff: { id: 'staff', name: 'Starter Staff', price: 0, kind: 'melee', dmg: 9, cd: 0.42, range: 80, arc: 1.9, knock: 12, color: '#e2e8f0',
      blurb: 'Wide swing, medium reach. Free.', dmgLabel: '9', speedLabel: 'Medium', reachLabel: 'Medium' },
    blades: { id: 'blades', name: 'Fraction Blades', price: 200, kind: 'melee', dmg: 6, cd: 0.2, range: 66, arc: 2.1, knock: 6, color: '#38bdf8',
      blurb: 'Twin blades. Lots of small, fast hits. Get close.', dmgLabel: '6', speedLabel: 'Very fast', reachLabel: 'Short' },
    spear: { id: 'spear', name: 'Prime Spear', price: 300, kind: 'melee', dmg: 15, cd: 0.62, range: 142, arc: 0.55, knock: 22, color: '#facc15',
      blurb: 'Long, narrow thrust. Aim it, then keep your distance.', dmgLabel: '15', speedLabel: 'Slow', reachLabel: 'Long' },
    cannon: { id: 'cannon', name: 'Dice Cannon', price: 400, kind: 'shot', proj: 'die', dmg: 3, cd: 0.55, range: 700, speed: 560, life: 1.4, knock: 8, color: '#f472b6',
      blurb: 'Shoots dice. Damage = the roll × 3. Pillars block shots.', dmgLabel: '3–18', speedLabel: 'Medium', reachLabel: 'Ranged' },
    pi: { id: 'pi', name: 'Pi Blaster', price: 350, kind: 'shot', proj: 'bolt', dmg: 3, cd: 0.14, range: 640, speed: 900, life: 0.8, spread: 0.05, knock: 2, color: '#22d3ee', aiRange: 280,
      blurb: 'Rapid-fire energy bolts. Tiny damage, but it never stops shooting. Hold the button!', dmgLabel: '3', speedLabel: 'Super fast', reachLabel: 'Ranged' },
    shotgun: { id: 'shotgun', name: 'Factor Shotgun', price: 450, kind: 'shot', proj: 'pellet', pellets: 6, dmg: 5, cd: 0.8, range: 230, speed: 800, life: 0.32, spread: 0.38, knock: 5, color: '#fbbf24', aiRange: 110, aimTol: 0.3,
      blurb: 'Six pellets in a cone. Huge damage up close, almost nothing from far away.', dmgLabel: '6 × 5', speedLabel: 'Slow', reachLabel: 'Short' },
    hammer: { id: 'hammer', name: 'Square Hammer', price: 450, kind: 'melee', dmg: 26, cd: 0.95, range: 96, arc: 1.5, knock: 46, color: '#fde047',
      blurb: 'Heavy smash. Big damage and knocks them far back. Slow to swing.', dmgLabel: '26', speedLabel: 'Very slow', reachLabel: 'Medium' },
    railgun: { id: 'railgun', name: 'Ratio Railgun', price: 550, kind: 'shot', proj: 'rail', dmg: 30, cd: 1.4, range: 1100, speed: 1700, life: 0.7, knock: 16, color: '#60a5fa', aiRange: 420, aimTol: 0.08,
      blurb: 'One super-fast slug for big damage. Aim carefully: the reload is long.', dmgLabel: '30', speedLabel: 'Slow', reachLabel: 'Very long' },
    bow: { id: 'bow', name: 'Ratio Bow', price: 250, kind: 'shot', proj: 'arrow', bow: true, drawTime: 1.0, dmg: 6, dmgMax: 28, cd: 0.25, range: 1000, speed: 520, speedMax: 1300, life: 1.6, knock: 14, color: '#a3e635', aiRange: 360, aimTol: 0.1,
      blurb: 'Hold the button to pull the string, let go to shoot. A full pull hits much harder and flies faster.', dmgLabel: '6–28', speedLabel: 'Hold to charge', reachLabel: 'Very long' },
    // top-tier weapons: expensive, so save credits over a few rounds
    sword: { id: 'sword', name: 'Golden Ratio Sword', price: 700, kind: 'melee', dmg: 24, cd: 0.6, range: 118, arc: 1.7, knock: 30, color: '#fbbf24',
      blurb: 'The best melee weapon: big hits, good reach, quick swings. Jump-hits deal critical damage.', dmgLabel: '24', speedLabel: 'Fast', reachLabel: 'Long' },
    minigun: { id: 'minigun', name: 'Prime Minigun', price: 750, kind: 'shot', proj: 'bolt', dmg: 3, cd: 0.075, range: 640, speed: 1000, life: 0.7, spread: 0.12, knock: 2, color: '#f87171', aiRange: 300,
      blurb: 'A storm of bolts. Huge damage if you keep it on target, but you move slower while firing.', dmgLabel: '3 × lots', speedLabel: 'Insane', reachLabel: 'Ranged' },
    rocket: { id: 'rocket', name: 'Exponent Rocket Launcher', price: 800, kind: 'shot', proj: 'rocket', dmg: 38, splash: 90, cd: 1.5, range: 900, speed: 600, life: 1.8, knock: 60, color: '#fb923c', aiRange: 380, aimTol: 0.12,
      blurb: 'Rockets explode: anything near the blast gets hit, even around a pillar edge. Big knockback.', dmgLabel: '38 blast', speedLabel: 'Slow', reachLabel: 'Ranged' },
    // legendary guns: they take most of a match to save up for
    laser: { id: 'laser', name: 'Infinity Laser', price: 1000, kind: 'shot', proj: 'laser', dmg: 4, cd: 0.08, range: 900, speed: 1900, life: 0.5, knock: 1, color: '#ff4fd8', aiRange: 340, aimTol: 0.1,
      blurb: 'Hold the button for a non-stop laser. It never spreads, so every shot goes exactly where you aim.', dmgLabel: '4 × lots', speedLabel: 'Insane', reachLabel: 'Very long' },
    freeze: { id: 'freeze', name: 'Zero Freeze Ray', price: 1200, kind: 'shot', proj: 'ice', dmg: 18, slow: 1.6, cd: 0.6, range: 800, speed: 950, life: 0.9, knock: 4, color: '#a5f3fc', aiRange: 320, aimTol: 0.12,
      blurb: 'Ice shots freeze their legs: anyone you hit moves at half speed for 1.6 seconds.', dmgLabel: '18 + freeze', speedLabel: 'Medium', reachLabel: 'Long' },
    firework: { id: 'firework', name: 'Factorial Fireworks', price: 1500, kind: 'shot', proj: 'firework', pellets: 3, spread: 0.16, dmg: 26, splash: 80, cd: 1.4, range: 850, speed: 700, life: 1.3, knock: 24, color: '#fde047', aiRange: 300, aimTol: 0.14,
      blurb: 'Fires 3 exploding fireworks at once. Up close, all three can hit.', dmgLabel: '3 × 26 blast', speedLabel: 'Slow', reachLabel: 'Ranged' },
    blackhole: { id: 'blackhole', name: 'Black Hole Cannon', price: 2000, kind: 'shot', proj: 'hole', dmg: 75, splash: 130, pull: 170, pullR: 260, cd: 2.4, range: 850, speed: 330, life: 2.7, knock: 50, color: '#a855f7', aiRange: 330, aimTol: 0.14,
      blurb: 'The ultimate gun. A slow black hole drags your rival in, then blows up. Dashing escapes the pull.', dmgLabel: '75 blast', speedLabel: 'Very slow', reachLabel: 'Ranged' },
    // The Dude's weapon (secret boss only, not in the shop): twin cannons, one hit knocks out anyone.
    // Fair warning: it glows and shows its aim line before it fires, so moving or dashing dodges it.
    yara: { id: 'yara', name: 'Yara Yara Cannons', price: 0, kind: 'shot', proj: 'ball', oneShot: true, dmg: Infinity, cd: 3.4, charge: 1.1, lock: 0.45, range: 900, speed: 340, life: 2.8, knock: 40, color: '#fb923c',
      blurb: 'One hit knocks out anyone.', dmgLabel: 'K.O.', speedLabel: 'Very slow', reachLabel: 'Ranged' },
    // Poo Poo Head's weapon (secret boss only): a minigun of poo. Every ball knocks you out, so it warns you first:
    // the barrels spin up with a green glow and an aim line, then a burst sweeps after you slowly. Run sideways or dash.
    poogun: { id: 'poogun', name: 'Poo-Poo Minigun', price: 0, kind: 'shot', proj: 'poo', oneShot: true, dmg: Infinity,
      charge: 0.9, lock: 0, burst: 16, rate: 0.075, cd: 1.8, burstTurn: 0.55, spread: 0.14, speed: 560, life: 1.6, range: 880, knock: 30,
      aiRange: 380, aimTol: 0.2, color: '#a16207',
      blurb: 'A storm of poo balls. One hit knocks out anyone.', dmgLabel: 'K.O.', speedLabel: 'Minigun', reachLabel: 'Ranged' },
    // Sky Smash mode weapon: damage grows with how far you fell before the hit
    mace: { id: 'mace', name: 'Gravity Mace', price: 0, kind: 'melee', dmg: 12, cd: 0.65, range: 90, arc: 1.7, knock: 26, color: '#c4b5fd',
      blurb: 'Hits harder the farther you fall: launch up, then dive onto your rival for a SMASH.', dmgLabel: '12 + fall', speedLabel: 'Medium', reachLabel: 'Medium' },
  };
  const WEAPON_ORDER = ['staff', 'blades', 'bow', 'spear', 'pi', 'cannon', 'shotgun', 'hammer', 'railgun', 'sword', 'minigun', 'rocket', 'laser', 'freeze', 'firework', 'blackhole'];

  const SKINS = [
    { id: 'cobalt', name: 'Cobalt', price: 0, body: '#3b82f6', rim: '#1e3a8a', accent: '#dbeafe' },
    { id: 'ember', name: 'Ember', price: 150, body: '#f97316', rim: '#7c2d12', accent: '#fef3c7' },
    { id: 'glacier', name: 'Glacier', price: 300, body: '#67e8f9', rim: '#0e7490', accent: '#ffffff', glow: '#a5f3fc' },
    { id: 'neon', name: 'Neon', price: 500, body: '#a3e635', rim: '#3f6212', accent: '#fae8ff', glow: '#d946ef' },
    { id: 'royal', name: 'Royal Gold', price: 800, body: '#facc15', rim: '#854d0e', accent: '#fff7ed', glow: '#fde047' },
  ];

  // Rival profiles. acc / stepTime drive the simulated math; the rest drive the fighting AI.
  // The six added on 2026-12-16 each have one special trait (see aiCtrl, aiCtrlSky, hit, burst, stepFighter, simulateRivalMath):
  // heavy (less knockback), hp, dasher, copycat, lead (aims where you are going) + ranger + bomber, ninja, regen / pieAt (medic).
  const RIVALS = [
    { id: 'pip', name: 'Pip', title: 'Rookie', stars: 1, blurb: 'Just started training. Slow, and misses a lot.',
      look: { body: '#4ade80', rim: '#166534', accent: '#dcfce7' },
      power: 0.7, cdMul: 1.5, speed: 195, turn: 3.0, react: 0.38, dodge: 0.06, aimErr: 0.4, aggro: 0.55,
      acc: 0.55, stepTime: 15, clashSpeed: 1.7, prefs: ['blades', 'bow', 'pi'] },
    { id: 'brick', name: 'Brick', title: 'Tank', stars: 1, tip: 'Brick is slow. Stay out of hammer range and hit him from a distance.', skyTip: 'Brick is hard to push with gusts. Dive on him from high up.', blurb: 'Big, slow and tough: 300 health, and hard to knock back. Stay out of hammer range and chip away.',
      look: { body: '#a8a29e', rim: '#44403c', accent: '#facc15', hat: 'hardhat' },
      hp: 300, heavy: 0.35, power: 0.85, cdMul: 1.4, speed: 168, turn: 2.6, react: 0.36, dodge: 0.03, aimErr: 0.35, aggro: 0.7,
      acc: 0.6, stepTime: 14, clashSpeed: 1.6, prefs: ['hammer', 'spear'] },
    { id: 'nova', name: 'Nova', title: 'Sharpshooter', stars: 2, blurb: 'Keeps away and shoots. Hide behind pillars.',
      look: { body: '#a78bfa', rim: '#4c1d95', accent: '#ede9fe' },
      power: 0.85, cdMul: 1.2, speed: 232, turn: 4.5, react: 0.24, dodge: 0.2, aimErr: 0.2, aggro: 0.5,
      acc: 0.7, stepTime: 11, clashSpeed: 1.35, prefs: ['bow', 'pi', 'railgun', 'minigun'] },
    { id: 'zip', name: 'Zip', title: 'Speedster', stars: 2, tip: 'When Zip dashes in, step aside, then hit back while his dash cools down.', skyTip: 'Zip dashes at you on the ground. Jump or step aside, then smash him while his dash cools down.', blurb: 'The fastest runner, and dashes straight at you. Only 160 health: hit back the moment a dash ends.',
      look: { body: '#fde047', rim: '#a16207', accent: '#ffffff', hat: 'headband' },
      hp: 160, dasher: true, power: 0.85, cdMul: 1.05, speed: 300, turn: 7, react: 0.22, dodge: 0.3, aimErr: 0.22, aggro: 0.85,
      acc: 0.68, stepTime: 10, clashSpeed: 1.3, prefs: ['blades', 'shotgun'] },
    // Polly the parrot (parrots copy!). Her id is still 'echo', her first name, so wins saved under it still count.
    { id: 'echo', name: 'Polly', title: 'Copycat', stars: 2, tip: 'Polly copies the weapon you used last round. Pick a different one each round!', skyTip: 'Polly copies how many extra gust charges you bought last round.', blurb: 'Copies the weapon you used last round. Switch weapons to stay one step ahead.',
      look: { body: '#f472b6', rim: '#9d174d', accent: '#fdf2f8', hat: 'crest' },
      copycat: true, power: 0.9, cdMul: 1.1, speed: 236, turn: 5, react: 0.22, dodge: 0.22, aimErr: 0.16, aggro: 0.6,
      acc: 0.76, stepTime: 10, clashSpeed: 1.25, prefs: ['bow', 'spear', 'pi'] },
    { id: 'blitz', name: 'Blitz', title: 'Brawler', stars: 3, blurb: 'Rushes in fast. Dodge first, then hit back.',
      look: { body: '#fb923c', rim: '#7c2d12', accent: '#ffedd5' },
      power: 1, cdMul: 1, speed: 258, turn: 6, react: 0.15, dodge: 0.32, aimErr: 0.12, aggro: 0.9,
      acc: 0.8, stepTime: 9, clashSpeed: 1.12, prefs: ['blades', 'shotgun', 'hammer', 'sword'] },
    { id: 'boom', name: 'Boom', title: 'Bomber', stars: 3, tip: 'Zig-zag so his shots miss, and back away fast when he drops a bomb.', skyTip: 'Boom dives at where you are going. Change direction when he flies up!', blurb: 'Aims where you are GOING (zig-zag!), and drops a blinking bomb when you get close. Back away before it blows!',
      look: { body: '#b91c1c', rim: '#1c1917', accent: '#fbbf24', hat: 'goggles' },
      lead: true, ranger: true, bomber: true, power: 1, cdMul: 1, speed: 238, turn: 5.5, react: 0.18, dodge: 0.25, aimErr: 0.1, aggro: 0.55,
      acc: 0.8, stepTime: 9, clashSpeed: 1.12, prefs: ['cannon', 'rocket', 'bow'] },
    { id: 'shade', name: 'Shade', title: 'Ninja', stars: 3, tip: 'When Shade vanishes in a puff of smoke, turn around: she comes out behind you, and needs a moment before she can strike.', skyTip: 'When Shade vanishes in a puff of smoke, turn around: she comes out behind you, and needs a moment before she can strike.', blurb: 'Vanishes in a puff of smoke and pops up behind you. Turn around fast!',
      look: { body: '#27272a', rim: '#09090b', accent: '#c084fc', glow: '#7c3aed', hat: 'mask' },
      // ninjaPause: she can't strike for 0.6 s after she pops out behind you
      ninja: true, ninjaPause: 0.6, power: 1, cdMul: 0.95, speed: 262, turn: 7.5, react: 0.14, dodge: 0.4, aimErr: 0.12, aggro: 0.85,
      acc: 0.8, stepTime: 9, clashSpeed: 1.1, prefs: ['blades', 'sword'] },
    { id: 'sigma', name: 'Sigma', title: 'Champion', stars: 4, blurb: 'Fast at fighting and at math. The final test.',
      look: { body: '#f43f5e', rim: '#4c0519', accent: '#ffe4e6', glow: '#fb7185' },
      power: 1.1, cdMul: 0.95, speed: 266, turn: 7, react: 0.09, dodge: 0.45, aimErr: 0.07, aggro: 0.8,
      acc: 0.9, stepTime: 7, clashSpeed: 0.95, prefs: ['spear', 'bow', 'railgun', 'sword', 'rocket'] },
    { id: 'mint', name: 'Mint', title: 'Medic', stars: 4, tip: 'Mint heals when you stop hitting her. Keep up the pressure!', skyTip: 'Mint heals when you stop hitting her. Keep up the pressure!', blurb: 'Heals while you are not hitting her, and carries shields and Golden Pies. Keep up the pressure!',
      look: { body: '#f1f5f9', rim: '#0f766e', accent: '#10b981', hat: 'medic' },
      regen: 4, pieAt: 0.6, medic: true, power: 1.05, cdMul: 0.95, speed: 255, turn: 6.5, react: 0.11, dodge: 0.4, aimErr: 0.09, aggro: 0.65,
      acc: 0.88, stepTime: 7.5, clashSpeed: 1.0, prefs: ['pi', 'spear', 'sword', 'minigun'] },
    // Secret boss: unlocked by beating Pip, Nova, Blitz and Sigma, then clicking the secret button (bottom right of the lobby).
    { id: 'dude', name: 'The Dude', title: 'Secret Boss', stars: 5, secret: true,
      tip: 'When his cannons glow and the red aim beams point at you, sidestep or dash: one hit knocks you out. His Tiki Totem brings him back once a round.',
      skyTip: 'No cannons here, just the mace, but his Tiki Totem brings him back once a round: knock him out twice.',
      blurb: 'Twin Yara Yara Cannons knock you out in one hit, and his Tiki Totem brings him back once every round. Watch for the aim line and keep moving!',
      look: { body: '#2dd4bf', rim: '#134e4a', accent: '#fef3c7', glow: '#f0abfc', shades: true },
      power: 1, cdMul: 1, speed: 215, turn: 4.5, react: 0.2, dodge: 0.3, aimErr: 0.08, aggro: 0.6,
      acc: 0.95, stepTime: 6, clashSpeed: 0.9, prefs: ['yara'], startWeapon: 'yara', totem: true, killFx: 'unicorns' },
    // Ultimate secret boss: win on Hard against every rival and the Dude, then click the hidden button (bottom left of the lobby).
    { id: 'poo', name: 'Poo Poo Head', title: 'Ultimate Secret Boss', stars: 5, tip: 'Up close his minigun shreds you. Stay far away: the Ratio Railgun works best. When the green glow starts, run sideways or dash. If time runs out, his revives count as extra health, so you have to knock him out!', skyTip: 'When he flies up, get out from under him: his dive SMASH knocks you out in one hit. If time runs out, his revives count as extra health.', secret: true,
      blurb: 'His Poo-Poo Minigun knocks you out in one hit, and he gets back up 5 times. Watch the green glow, then run sideways or dash!',
      look: { body: '#a16207', rim: '#451a03', accent: '#fef3c7', glow: '#84cc16', skin: 0xf8fafc, pants: 0x3b1d06, poo: true },   // skin = white cartoon gloves
      power: 1, cdMul: 1, speed: 205, turn: 3.2, react: 0.22, dodge: 0.25, aimErr: 0.06, aggro: 0.6,
      acc: 0.96, stepTime: 6, clashSpeed: 0.85, prefs: ['poogun'], startWeapon: 'poogun',
      revives: 5, reviveScope: 'match', reviveHp: 0.5, reviveSafe: 1.5, killFx: 'poo', smashKO: true,
      sky: { hp: 230, dodge: 0.4, aggro: 0.8, react: 0.18 } },    // Sky Smash: tougher, dodges your dives, launches more
  ];

  const SECTIONS = window.ARENA_SECTIONS || [];
  // Short versions of long questions (short-stems.js); the original wording stays one click away.
  const SHORT = window.ARENA_SHORT || {};
  const stemOf = p => (SHORT[p.id] ? { en: SHORT[p.id][0], zh: SHORT[p.id][1] } : p.stem);
  // Basic-skill rounds (basics.js): rule card + quick questions, used unless "real AMC problems" is switched on.
  const BASICS = window.ARENA_BASICS;
  const GEN = new Map();                         // generated round id → skill title
  function showStem(prefix, p) {
    $(prefix + '-stem').innerHTML = bi(stemOf(p));
    $(prefix + '-stem').classList.toggle('rule', !!p.quiz);
    const orig = $(prefix + '-orig');
    orig.hidden = !SHORT[p.id]; orig.open = false;
    $(prefix + '-origtxt').innerHTML = SHORT[p.id] ? bi(p.stem) : '';
  }

  // ------------------------------------------------------------------ helpers
  const $ = id => document.getElementById(id);
  const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
  const angDiff = (a, b) => { let d = a - b; while (d > Math.PI) d -= 2 * Math.PI; while (d < -Math.PI) d += 2 * Math.PI; return d; };
  // Each player's save lives in their own profile (db.js); settings and the leaderboard are shared by the device.
  const storeKey = key => (window.DivisDB ? DivisDB.key(key) : 'amc8arena.' + key);
  const store = {
    get(key, fallback) { try { const v = localStorage.getItem(storeKey(key)); return v === null ? fallback : JSON.parse(v); } catch (e) { return fallback; } },
    set(key, value) {
      try { localStorage.setItem(storeKey(key), JSON.stringify(value)); } catch (e) { /* private mode */ }
      if (window.DivisDB) DivisDB.changedKey(key);     // an online account saves it too (cloud.js)
    },
  };
  const FRAC = /\[\[([^\]\/]+)\/([^\]]+)\]\]/g;
  const POWER = /\^\{([0-9a-z]+)\}/g;
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const fmt = s => esc(s).replace(FRAC, '<span class="frac"><span>$1</span><span>$2</span></span>').replace(POWER, '<sup>$1</sup>');
  const plain = s => String(s).replace(FRAC, '$1/$2').replace(POWER, '^$1');
  const bi = o => `<span class="en">${fmt(o.en)}</span>${o.zh && o.zh !== o.en ? `<span class="zh" lang="zh">${fmt(o.zh)}</span>` : ''}`;
  const srcLabel = id => {
    if (GEN.has(id)) return `Skill: ${GEN.get(id).en}`;
    const m = /^(\d{4})Q(\d+)$/.exec(id); return m ? `AMC 8 ${m[1]} · Problem ${m[2]}` : id;
  };
  const stepKind = (i, n) => (i === 0 ? T('Start here', '从这里开始') : i === n - 1 ? T('Finish it', '算出答案') : T('Key step', '关键一步'));
  const secById = id => SECTIONS.find(s => s.id === id) || SECTIONS[0];
  const rivalById = id => RIVALS.find(r => r.id === id) || RIVALS[0];
  const skinById = id => SKINS.find(s => s.id === id) || SKINS[0];
  const fmtTime = t => `${t.toFixed(1)} s`;

  // Credits for one step. Right on the first try: 100 + up to 50 speed bonus.
  // A wrong answer costs more than being slow: one wrong → 20, two wrong → 0.
  // The clock starts after the reading time. Full bonus if you answer within 15 s (step 1) or 10 s (later steps).
  function speedBonus(t, stepIndex) {
    const [full, zero] = stepIndex === 0 ? [15, 50] : [10, 35];
    return Math.round(50 * clamp((zero - t) / (zero - full), 0, 1));
  }
  function stepCredits(first, t, stepIndex, wrongs) {
    if (!first) return wrongs === 1 ? 20 : 0;
    return 100 + speedBonus(t, stepIndex);
  }

  // ------------------------------------------------------------------ saved settings
  // Saved values are checked when they are loaded: a save file from someone else could hold anything,
  // and a list that isn't a list would stop the game before the player picker could even open.
  const cleanReward = r => {             // the Poo Poo Head prize
    if (!r || typeof r !== 'object') return null;
    const v = { lives: clamp(Math.floor(Number(r.lives)) || 0, 0, 9), infinite: !!r.infinite };
    return v.lives || v.infinite ? v : null;
  };
  const strList = (v, fb) => (Array.isArray(v) ? v.filter(x => typeof x === 'string') : fb);
  const save = {
    name: String(store.get('name', '') || '').slice(0, 16),
    section: store.get('section', SECTIONS[0] && SECTIONS[0].id),
    rival: store.get('rival', 'pip'),
    skin: store.get('skin', 'cobalt'),
    skins: strList(store.get('skins', null), ['cobalt']),
    coins: Math.max(0, Math.floor(Number(store.get('coins', 0))) || 0),
    zh: store.get('zh', false),
    mute: store.get('mute', false),
    board: (v => (Array.isArray(v) ? v.filter(e => e && typeof e === 'object') : []))(store.get('board', [])),
    beaten: strList(store.get('beaten', null), []),      // rivals you have won a match against
    secret: store.get('secret', false),   // the Dude has been unlocked
    beatenHard: store.get('beatenHard', null),   // rivals (and the Dude) you have won a match against on Hard
    poo: store.get('poo', false),                // Poo Poo Head has been unlocked
    reward: cleanReward(store.get('reward', null)),   // prize for beating Poo Poo Head, used by the next match: { lives, infinite }
    diff: store.get('diff', 'normal'),
    real: store.get('real', false),       // true = real AMC 8 contest problems instead of basic-skill rounds
    mode: store.get('mode', 'classic'),   // 'classic' (all weapons) or 'sky' (Sky Smash: mace, gust charges, glider)
  };
  // Three difficulty levels: they change how the rival fights and how fast it answers in a clash.
  const DIFFS = {
    easy: { label: 'Easy', blurb: 'Rivals hit softer, react slower and take longer in clashes.', power: 0.7, cdMul: 1.3, speed: 0.88, react: 1.7, aimErr: 1.8, dodge: 0.5, acc: 0.85, stepTime: 1.3, clash: 1.5 },
    normal: { label: 'Normal', blurb: 'The usual fight.', power: 1, cdMul: 1, speed: 1, react: 1, aimErr: 1, dodge: 1, acc: 1, stepTime: 1, clash: 1 },
    hard: { label: 'Hard', blurb: 'Rivals hit harder, dodge more, aim better and answer faster.', power: 1.25, cdMul: 0.85, speed: 1.08, react: 0.65, aimErr: 0.6, dodge: 1.4, acc: 1.08, stepTime: 0.8, clash: 0.8 },
  };
  if (!DIFFS[save.diff]) save.diff = 'normal';
  function withDifficulty(r, key) {
    const d = DIFFS[key];
    return Object.assign({}, r, {
      diff: key, power: r.power * d.power, cdMul: r.cdMul * d.cdMul, speed: r.speed * d.speed, react: r.react * d.react,
      aimErr: r.aimErr * d.aimErr, dodge: Math.min(0.75, r.dodge * d.dodge), acc: Math.min(0.98, r.acc * d.acc),
      stepTime: r.stepTime * d.stepTime, clashSpeed: r.clashSpeed * d.clash,
    });
  }
  if (!save.skins.includes(save.skin)) save.skin = 'cobalt';
  const NORMAL_RIVALS = RIVALS.filter(r => !r.secret);
  // The Dude: win against the original four (any difficulty), then click the totem at the bottom right of the lobby.
  const DUDE_GOAL = ['pip', 'nova', 'blitz', 'sigma'];
  if (JSON.stringify(store.get('reward', null)) !== JSON.stringify(save.reward)) store.set('reward', save.reward);
  const allBeaten = () => DUDE_GOAL.every(id => save.beaten.includes(id));
  // Poo Poo Head: win on Hard against every rival and the Dude, then click the hidden button at the bottom left.
  const HARD_GOAL = NORMAL_RIVALS.map(r => r.id).concat('dude');
  // Hard wins are saved from 2026-12-16 on; earlier ones are read back from the leaderboard (it keeps the best 30).
  if (!Array.isArray(save.beatenHard)) {
    save.beatenHard = [];
    for (const e of save.board) {
      const r = e.won && e.diff === 'hard' && RIVALS.find(x => x.name === e.rival);
      if (r && !save.beatenHard.includes(r.id)) save.beatenHard.push(r.id);
    }
    store.set('beatenHard', save.beatenHard);
  }
  const hardCount = () => HARD_GOAL.filter(id => save.beatenHard.includes(id)).length;
  const pooReady = () => hardCount() === HARD_GOAL.length;
  const unlocked = r => !r.secret || (r.id === 'poo' ? !!save.poo : !!save.secret);
  if (!unlocked(rivalById(save.rival))) save.rival = 'pip';

  // ------------------------------------------------------------------ sound (tiny synth blips)
  let actx = null;
  const SFX = {
    hit: [220, 90, 0.08, 'square', 0.05], swing: [520, 300, 0.06, 'triangle', 0.025], dash: [300, 720, 0.08, 'sine', 0.04],
    ok: [660, 990, 0.14, 'triangle', 0.07], bad: [200, 120, 0.18, 'sawtooth', 0.045], clash: [110, 440, 0.4, 'sawtooth', 0.06],
    blast: [160, 40, 0.32, 'square', 0.07], shot: [720, 480, 0.05, 'square', 0.025], win: [523, 1046, 0.4, 'triangle', 0.08],
    charge: [200, 600, 0.45, 'sine', 0.05], buy: [880, 1320, 0.1, 'triangle', 0.05],
    boom: [130, 45, 0.4, 'square', 0.08], revive: [260, 1040, 0.6, 'triangle', 0.08],
  };
  function sfx(type) {
    if (save.mute) return;
    const p = SFX[type];
    if (!p) return;
    try {
      actx = actx || new (window.AudioContext || window.webkitAudioContext)();
      const t = actx.currentTime, o = actx.createOscillator(), g = actx.createGain();
      o.type = p[3];
      o.frequency.setValueAtTime(p[0], t);
      o.frequency.exponentialRampToValueAtTime(p[1], t + p[2]);
      g.gain.setValueAtTime(p[4], t);
      g.gain.exponentialRampToValueAtTime(0.0001, t + p[2]);
      o.connect(g).connect(actx.destination);
      o.start(t); o.stop(t + p[2] + 0.02);
    } catch (e) { /* audio not available */ }
  }

  // ------------------------------------------------------------------ state
  const S = {
    mode: 'lobby',      // lobby | armory | shop | fight | clash | paused | summary
    match: null,        // the current match
    aq: null,           // armory question state
    cl: null,           // clash state
    f: null,            // fight state (fighters, projectiles, effects)
    pending: null,      // delayed UI step (auto-advance after a right answer)
    clock: 0,
  };
  // yaw = where you look on the arena map (same angle as a fighter's face); pitch = looking up / down (only for the camera)
  const input = { keys: new Set(), yaw: 0, pitch: 0, down: false, dashQ: false, ultQ: false, gustQ: null };
  const MOUSE_SENS = 0.0024, TURN_SPEED = 2.6;

  // ------------------------------------------------------------------ canvases: 3D view underneath, HUD on top
  const view3d = $('cv'), hud = $('hud'), ctx = hud.getContext('2d');
  let dpr = 1;
  function resize() {
    dpr = Math.min(2, window.devicePixelRatio || 1);
    hud.width = W * dpr; hud.height = H * dpr;
  }
  resize();
  window.addEventListener('resize', resize);
  // Graphics: "high" = sun shadows, sharp screen, cheering crowd; "low" = for slow laptops. Changing it reloads the page.
  const gfx = store.get('gfx', 'high') === 'low' ? 'low' : 'high';
  const has3d = !!(window.ArenaView && window.ArenaView.init && window.ArenaView.init(view3d, { AR, PILLARS, WEAPONS, RAINBOW, ULT_R, ULT_WIND, W, H, quality: gfx }));

  // Pointer lock: the mouse turns your view instead of moving a cursor. Esc gives the mouse back (and pauses).
  let expectUnlock = false;
  const locked = () => document.pointerLockElement === hud;
  function requestLock() {
    if (locked() || !hud.requestPointerLock) return;
    try { const p = hud.requestPointerLock(); if (p && p.catch) p.catch(() => {}); } catch (e) { /* not allowed here */ }
  }
  function releaseLock() {
    if (!locked()) return;
    expectUnlock = true;
    document.exitPointerLock();
  }
  document.addEventListener('pointerlockchange', () => {
    if (!locked()) {
      if (!expectUnlock && S.mode === 'fight') pause();
      expectUnlock = false;
    }
  });
  document.addEventListener('mousemove', e => {
    if (!locked() || S.mode !== 'fight') return;
    input.yaw += e.movementX * MOUSE_SENS;
    input.pitch = clamp(input.pitch - e.movementY * MOUSE_SENS, -1.35, 1.2);   // look far down to throw a gust at your feet
  });

  // ------------------------------------------------------------------ overlays
  const OVERLAYS = ['lobby', 'armory', 'shop', 'clash', 'pause', 'summary'];
  function showOverlay(name) {
    releaseLock();                           // menus and questions need the mouse pointer back
    const el = $('ov-' + name), fresh = !el || el.hidden;
    for (const o of OVERLAYS) $('ov-' + o).hidden = o !== name;
    if (el && fresh) el.scrollTop = 0;       // a screen opens at the top; redrawing the one you are on (lobby picks) keeps your place
  }
  function hideOverlays() { for (const o of OVERLAYS) $('ov-' + o).hidden = true; }

  function later(fn, ms) {
    S.pending = fn;
    setTimeout(() => { if (S.pending === fn) { S.pending = null; fn(); } }, ms);
  }
  function flush() { const fn = S.pending; S.pending = null; if (fn) fn(); }

  // ------------------------------------------------------------------ lobby
  function renderLobby() {
    S.mode = 'lobby';
    showOverlay('lobby');
    $('in-name').value = save.name;
    $('lb-coins').textContent = `● ${save.coins} coins`;

    $('sec-list').innerHTML = SECTIONS.map(s => `
      <button type="button" class="pick" data-sec="${esc(s.id)}" aria-pressed="${s.id === save.section}">
        <small>Section ${esc(s.id)} · ${save.real || !BASICS ? s.problems.length + ' contest problems' : BASICS.count(s.id) + ' basic skills'}</small>
        <strong>${esc(s.title.en)}</strong><span class="zh" lang="zh">${esc(s.title.zh)}</span>
      </button>`).join('');

    $('rival-list').innerHTML = RIVALS.filter(unlocked).map(r => {
      const beaten = save.beaten.includes(r.id), hard = save.beatenHard.includes(r.id);
      const stars = r.secret ? '★★★★★' : '★'.repeat(r.stars) + '☆'.repeat(4 - r.stars);
      return `<button type="button" class="pick rival ${r.secret ? 'boss' : ''} ${r.id === 'poo' ? 'poo' : ''}" data-rival="${r.id}" aria-pressed="${r.id === save.rival}">
        <canvas width="128" height="128" data-portrait="${r.id}"></canvas>
        <strong>${esc(r.name)} <small>· ${esc(r.title)}</small></strong>
        <span class="stars" aria-label="${r.secret ? 5 : r.stars} stars">${stars}${beaten ? ` <span class="beaten">✓ Beaten${hard ? ' on Hard' : ''}</span>` : ''}</span>
        <small>${esc(r.blurb)}</small>
      </button>`;
    }).join('');
    for (const c of document.querySelectorAll('[data-portrait]')) {
      const r = rivalById(c.dataset.portrait);
      drawPortrait(c, r.look, r.startWeapon || 'staff', 0.72);
    }
    $('btn-secret').classList.toggle('awake', allBeaten() && !save.secret);
    const rw = save.reward;                    // prize from beating Poo Poo Head, waiting for the next match
    $('lb-reward').hidden = !rw;
    if (rw) $('lb-reward').innerHTML = `🏆 <b>Prize ready:</b> your next match has <b>${Number(rw.lives)} extra lives</b>${rw.infinite ? ' and <b>infinite credits</b> in the shop' : ''}.`;
    $('diff-list').innerHTML = Object.entries(DIFFS).map(([k, d]) =>
      `<button type="button" class="pick diff" data-diff="${k}" aria-pressed="${k === save.diff}"><strong>${d.label}</strong><small>${esc(d.blurb)}</small></button>`).join('');
    $('in-real').checked = !!save.real;
    $('mode-list').innerHTML = [
      ['classic', 'Classic Arena', 'All 16 weapons, bow, pies and hotbar.'],
      ['sky', 'Sky Smash', 'Gravity Mace, Gust Charges and a glider. Launch up, then dive for a SMASH.'],
    ].map(([k, t, b]) => `<button type="button" class="pick diff" data-mode="${k}" aria-pressed="${k === save.mode}"><strong>${t}</strong><small>${b}</small></button>`).join('');

    $('skin-list').innerHTML = SKINS.map(s => {
      const owned = save.skins.includes(s.id);
      const label = owned ? (s.id === save.skin ? 'Wearing' : 'Wear') : `Unlock · ● ${s.price}`;
      const disabled = !owned && save.coins < s.price;
      return `<button type="button" class="pick skin" data-skin="${s.id}" aria-pressed="${s.id === save.skin}" ${disabled ? 'disabled style="opacity:.55;cursor:not-allowed"' : ''}>
        <canvas width="104" height="104" data-skinp="${s.id}"></canvas><strong>${esc(s.name)}</strong><small>${label}</small></button>`;
    }).join('');
    for (const c of document.querySelectorAll('[data-skinp]')) drawPortrait(c, skinById(c.dataset.skinp), 'staff', 0.72);

    $('lobby-board').innerHTML = boardHtml(null);
  }

  function boardHtml(highlight) {
    const rows = save.board.slice(0, 8);
    if (!rows.length) return '<div class="muted" style="font-size:14px">No matches yet. Play one to get on the board.</div>';
    return `<table class="board"><thead><tr><th>#</th><th>Name</th><th class="num">Math score</th><th class="num">Accuracy</th><th class="num">Avg / step</th><th>vs</th><th>Result</th></tr></thead><tbody>${
      rows.map((e, i) => `<tr class="${e === highlight || (highlight && e.date === highlight.date) ? 'me' : ''}"><td>${i + 1}</td><td>${esc(e.name)}</td><td class="num">${Number(e.score) || 0}</td><td class="num">${Math.round(Number(e.acc) * 100) || 0}%</td><td class="num">${(Number(e.avg) || 0).toFixed(1)} s</td><td>${esc(e.rival)} · ${esc(e.sec)}${e.diff ? ' · ' + esc(DIFFS[e.diff] ? DIFFS[e.diff].label : e.diff) : ''}</td><td>${e.won ? 'Won' : 'Lost'} ${esc(e.rounds)}</td></tr>`).join('')
    }</tbody></table>`;
  }

  document.addEventListener('click', e => {
    const sec = e.target.closest('[data-sec]');
    if (sec) { save.section = sec.dataset.sec; store.set('section', save.section); renderLobby(); return; }
    const riv = e.target.closest('[data-rival]');
    if (riv) { save.rival = riv.dataset.rival; store.set('rival', save.rival); renderLobby(); return; }
    const md = e.target.closest('[data-mode]');
    if (md) { save.mode = md.dataset.mode; store.set('mode', save.mode); renderLobby(); return; }
    const df = e.target.closest('[data-diff]');
    if (df) { save.diff = df.dataset.diff; store.set('diff', save.diff); renderLobby(); return; }
    const sk = e.target.closest('[data-skin]');
    if (sk && !sk.disabled) {
      const s = skinById(sk.dataset.skin);
      if (!save.skins.includes(s.id)) {
        if (save.coins < s.price) return;
        save.coins -= s.price; save.skins.push(s.id);
        store.set('coins', save.coins); store.set('skins', save.skins); sfx('buy');
        if (window.DivisDB) DivisDB.addEvent({ k: 'skin', id: s.id, price: s.price });   // prize log: when it was unlocked
      }
      save.skin = s.id; store.set('skin', save.skin); renderLobby();
      return;
    }
    const buy = e.target.closest('[data-buy]');
    if (buy) { shopAction(buy.dataset.buy); return; }
    const act = e.target.closest('[data-act]');
    if (act && S.mode === 'armory') { armoryAct(act.dataset.act); return; }
    const opt = e.target.closest('.opt');
    if (opt && !opt.disabled) {
      if (S.mode === 'armory') answerArmory(opt.dataset.k);
      else if (S.mode === 'clash') answerClash(opt.dataset.k);
    }
  });
  $('in-name').addEventListener('input', e => { save.name = e.target.value.trim().slice(0, 16); store.set('name', save.name); });
  $('in-real').addEventListener('change', e => { save.real = e.target.checked; store.set('real', save.real); renderLobby(); });
  $('btn-start').addEventListener('click', () => newMatch());
  let secretTimer = 0;
  $('btn-secret').addEventListener('click', () => {
    const msg = $('secret-msg');
    clearTimeout(secretTimer);
    if (save.secret) {
      save.rival = 'dude'; store.set('rival', save.rival); renderLobby();
      msg.textContent = 'The Dude is waiting.';
    } else if (allBeaten()) {
      save.secret = true; save.rival = 'dude';
      store.set('secret', true); store.set('rival', save.rival);
      sfx('revive');
      renderLobby();
      msg.textContent = 'A secret rival appears: The Dude!';
    } else {
      const n = DUDE_GOAL.filter(id => save.beaten.includes(id)).length;
      msg.textContent = `Locked. Beat Pip, Nova, Blitz and Sigma first (${n}/${DUDE_GOAL.length}).`;
      sfx('bad');
    }
    msg.hidden = false; msg.scrollIntoView({ block: 'nearest' });
    secretTimer = setTimeout(() => { msg.hidden = true; }, 3000);
  });
  // Poo Poo Head's button: bottom left of the lobby, almost invisible on purpose (it never glows)
  let secret2Timer = 0;
  $('btn-secret2').addEventListener('click', () => {
    const msg = $('secret2-msg');
    clearTimeout(secret2Timer);
    if (save.poo) {
      save.rival = 'poo'; store.set('rival', save.rival); renderLobby();
      msg.textContent = 'Poo Poo Head is waiting… and he smells it.';
    } else if (pooReady()) {
      save.poo = true; save.rival = 'poo';
      store.set('poo', true); store.set('rival', save.rival);
      sfx('revive');
      renderLobby();
      msg.textContent = 'Something stinky appears: Poo Poo Head!';
    } else {
      msg.textContent = `Locked. Win on Hard against every rival and The Dude (${hardCount()}/${HARD_GOAL.length}).`;
      sfx('bad');
    }
    msg.hidden = false; msg.scrollIntoView({ block: 'nearest' });
    secret2Timer = setTimeout(() => { msg.hidden = true; }, 3500);
  });
  $('aq-next').addEventListener('click', () => openShop());
  $('aq-ready').addEventListener('click', () => finishArmoryReading());
  $('cl-ready').addEventListener('click', () => finishClashReading());
  $('sh-fight').addEventListener('click', () => startRound());
  $('cl-next').addEventListener('click', () => endClash());
  $('ps-resume').addEventListener('click', () => resume());
  $('ps-quit').addEventListener('click', () => { S.match = null; S.f = null; renderLobby(); });
  $('sm-lobby').addEventListener('click', () => { S.f = null; renderLobby(); });
  $('sm-again').addEventListener('click', () => newMatch());

  function applyToggles() {
    document.body.classList.toggle('zh-on', !!save.zh);
    $('tg-zh').setAttribute('aria-pressed', String(!!save.zh));
    $('tg-sound').setAttribute('aria-pressed', String(!save.mute));
    $('tg-sound').textContent = save.mute ? 'Sound off' : 'Sound on';
    const g = store.get('gfx', 'high') === 'low' ? 'low' : 'high';
    $('tg-gfx').setAttribute('aria-pressed', String(g === 'high'));
    $('tg-gfx').textContent = g === gfx ? `Graphics: ${g === 'high' ? 'High' : 'Low'}` : `Graphics: ${g === 'high' ? 'High' : 'Low'} (after reload)`;
  }
  $('tg-zh').addEventListener('click', () => { save.zh = !save.zh; store.set('zh', save.zh); applyToggles(); });
  $('tg-sound').addEventListener('click', () => { save.mute = !save.mute; store.set('mute', save.mute); applyToggles(); });
  $('tg-gfx').addEventListener('click', () => {
    store.set('gfx', store.get('gfx', 'high') === 'low' ? 'high' : 'low');
    if (!S.match) location.reload();          // the 3D scene is built once, so it needs a fresh start
    else applyToggles();                      // mid-match: don't throw the match away, switch next time the page loads
  });

  // ------------------------------------------------------------------ match
  function newMatch() {
    if (window.DivisCloud && !DivisCloud.mayPlay()) return;      // online accounts are on and nobody is logged in: the login screen opens
    const sec = secById(save.section), base = rivalById(save.rival),
      rival = withDifficulty(save.mode === 'sky' && base.sky ? Object.assign({}, base, base.sky) : base, save.diff);   // some rivals fight differently in Sky Smash
    S.match = {
      diff: save.diff,
      mode: save.mode === 'sky' ? 'sky' : 'classic',
      extraGusts: { p: 0, r: 0 },           // Sky Smash: gust charges bought in the shop for the next round
      totem: false,                         // you own a Tiki Tiki Totem (kept until it saves you)
      pies: { p: 0, r: 0 },                 // Golden Pies (healing), kept until eaten
      sec, rival, round: 0,
      wins: { p: 0, r: 0 },
      credits: { p: 0, r: 0 },
      owned: { p: new Set(['staff']), r: new Set(['staff', ...(rival.startWeapon ? [rival.startWeapon] : [])]) },
      equip: { p: 'staff', r: rival.startWeapon || 'staff' },
      shield: { p: false, r: false },
      used: new Set(), clashUsed: new Set(),
      pool: problemPool(sec, save.diff),
      ptrKey: 'ptr.' + sec.id + '.' + save.diff,
      steps: [], clashes: [],
      rivalMath: { steps: 0, first: 0, time: 0 }, rivalLast: null, rivalBought: null,
      results: [],
      // prize for beating Poo Poo Head: extra lives for you and a shop that never runs out (this match only)
      reward: save.reward || null,
      lives: save.reward ? save.reward.lives || 0 : 0,
      infinite: !!(save.reward && save.reward.infinite),
      revives: rival.revives || 0,          // Poo Poo Head's comebacks (see knockedOut)
    };
    S.match.ptr = (store.get(S.match.ptrKey, 0) || 0) % S.match.pool.length;
    // basic-skill rounds go through the chapter's skills in order, carrying on from the last match
    S.match.real = !!save.real || !BASICS;
    S.match.skillKey = 'skill.' + sec.id;
    S.match.skillIdx = store.get(S.match.skillKey, 0) || 0;
    S.f = null;
    startArmory();
  }

  // Shorter questions first. Easy only uses short questions, Normal short and medium ones, Hard all of them.
  // Lengths are measured on the short versions the game shows.
  const POOL_LIMIT = { easy: 95, normal: 130, hard: Infinity };
  const qLen = p => plain(stemOf(p).en).length + 30 * (p.steps.length - 3);
  function problemPool(sec, diff) {
    const sorted = sec.problems.slice().sort((a, b) => qLen(a) - qLen(b));
    const pool = sorted.filter(p => plain(stemOf(p).en).length <= POOL_LIMIT[diff]);
    return pool.length >= 3 ? pool : sorted.slice(0, 3);
  }

  function takeProblem() {
    const m = S.match;
    if (!m.real) {                                // one skill: rule card + 3 quick questions
      const p = BASICS.makeSet(m.sec.id, m.diff, m.skillIdx);
      m.skillIdx = (m.skillIdx + 1) % BASICS.count(m.sec.id);
      store.set(m.skillKey, m.skillIdx);
      GEN.set(p.id, p.title);
      return p;
    }
    const list = m.pool;
    for (let k = 0; k < list.length; k++) {
      const i = (m.ptr + k) % list.length;
      if (!m.used.has(list[i].id)) {
        m.used.add(list[i].id);
        m.ptr = (i + 1) % list.length;
        store.set(m.ptrKey, m.ptr);   // the next match carries on with new problems
        return list[i];
      }
    }
    m.used.clear();
    return takeProblem();
  }

  // Clashes use the shortest question that has not come up yet.
  function takeClashProblem() {
    const m = S.match;
    if (!m.real) { const p = BASICS.makeClash(m.sec.id, m.diff); GEN.set(p.id, p.title); return p; }   // one quick question
    const list = m.pool;
    let pool = list.filter(p => !m.used.has(p.id) && !m.clashUsed.has(p.id));
    if (!pool.length) pool = list.filter(p => !m.clashUsed.has(p.id));
    if (!pool.length) { m.clashUsed.clear(); pool = list.slice(); }
    const p = pool[0];
    m.clashUsed.add(p.id);
    return p;
  }

  // ------------------------------------------------------------------ armory (one problem, step by step)
  function startArmory() {
    const m = S.match;
    m.round++;
    const prob = takeProblem();
    S.aq = { prob, si: 0, wrongs: 0, tried: new Set(), t0: 0, readLeft: 0, total: 0, done: false, busy: false, lastKey: null, msg: '' };
    simulateRivalMath(prob);
    S.mode = 'armory';
    showOverlay('armory');
    $('aq-round').textContent = `Armory · Round ${m.round}`;
    $('aq-src').innerHTML = prob.quiz
      ? `Section ${esc(m.sec.id)} · Skill: <b>${esc(prob.title.en)}</b><span class="zh zh-inline" lang="zh"> ${esc(prob.title.zh)}</span>`
      : esc(`${srcLabel(prob.id)} · Section ${m.sec.id}`);
    showStem('aq', prob);
    $('aq-fig').innerHTML = figureHtml(prob);
    $('aq-next').hidden = true;
    beginStep();
  }

  function figureHtml(prob) {
    if (prob.figure) {
      const src = 'img/' + prob.figure.source.split('/').pop();
      return `<img src="${esc(src)}" alt="${esc(prob.figure.description.en)}">`;
    }
    if (prob.grid) {
      const cols = prob.grid[0].length;
      return `<div class="grid-fig" style="grid-template-columns:repeat(${cols},auto)" role="img" aria-label="Number grid">${
        prob.grid.flat().map(n => `<span>${n}</span>`).join('')}</div>`;
    }
    return '';
  }

  function beginStep() {
    const a = S.aq;
    a.wrongs = 0; a.retries = 0; a.tried = new Set(); a.msg = ''; a.lastKey = null;
    a.readLeft = a.si === 0 ? READ_FIRST : READ_STEP;
    a.t0 = performance.now();
    renderArmory();
    startReading('aq', a.readLeft);
  }

  // Reading time: answers are blurred and the clock waits. "I'm ready" ends it early.
  function startReading(prefix, seconds) {
    const bar = $(prefix + '-lock');
    bar.style.setProperty('--lock', seconds * 1000 + 'ms');
    bar.classList.remove('run'); void bar.offsetWidth; bar.classList.add('run');
    $(prefix + '-opts').classList.add('reading');
    $(prefix + '-read').hidden = false;
    $(prefix + '-readtxt').textContent = `Read first: answers in ${Math.ceil(seconds)} s`;
  }
  function stopReading(prefix) {
    $(prefix + '-opts').classList.remove('reading');
    $(prefix + '-read').hidden = true;
    const bar = $(prefix + '-lock'); bar.classList.remove('run');
  }
  function finishArmoryReading() {
    const a = S.aq;
    if (!a || a.readLeft <= 0) return;
    a.readLeft = 0; a.t0 = performance.now();     // the answer clock starts now
    stopReading('aq');
    updateArmoryClock();
  }
  function updateArmory(dt) {
    const a = S.aq;
    if (a && !a.done && a.readLeft > 0) {
      a.readLeft -= dt;
      $('aq-readtxt').textContent = `Read first: answers in ${Math.max(1, Math.ceil(a.readLeft))} s`;
      if (a.readLeft <= 0) { a.readLeft = 1e-6; finishArmoryReading(); }
    }
    updateArmoryClock();
  }

  function optionsHtml(step, tried, rightKey) {
    return ['A', 'B', 'C'].map((k, i) => {
      const o = step.options[k];
      const cls = tried.has(k) ? 'wrong' : rightKey === k ? 'right' : '';
      return `<button type="button" class="opt ${cls}" data-k="${k}" ${tried.has(k) || rightKey ? 'disabled' : ''} aria-keyshortcuts="${i + 1}">
        <span class="k">${k}</span><span>${bi(o.text)}</span></button>`;
    }).join('');
  }

  function renderArmory() {
    const a = S.aq, m = S.match, prob = a.prob, n = prob.steps.length;
    $('aq-credits').textContent = `● ${creditsLabel(m)} credits`;
    $('aq-solved').innerHTML = prob.steps.slice(0, a.si).map(s => `<li>${bi(s.takeaway)}</li>`).join('');
    $('aq-stepwrap').classList.toggle('practicing', !!a.practice);
    if (a.practice) { renderPractice(); return; }
    if (a.done) {
      $('aq-stepwrap').hidden = true;
      $('aq-fb').innerHTML = `<div class="ok"><b>Problem cleared!</b> You earned <b class="gold">${a.total} credits</b> this round. ${
        a.firstAll ? 'Every step right on the first try.' : ''}</div>`;
      $('aq-next').hidden = false;
      $('aq-next').focus();
      return;
    }
    $('aq-stepwrap').hidden = false;
    const step = prob.steps[a.si], kind = stepKind(a.si, n);
    $('aq-badge').innerHTML = prob.quiz
      ? `Question ${a.si + 1} of ${n}<span class="zh zh-inline" lang="zh"> 第 ${a.si + 1} 题 / 共 ${n} 题</span>`
      : `Step ${a.si + 1} of ${n} · ${esc(kind.en)}<span class="zh zh-inline" lang="zh"> ${esc(kind.zh)}</span>`;
    $('aq-prompt').innerHTML = bi(step.prompt);
    $('aq-opts').innerHTML = optionsHtml(step, a.tried, a.busy ? step.correct : null);
    $('aq-fb').innerHTML = a.msg;
    focusAct();
    updateArmoryClock();
  }
  // a button in the feedback (Practice →, Next →) takes the keyboard, so Enter or Space presses it
  function focusAct() { const b = $('aq-fb').querySelector('[data-act]'); if (b) b.focus({ preventScroll: true }); }

  function updateArmoryClock() {
    const a = S.aq;
    if (!a || a.done || a.practice) return;
    if (a.readLeft > 0) {                     // still reading: the clock has not started
      $('aq-time').textContent = 'reading…';
      $('aq-sbar').style.width = '100%';
      $('aq-bonus').textContent = '+150';
      return;
    }
    const t = a.busy ? a.answerT : (performance.now() - a.t0) / 1000;
    if (a.busy && a.tried.size) {             // just answered wrong: this question earns nothing (a fresh one may still)
      $('aq-time').textContent = fmtTime(t); $('aq-sbar').style.width = '0%'; $('aq-bonus').textContent = '+0';
      return;
    }
    const bonus = a.wrongs ? 0 : speedBonus(t, a.si);
    $('aq-time').textContent = fmtTime(t);
    $('aq-sbar').style.width = (a.wrongs ? 0 : bonus / 50 * 100) + '%';
    $('aq-bonus').textContent = a.wrongs ? (a.wrongs === 1 ? '+20' : '+0') : `+${100 + bonus}`;
  }

  // No guessing: a wrong answer does not get a second pick on the same question. You see why it was wrong and the
  // right answer, then (once per round) practise PRACTICE_N of the easiest questions of that skill, then get a fresh
  // question of the same kind for a few credits (basic skills; a real AMC step moves on, since it can't be remade).
  const PRACTICE_N = 3;                        // shortened from 10 on 2026-12-09
  function recordStep(a, first, cr, t) {
    const step = a.prob.steps[a.si];
    S.match.steps.push({ round: S.match.round, pid: a.prob.id, si: a.si, n: a.prob.steps.length, t, first, wrongs: a.wrongs, cr, prompt: step.prompt, takeaway: step.takeaway });
  }
  function nextStep() {
    const a = S.aq;
    a.busy = false; a.si++;
    if (a.si >= a.prob.steps.length) { a.done = true; renderArmory(); } else beginStep();
  }
  const canRemake = prob => !!(prob.quiz && prob.skillKey && BASICS.remake);

  function answerArmory(key) {
    const a = S.aq;
    if (!a || a.done || S.mode !== 'armory') return;
    if (a.practice) { answerPractice(key); return; }
    if (a.busy) return;
    const now = performance.now();
    if (a.readLeft > 0 || a.tried.has(key)) return;
    const step = a.prob.steps[a.si], t = (now - a.t0) / 1000;
    if (key === step.correct) {
      const first = a.wrongs === 0, cr = stepCredits(first, t, a.si, a.wrongs);
      S.match.credits.p += cr; a.total += cr; a.busy = true; a.answerT = t;
      if (a.si === 0) a.firstAll = true;
      if (!first) a.firstAll = false;
      recordStep(a, first, cr, t);
      a.msg = `<div class="ok">${first ? 'Right!' : 'Got it.'} <b class="gold">+${cr} credits</b> · ${bi(step.takeaway)}</div>`;
      sfx('ok');
      renderArmory();
      later(nextStep, 1100);
    } else {
      a.wrongs++; a.tried.add(key); a.busy = true; a.answerT = t; a.firstAll = false;
      const hint = step.options[key].hint;
      const next = !a.practiced ? `Practice ${PRACTICE_N} easy ones →` : a.retries < 1 && canRemake(a.prob) ? 'Try a new one →' : 'Next →';
      a.msg = `<div class="hint"><b>Not ${key}.</b> ${hint ? bi(hint) : ''}</div>
        <div class="ok" style="margin-top:8px">The answer is <b>${step.correct}</b>. ${bi(step.takeaway)}</div>
        <div class="row end" style="margin-top:10px"><button class="btn primary" type="button" data-act="${a.practiced ? 'after-wrong' : 'practice'}">${next}</button></div>`;
      sfx('bad');
      renderArmory();                          // shows your pick in red and the right one in green
    }
  }

  // after the explanation (and the practice): a fresh question of the same kind, or on to the next step
  function afterWrong() {
    const a = S.aq;
    if (!a || a.done || a.practice) return;
    const step = a.prob.steps[a.si];
    const fresh = a.retries < 1 && canRemake(a.prob) && BASICS.remake(S.match.sec.id, a.prob.skillKey, step.lv || 0, step.prompt.en);
    if (fresh) {
      a.retries++;
      a.prob.steps[a.si] = fresh;
      a.busy = false; a.tried = new Set(); a.msg = '';
      a.readLeft = READ_STEP; a.t0 = performance.now();
      renderArmory();
      startReading('aq', a.readLeft);
    } else {
      recordStep(a, false, 0, a.answerT || 0);
      nextStep();
    }
  }

  // ---- practice: the easiest questions of the skill, one at a time. Only right answers count toward the ten,
  // so guessing makes it longer, not shorter. No clock and no credits: it's for learning the rule.
  function startPractice() {
    const a = S.aq;
    if (!a || a.practice || a.practiced) return;
    a.practiced = true;
    a.practice = { right: 0, misses: 0, seen: new Set(), q: null, tried: new Set(), busy: false, done: false, msg: '' };
    nextPractice();
  }
  function nextPractice() {
    const P = S.aq.practice;
    P.q = BASICS.practice(S.match.sec.id, S.aq.prob.quiz ? S.aq.prob.skillKey : null, P.seen);
    P.seen.add(BASICS.qKey(P.q));
    P.tried = new Set(); P.busy = false; P.msg = '';
    renderArmory();
  }
  function answerPractice(key) {
    const P = S.aq.practice;
    if (P.busy || P.done || P.tried.has(key)) return;
    const q = P.q;
    P.busy = true;
    if (key === q.correct) {
      P.right++;
      P.msg = `<div class="ok"><b>Right!</b> ${bi(q.takeaway)}</div>`;
      sfx('ok');
      renderArmory();
      later(() => { if (P.right >= PRACTICE_N) { P.done = true; P.busy = false; renderArmory(); } else nextPractice(); }, 800);
    } else {
      P.misses++; P.tried.add(key);
      const hint = q.options[key].hint;
      P.msg = `<div class="hint"><b>Not ${key}.</b> ${hint ? bi(hint) : ''} This one doesn't count.</div>
        <div class="ok" style="margin-top:8px">The answer is <b>${q.correct}</b>. ${bi(q.takeaway)}</div>
        <div class="row end" style="margin-top:10px"><button class="btn primary" type="button" data-act="practice-next">Next →</button></div>`;
      sfx('bad');
      renderArmory();
    }
  }
  function armoryAct(what) {
    const a = S.aq;
    if (!a || a.done) return;
    if (what === 'practice') startPractice();
    else if (what === 'practice-next' && a.practice && !a.practice.done) nextPractice();
    else if (what === 'after-practice' && a.practice && a.practice.done) { a.practice = null; afterWrong(); }
    else if (what === 'after-wrong' && !a.practice) afterWrong();
  }
  function renderPractice() {
    const a = S.aq, P = a.practice;
    const dots = Array.from({ length: PRACTICE_N }, (_, i) => `<i class="${i < P.right ? 'on' : ''}"></i>`).join('');
    $('aq-badge').innerHTML = `Practice · ${P.right} of ${PRACTICE_N} right<span class="zh zh-inline" lang="zh"> 练习：答对 ${P.right} / ${PRACTICE_N}</span>`;
    $('aq-readtxt').textContent = '';
    $('aq-read').hidden = true; $('aq-opts').classList.remove('reading');
    if (P.done) {
      $('aq-prompt').innerHTML = `<span class="pdots">${dots}</span>`;
      $('aq-opts').innerHTML = '';
      const more = a.retries < 1 && canRemake(a.prob);
      $('aq-fb').innerHTML = `<div class="ok"><b>Practice done: ${PRACTICE_N} right!</b> ${more ? 'Now a new question like the one you missed.' : 'Back to the round.'}</div>
        <div class="row end" style="margin-top:10px"><button class="btn primary" type="button" data-act="after-practice">${more ? 'Try a new one →' : 'Next →'}</button></div>`;
    } else {
      $('aq-prompt').innerHTML = `<span class="pdots">${dots}</span>${bi(P.q.prompt)}`;
      $('aq-opts').innerHTML = optionsHtml(P.q, P.tried, P.busy ? P.q.correct : null);   // answered: lock it and show the right one
      $('aq-fb').innerHTML = P.msg;
    }
    focusAct();
  }

  // The rival does not really solve problems: its result is rolled from its profile so it earns credits too.
  function simulateRivalMath(prob) {
    const m = S.match, r = m.rival;
    let total = 0, first = 0, time = 0;
    prob.steps.forEach((s, i) => {
      const t = r.stepTime * (i === 0 ? 1.7 : 1) * (0.75 + Math.random() * 0.5);
      const ok = Math.random() < r.acc;
      const wrongs = ok ? 0 : (Math.random() < 0.65 ? 1 : 2);
      total += stepCredits(ok, t, i, wrongs);
      first += ok ? 1 : 0; time += t;
    });
    m.rivalMath.steps += prob.steps.length; m.rivalMath.first += first; m.rivalMath.time += time;
    m.credits.r += total;
    m.rivalLast = { total, first, n: prob.steps.length, avg: time / prob.steps.length };
    // rival shopping: buy the first preferred weapon it can afford, then maybe a shield
    m.rivalBought = null; m.copied = false;
    // Polly copies the weapon you fought with last round (a copy costs her nothing)
    const mirror = r.copycat && m.mode !== 'sky' && WEAPONS[m.equip.p] && WEAPONS[m.equip.p].price > 0 ? m.equip.p : null;
    if (m.mode === 'sky' && r.copycat) {     // Polly in Sky Smash: copies the extra gust charges you bought (for free)
      m.extraGusts.r = Math.min(SKY.gustExtraMax, m.extraGusts.p); m.copied = m.extraGusts.r > 0;
    } else if (m.mode === 'sky') {            // Sky Smash: no weapons to buy; extra gust charges instead
      m.extraGusts.r = 0;
      while (m.credits.r >= SKY.gustPrice && m.extraGusts.r < 3 && Math.random() < 0.7) { m.credits.r -= SKY.gustPrice; m.extraGusts.r++; }
    } else if (mirror && !m.owned.r.has(mirror)) { m.owned.r.add(mirror); m.rivalBought = mirror; m.copied = true; }
    else for (const id of r.prefs) {
      const w = WEAPONS[id];
      if (!m.owned.r.has(id) && m.credits.r >= w.price) { m.credits.r -= w.price; m.owned.r.add(id); m.rivalBought = id; break; }
    }
    m.equip.r = (mirror && m.owned.r.has(mirror) ? mirror : null)
      || r.prefs.filter(id => m.owned.r.has(id)).sort((a, b) => WEAPONS[b].price - WEAPONS[a].price)[0] || r.startWeapon || 'staff';   // best weapon it owns
    m.shield.r = false;
    if (m.credits.r >= SHIELD_PRICE && (r.medic || Math.random() < 0.5)) { m.credits.r -= SHIELD_PRICE; m.shield.r = true; }
    if (r.medic) while (m.credits.r >= PIE_PRICE && m.pies.r < PIE_MAX) { m.credits.r -= PIE_PRICE; m.pies.r++; }
    else if (m.credits.r >= PIE_PRICE && m.pies.r < 2 && Math.random() < 0.5) { m.credits.r -= PIE_PRICE; m.pies.r++; }
  }

  // ------------------------------------------------------------------ shop
  // The prize for beating Poo Poo Head: one match where the shop never runs out of money.
  const canPay = (m, price) => m.infinite || m.credits.p >= price;
  const pay = (m, price) => { if (!m.infinite) m.credits.p -= price; };
  const creditsLabel = m => (m.infinite ? '∞' : m.credits.p);
  const priceTag = (m, price) => (m.infinite ? 'free' : price);
  function openShop() {
    if (!S.aq || !S.aq.done) return;
    S.mode = 'shop';
    S.match.shield.p = false;
    S.match.extraGusts.p = 0;
    showOverlay('shop');
    renderShop();
    $('sh-fight').focus({ preventScroll: true });   // Enter starts the fight, but the shop opens at the top
  }

  function renderShop() {
    const m = S.match;
    $('sh-title').textContent = `Shop · Round ${m.round}`;
    $('sh-credits').textContent = `● ${creditsLabel(m)} credits`;
    const sky = m.mode === 'sky';
    const firstNow = m.steps.filter(s => s.round === m.round && s.first).length;
    const gustTotal = Math.min(SKY.gustMax, SKY.gustBase + firstNow + m.extraGusts.p);
    const cards = sky ? [`<div class="weapon eq">
        <div class="row"><strong style="color:${WEAPONS.mace.color}">Gravity Mace</strong><button type="button" class="btn" disabled>Equipped</button></div>
        <div class="muted" style="font-size:13.5px">${esc(WEAPONS.mace.blurb)} Hold the attack button while falling: it smashes the moment you reach your rival.</div>
        <div class="stats"><span>Damage 12 + fall bonus</span><span>3 blocks: ${12 + smashBonus(3)}</span><span>8 blocks: ${12 + smashBonus(8)}</span></div>
      </div>`, `<div class="weapon ${m.extraGusts.p ? 'eq' : ''}">
        <div class="row"><strong style="color:#bae6fd">Gust Charges × ${gustTotal}</strong>
          <button type="button" class="btn primary" data-buy="gust" ${m.extraGusts.p >= SKY.gustExtraMax || gustTotal >= SKY.gustMax || !canPay(m, SKY.gustPrice) ? 'disabled' : ''}>+1 · ● ${priceTag(m, SKY.gustPrice)}</button></div>
        <div class="muted" style="font-size:13.5px">You get ${SKY.gustBase} + 1 for every step right first try (${firstNow} this round)${m.extraGusts.p ? ` + ${m.extraGusts.p} bought` : ''}. Right-click or <kbd>G</kbd> throws one where you look; look at your feet (or press <kbd>V</kbd>) to launch yourself up.</div>
      </div>`] : WEAPON_ORDER.map(id => {
      const w = WEAPONS[id], owned = m.owned.p.has(id), eq = m.equip.p === id;
      const btn = owned
        ? `<button type="button" class="btn ${eq ? '' : 'primary'}" data-buy="${id}" ${eq ? 'disabled' : ''}>${eq ? 'Equipped' : 'Equip'}</button>`
        : `<button type="button" class="btn primary" data-buy="${id}" ${!canPay(m, w.price) ? 'disabled' : ''}>Buy · ● ${priceTag(m, w.price)}</button>`;
      return `<div class="weapon ${eq ? 'eq' : ''}">
        <div class="row"><strong style="color:${w.color}">${esc(w.name)}</strong>${btn}</div>
        <div class="muted" style="font-size:13.5px">${esc(w.blurb)}</div>
        <div class="stats"><span>Damage ${w.dmgLabel}</span><span>Speed ${w.speedLabel}</span><span>Reach ${w.reachLabel}</span></div>
      </div>`;
    });
    cards.push(`<div class="weapon ${m.shield.p ? 'eq' : ''}">
      <div class="row"><strong style="color:#67e8f9">Shield</strong>
        <button type="button" class="btn primary" data-buy="shield" ${m.shield.p || !canPay(m, SHIELD_PRICE) ? 'disabled' : ''}>${m.shield.p ? 'Ready' : `Buy · ● ${priceTag(m, SHIELD_PRICE)}`}</button></div>
      <div class="muted" style="font-size:13.5px">Blocks the first ${SHIELD_HP} damage. This round only.</div>
    </div>`);
    cards.push(`<div class="weapon ${m.pies.p ? 'eq' : ''}">
      <div class="row"><strong style="color:#facc15">Golden Pie <span class="muted" style="font-weight:600">× ${m.pies.p}</span></strong>
        <button type="button" class="btn primary" data-buy="pie" ${m.pies.p >= PIE_MAX || !canPay(m, PIE_PRICE) ? 'disabled' : ''}>${m.pies.p >= PIE_MAX ? 'Full' : `Buy · ● ${priceTag(m, PIE_PRICE)}`}</button></div>
      <div class="muted" style="font-size:13.5px">Press <kbd>R</kbd> in a fight to eat one: heals ${PIE_HEAL} and adds ${PIE_GOLD} gold health. Takes ${EAT_TIME} s, so eat somewhere safe. Keeps until eaten (max ${PIE_MAX}).</div>
    </div>`);
    cards.push(`<div class="weapon ${m.totem ? 'eq' : ''}">
      <div class="row"><strong style="color:#4ade80">Tiki Tiki Totem</strong>
        <button type="button" class="btn primary" data-buy="totem" ${m.totem || !canPay(m, TOTEM_PRICE) ? 'disabled' : ''}>${m.totem ? 'Ready' : `Buy · ● ${priceTag(m, TOTEM_PRICE)}`}</button></div>
      <div class="muted" style="font-size:13.5px">Knocked out? The totem brings you back with half your health. Works once, and keeps until it saves you. Then you can buy another.</div>
    </div>`);
    $('sh-weapons').innerHTML = cards.join('');

    const rl = m.rivalLast, r = m.rival;
    const mine = mathTotals(m.steps);
    $('sh-report').innerHTML = `
      <p><b>${esc(r.name)}</b> got ${rl.first} of ${rl.n} steps right first try (about ${rl.avg.toFixed(1)} s each) and earned <b style="color:var(--gold)">${rl.total}</b> credits.
      ${sky ? `${m.copied ? 'Copied your' : 'Bought'} ${m.extraGusts.r} extra gust charge${m.extraGusts.r === 1 ? '' : 's'}${m.shield.r ? ' and a shield' : ''}.` : `${m.rivalBought ? `${m.copied ? 'Copied your' : 'Bought the'} <b>${esc(WEAPONS[m.rivalBought].name)}</b>${m.copied ? '!' : '.'}` : ''} Fighting with the <b>${esc(WEAPONS[m.equip.r].name)}</b>${m.shield.r ? ' and a shield' : ''}.`}</p>
      <p>You so far: ${mine.first} of ${mine.n} steps right first try, ${mine.avg.toFixed(1)} s per step. Round wins: you ${m.wins.p} – ${m.wins.r} ${esc(r.name)}.</p>
      <p class="muted">Steps you got right first try this round also pre-charge your finisher (+12% each).</p>${
        (sky ? r.skyTip : r.tip) ? `<p class="tip">💡 Tip: ${esc(sky ? r.skyTip : r.tip)}</p>` : ''}${
        m.reward ? `<p class="prize">🏆 Prize for beating Poo Poo Head: ${m.infinite ? 'infinite credits (everything is free) and ' : ''}${Number(m.lives)} extra ${m.lives === 1 ? 'life' : 'lives'} left this match.</p>` : ''}`;
    $('sh-fight').textContent = `Fight! · Round ${m.round}`;
  }

  function shopAction(id) {
    const m = S.match;
    if (!m || S.mode !== 'shop') return;
    if (id === 'shield') {
      if (m.shield.p || !canPay(m, SHIELD_PRICE)) return;
      pay(m, SHIELD_PRICE); m.shield.p = true; sfx('buy');
    } else if (id === 'pie') {
      if (m.pies.p >= PIE_MAX || !canPay(m, PIE_PRICE)) return;
      pay(m, PIE_PRICE); m.pies.p++; sfx('buy');
    } else if (id === 'totem') {
      if (m.totem || !canPay(m, TOTEM_PRICE)) return;
      pay(m, TOTEM_PRICE); m.totem = true; sfx('buy');
    } else if (id === 'gust') {
      if (m.extraGusts.p >= SKY.gustExtraMax || !canPay(m, SKY.gustPrice)) return;
      pay(m, SKY.gustPrice); m.extraGusts.p++; sfx('buy');
    } else {
      const w = WEAPONS[id];
      if (!w) return;
      if (!m.owned.p.has(id)) {
        if (!canPay(m, w.price)) return;
        pay(m, w.price); m.owned.p.add(id); sfx('buy');
      }
      m.equip.p = id;
    }
    renderShop();
  }

  function mathTotals(steps) {
    const n = steps.length, first = steps.filter(s => s.first).length;
    const time = steps.reduce((a, s) => a + s.t, 0);
    return { n, first, acc: n ? first / n : 0, avg: n ? time / n : 0, credits: steps.reduce((a, s) => a + s.cr, 0) };
  }

  // ------------------------------------------------------------------ fight
  function makeFighter(side, look, weaponId, ai) {
    return {
      side, look, ai, weapon: WEAPONS[weaponId],
      x: side === 'p' ? AR.x + 170 : AR.x + AR.w - 170, y: MID_Y, r: 22,
      face: side === 'p' ? 0 : Math.PI,
      hp: 200, max: 200, shield: 0, ult: 0, ultT: 0,
      atkCd: 0, swing: 0, swingMax: SWING_T, swingDir: 0, pending: 0,
      dashT: 0, dashCd: 0, dashDx: 0, dashDy: 0, popT: 0,   // popT: Shade's pause after she pops out behind you
      flash: 0, trail: [], moving: false, st: null, totem: false, safe: 0, aimT: 0, burstN: 0, burstT: 0, slowT: 0,   // slowT: Freeze Ray
      z: 0, vz: 0,              // height while jumping
      draw: 0, drawGoal: 1,     // bow string pull, 0 … 1
      eatT: 0, sprint: false, sprintCd: 0, combo: 0,
      // Sky Smash: highest point of the current fall, glider open, gust charges, push from gust bursts
      peak: 0, glide: false, gusts: 0, gustCd: 0, kvx: 0, kvy: 0, pitch: 0, smashArmed: 0,
    };
  }

  const isSky = () => !!(S.match && S.match.mode === 'sky');
  // The floor under a fighter: pillar tops are platforms you can land on.
  function groundAt(f) {
    for (const pl of PILLARS) if (Math.hypot(f.x - pl.x, f.y - pl.y) < pl.r + 4 && f.z >= SKY.pillarTop - 12) return SKY.pillarTop;
    return 0;
  }

  // Hotbar: the weapons you own, in shop order. Switching takes a moment. Sky Smash: just the mace.
  const hotbar = side => (isSky() ? ['mace'] : WEAPON_ORDER.filter(id => S.match.owned[side].has(id)).concat(S.match.owned[side].has('yara') ? ['yara'] : []));
  function switchWeapon(f, id) {
    if (!id || f.weapon.id === id || !WEAPONS[id]) return;
    f.weapon = WEAPONS[id];
    f.atkCd = Math.max(f.atkCd, 0.25); f.draw = 0; f.swing = 0; f.pending = 0; f.aimT = 0;
    if (f.side === 'p') S.match.equip.p = id;
  }

  function startRound() {
    const m = S.match;
    if (!m || S.mode !== 'shop') return;
    hideOverlays();
    const p = makeFighter('p', skinById(save.skin), m.equip.p, null);
    const r = makeFighter('r', m.rival.look, m.equip.r, m.rival);
    if (m.shield.p) p.shield = SHIELD_HP;
    if (m.shield.r) r.shield = SHIELD_HP;
    if (m.rival.hp) r.hp = r.max = m.rival.hp;   // some rivals are tougher than 200
    r.totem = !!m.rival.totem;              // the Dude gets a fresh Tiki Totem every round
    p.totem = m.totem;                      // yours is bought in the shop
    if (m.rival.reviveScope === 'round') m.revives = m.rival.revives || 0;
    const firstThisRound = m.steps.filter(s => s.round === m.round && s.first).length;
    p.ult = Math.min(60, firstThisRound * 12);
    r.ult = Math.min(60, (m.rivalLast ? m.rivalLast.first : 0) * 12);
    if (m.mode === 'sky') {                 // everyone fights with the mace; math earns gust charges
      p.weapon = r.weapon = WEAPONS.mace;
      p.gusts = Math.min(SKY.gustMax, SKY.gustBase + firstThisRound + m.extraGusts.p);
      r.gusts = Math.min(SKY.gustMax, SKY.gustBase + (m.rivalLast ? m.rivalLast.first : 0) + m.extraGusts.r);
    }
    S.f = { p, r, proj: [], fx: [], nums: [], parts: [], unis: [], time: ROUND_TIME, intro: 1.7, over: null, shake: 0 };
    input.down = false; input.dashQ = false; input.ultQ = false;
    input.yaw = 0; input.pitch = 0;          // you start facing your rival
    S.mode = 'fight';
    requestLock();
  }

  // First person: W/S walk forward/back where you look, A/D step sideways, ← / → turn (the mouse turns too).
  // Space jumps, Shift (or double-tap W) sprints, Q dashes, R eats a Golden Pie.
  function playerCtrl(dt) {
    const k = input.keys;
    input.yaw += ((k.has('arrowright') ? 1 : 0) - (k.has('arrowleft') ? 1 : 0)) * TURN_SPEED * dt;
    const fwd = (k.has('w') || k.has('arrowup') ? 1 : 0) - (k.has('s') || k.has('arrowdown') ? 1 : 0);
    const side = (k.has('d') ? 1 : 0) - (k.has('a') ? 1 : 0);
    const cx = Math.cos(input.yaw), cy = Math.sin(input.yaw);
    const c = {
      mx: cx * fwd - cy * side,
      my: cy * fwd + cx * side,
      aim: input.yaw,
      attack: input.down || k.has('j'),
      dash: input.dashQ, ult: input.ultQ, jump: input.jumpQ || k.has(' '), jumpPress: input.jumpQ, eat: input.eatQ,
      sprint: fwd > 0 && (k.has('shift') || input.sprintW),
      // Sky Smash: right-click / G throws a gust where you look; looking far down (or V) launches you up
      gust: input.gustQ, pitch: input.pitch,
    };
    if (c.gust === 'aim' && input.pitch < -0.9) c.gust = 'self';
    input.dashQ = false; input.ultQ = false; input.jumpQ = false; input.eatQ = false; input.gustQ = null;
    return c;
  }

  function lineBlocked(ax, ay, bx, by) {
    for (const pl of PILLARS) {
      const dx = bx - ax, dy = by - ay, l2 = dx * dx + dy * dy || 1;
      const t = clamp(((pl.x - ax) * dx + (pl.y - ay) * dy) / l2, 0, 1);
      const px = ax + dx * t - pl.x, py = ay + dy * t - pl.y;
      if (px * px + py * py < (pl.r + 6) * (pl.r + 6)) return true;
    }
    return false;
  }

  function aiCtrl(f, o, dt) {
    const P = f.ai;
    const st = f.st || (f.st = { strafe: Math.random() < 0.5 ? 1 : -1, strafeT: 1 + Math.random() * 2, inRange: 0, seenUlt: false, dodgeT: -1, dodgeDir: 0, retreatT: 0, seen: new WeakSet() });
    const dx = o.x - f.x, dy = o.y - f.y, d = Math.hypot(dx, dy) || 1, ux = dx / d, uy = dy / d, ang = Math.atan2(dy, dx);
    // hotbar: a ranged weapon when far away, the best melee weapon up close (the Dude keeps his cannons)
    st.switchT = (st.switchT || 0) - dt;
    if (st.switchT <= 0 && !P.startWeapon && !P.copycat) {          // (Polly sticks to the weapon she copied)
      st.switchT = 0.5;
      const own = hotbar('r'), best = list => list.sort((a, b) => WEAPONS[b].price - WEAPONS[a].price)[0];
      const rangedOwn = own.filter(id => WEAPONS[id].kind === 'shot'), meleeOwn = own.filter(id => WEAPONS[id].kind === 'melee');
      const pick = P.ranger ? (rangedOwn.length ? best(rangedOwn) : null)     // Boom never puts his explosives away
        : d > 230 && rangedOwn.length ? best(rangedOwn) : d < 170 ? best(meleeOwn) : null;
      if (pick && f.draw <= 0) switchWeapon(f, pick);
    }
    const w = f.weapon, ranged = w.kind === 'shot';
    let aimAng = ang;
    if (P.lead) {                         // Boom aims where you are going
      trackVel(st, o, dt);
      if (ranged && w.speed) {
        const sp = w.speedMax ? w.speed + (w.speedMax - w.speed) * (f.draw > 0 ? f.drawGoal : 0.78) : w.speed;   // see fireArrow
        const t = Math.min(1.2, d / sp); aimAng = Math.atan2(o.y + st.vy * t - f.y, o.x + st.vx * t - f.x);
      }
    }
    const c = { mx: 0, my: 0, aim: aimAng, attack: false, dash: false, ult: false, dashDir: null, jump: false, sprint: false, eat: false };

    st.strafeT -= dt;
    if (st.strafeT <= 0) { st.strafe = Math.random() < 0.2 ? 0 : (Math.random() < 0.5 ? 1 : -1); st.strafeT = 1.1 + Math.random() * 2.2; }
    if (st.retreatT > 0) st.retreatT -= dt;

    const want = w.aiRange || (ranged ? 320 : Math.max(44, w.range * 0.72));
    let radial = d > want + 18 ? 1 : d < want - 34 ? (ranged ? -1 : -0.5) : 0;
    if (st.retreatT > 0) radial = -1;
    const strafeW = ranged ? 0.9 : 0.55;
    c.mx = ux * radial - uy * st.strafe * strafeW;
    c.my = uy * radial + ux * st.strafe * strafeW;
    for (const pl of PILLARS) {            // steer around pillars
      const px = f.x - pl.x, py = f.y - pl.y, pd = Math.hypot(px, py) || 1;
      if (pd < pl.r + f.r + 42) { c.mx += px / pd * 1.3; c.my += py / pd * 1.3; }
    }
    const margin = 70;                      // and away from walls
    if (f.x < AR.x + margin) c.mx += 1; if (f.x > AR.x + AR.w - margin) c.mx -= 1;
    if (f.y < AR.y + margin) c.my += 1; if (f.y > AR.y + AR.h - margin) c.my -= 1;

    // attack when lined up and in range, after a reaction delay
    const facing = Math.abs(angDiff(f.face, aimAng));
    let canHit;
    if (ranged) canHit = d < w.range && facing < (w.aimTol || 0.16) && !lineBlocked(f.x, f.y, o.x, o.y);
    else canHit = d <= w.range + o.r - 4 && facing < w.arc / 2;
    st.inRange = canHit ? st.inRange + dt : 0;
    if (canHit && st.inRange > P.react && f.atkCd <= 0) {
      c.attack = true;
      if (Math.random() > P.aggro) st.retreatT = 0.55;
    }
    if (w.bow && f.draw > 0 && facing < 0.4) c.attack = true;          // keep pulling the string
    // jump in for critical hits, sprint to close the gap, eat a pie when hurt and safe
    if (!ranged && d < w.range + 70 && f.z <= 0 && Math.random() < P.aggro * 1.3 * dt) c.jump = true;
    c.sprint = radial > 0 && (P.dasher || d > want + 120);
    if (S.match.pies.r > 0 && f.hp < f.max * (P.pieAt || 0.4) && d > (P.medic ? 190 : 240) && f.eatT <= 0) c.eat = true;

    // dodge incoming dice
    for (const pr of S.f.proj) {
      if (pr.owner === f || st.seen.has(pr)) continue;
      const qx = f.x - pr.x, qy = f.y - pr.y, qd = Math.hypot(qx, qy);
      if (qd < 170 && (pr.vx * qx + pr.vy * qy) > 0) {
        st.seen.add(pr);
        if (Math.random() < P.dodge) { st.dodgeT = P.react * 0.5; st.dodgeDir = Math.atan2(pr.vy, pr.vx) + (Math.random() < 0.5 ? 1.5 : -1.5); }
      }
    }
    // dodge a charging finisher
    if (o.ultT > 0 && !st.seenUlt) {
      st.seenUlt = true;
      if (d < ULT_R + 40 && Math.random() < P.dodge + 0.3) { st.dodgeT = P.react; st.dodgeDir = ang + Math.PI + (Math.random() - 0.5) * 0.8; }
    }
    if (o.ultT <= 0) st.seenUlt = false;
    if (st.dodgeT >= 0) {
      st.dodgeT -= dt;
      if (st.dodgeT < 0) { c.dash = true; c.dashDir = st.dodgeDir; }
    }

    // Boom drops a bomb at his feet when you get close, then gets away from it
    st.bombT = (st.bombT == null ? 1.5 : st.bombT) - dt;
    if (P.bomber && st.bombT <= 0 && d < 130 && f.eatT <= 0 && f.ultT <= 0 && f.z <= 0) {
      st.bombT = 4.5 + Math.random() * 1.5;
      dropBomb(f);
      if (!c.dash && f.dashCd <= 0) { c.dash = true; c.dashDir = ang + Math.PI + (Math.random() - 0.5) * 0.9; }
      st.retreatT = 1.2;
    }
    // Zip dashes straight at you from mid range; Shade vanishes in a dash and comes out behind you (stepFighter puts her there)
    if (!c.dash && st.dodgeT < 0 && f.dashCd <= 0 && f.ultT <= 0 && f.eatT <= 0) {
      if (P.dasher && d > 120 && d < 320 && Math.random() < 1.6 * dt) { c.dash = true; c.dashDir = ang + (Math.random() - 0.5) * 0.5; }
      else if (P.ninja && d > 70 && d < 250 && Math.random() < (P.ninjaRate || 1.3) * dt) {
        const bx = o.x - Math.cos(o.face) * 70, by = o.y - Math.sin(o.face) * 70;   // a spot behind your back
        c.dash = true; c.dashDir = Math.atan2(by - f.y, bx - f.x); c.ninja = true;
      }
    }
    if (f.ult >= 100 && d < ULT_R - 30) c.ult = true;
    return c;
  }

  // Boom watches how you have been moving, so he can aim where you are going (smoothed, in units per second)
  function trackVel(st, o, dt) {
    if (dt > 0 && st.lx != null) {
      st.vx = st.vx * 0.85 + (o.x - st.lx) / dt * 0.15; st.vy = st.vy * 0.85 + (o.y - st.ly) / dt * 0.15;
    } else { st.vx = st.vx || 0; st.vy = st.vy || 0; }
    st.lx = o.x; st.ly = o.y;
  }

  // Rival brain for Sky Smash: launch up with a gust, get above you, then dive for a mace smash.
  // On defense it dodges or blows you away with a gust when you dive at it.
  function aiCtrlSky(f, o, dt) {
    const P = f.ai;
    const st = f.st || (f.st = { strafe: 1, strafeT: 1, launchT: 1 + Math.random(), dodged: false, gustT: 0 });
    const dx = o.x - f.x, dy = o.y - f.y, d = Math.hypot(dx, dy) || 1, ux = dx / d, uy = dy / d, ang = Math.atan2(dy, dx);
    const gz = groundAt(f), onGround = f.z <= gz + 0.5 && f.vz <= 0;
    const c = { mx: 0, my: 0, aim: ang, attack: false, dash: false, ult: false, dashDir: null, jump: false, jumpPress: false, gust: null, pitch: 0, sprint: false, eat: false };
    st.launchT -= dt; st.gustT -= dt; st.strafeT -= dt;
    trackVel(st, o, dt);
    if (st.strafeT <= 0) { st.strafe = Math.random() < 0.5 ? 1 : -1; st.strafeT = 1 + Math.random() * 2; }

    // defense: you are diving at it from above
    const diving = o.z - f.z > 90 && o.vz < -150 && d < 180;
    if (diving && !st.dodged) {
      st.dodged = true;
      const roll = Math.random();
      if (roll < P.dodge + 0.15) { c.dash = true; c.dashDir = ang + (Math.random() < 0.5 ? 1.6 : -1.6); }
      else if (f.gusts > 0 && roll < P.dodge + 0.55) c.gust = 'aim';            // blow the attacker away
    }
    if (!diving) st.dodged = false;

    if (onGround) {
      const want = 70;
      const radial = d > want + 15 ? 1 : d < want - 25 ? -0.6 : 0;
      c.mx = ux * radial - uy * st.strafe * 0.5; c.my = uy * radial + ux * st.strafe * 0.5;
      c.sprint = d > 250;
      // launch up for a smash when close enough and a gust is ready (calmer rivals wait longer between launches)
      if (f.gusts > 0 && f.gustCd <= 0 && st.launchT <= 0 && d < 240 && Math.random() < P.aggro * 1.2 * dt) {
        c.gust = 'self'; st.launchT = (2.5 + Math.random() * 2) / Math.max(0.4, P.aggro);
      }
      if (d <= f.weapon.range + o.r - 4 && Math.abs(angDiff(f.face, ang)) < f.weapon.arc / 2 && f.atkCd <= 0 && Math.random() < 4 * dt / Math.max(0.1, P.react)) c.attack = true;
      // Zip dashes straight at you; Shade dashes to a spot behind your back
      if (!c.dash && f.dashCd <= 0 && f.eatT <= 0 && Math.abs(o.z - f.z) < 60) {
        if (P.dasher && d > 120 && d < 320 && Math.random() < 1.6 * dt) { c.dash = true; c.dashDir = ang + (Math.random() - 0.5) * 0.5; }
        else if (P.ninja && d > 70 && d < 250 && Math.random() < (P.ninjaRate || 1.3) * dt) { c.dash = true; c.dashDir = Math.atan2(o.y - Math.sin(o.face) * 70 - f.y, o.x - Math.cos(o.face) * 70 - f.x); c.ninja = true; }
      }
    } else {
      // in the air: steer toward where it last SAW you (updated after its reaction time, with some aiming error),
      // then hold attack to smash on the way down. Moving sideways makes it miss.
      st.tgtT = (st.tgtT || 0) - dt;
      if (st.tgtT <= 0 || st.tx == null) {
        st.tgtT = P.react + 0.12;
        const err = P.aimErr * 150, ahead = P.lead ? 0.45 : 0;   // Boom dives at where you are going
        st.tx = o.x + st.vx * ahead + (Math.random() - 0.5) * err; st.ty = o.y + st.vy * ahead + (Math.random() - 0.5) * err;
      }
      const tx = st.tx - f.x, ty = st.ty - f.y, td = Math.hypot(tx, ty) || 1, lead = Math.min(1, td / 120);
      c.mx = tx / td * lead; c.my = ty / td * lead;
      if (f.vz < 0 && f.z - o.z > 30 && d < 130) c.attack = true;
      if (f.vz < -50 && f.z > gz + 160 && d > 260 && !f.glide) c.jumpPress = true;   // open the glider to cover distance
      if (f.glide) { c.pitch = d < 280 ? -0.8 : -0.15; if (d < 90) c.jumpPress = true; }   // dive in, close it on top of you
      // aggressive rivals throw a second gust at the top of the jump to go even higher (bigger smash)
      if (P.aggro > 0.75 && f.gusts > 1 && f.gustCd <= 0 && f.vz < 80 && f.vz > -80 && f.z < 420 && Math.random() < P.aggro * 0.8 * dt * 10) c.gust = 'self';
    }
    if (onGround) st.tx = null;
    if (S.match.pies.r > 0 && f.hp < f.max * (P.pieAt || 0.4) && d > 260 && onGround && f.eatT <= 0) c.eat = true;
    if (f.ult >= 100 && d < ULT_R - 30 && Math.abs(o.z - f.z) < 100) c.ult = true;
    // walls
    if (f.x < AR.x + 60) c.mx += 1; if (f.x > AR.x + AR.w - 60) c.mx -= 1;
    if (f.y < AR.y + 60) c.my += 1; if (f.y > AR.y + AR.h - 60) c.my -= 1;
    return c;
  }

  function collide(f) {
    for (const pl of PILLARS) {
      if ((f.z || 0) >= SKY.pillarTop - 12) continue;        // above a pillar: you fly over it (or stand on it)
      const dx = f.x - pl.x, dy = f.y - pl.y, d = Math.hypot(dx, dy) || 1, min = pl.r + f.r;
      if (d < min) { f.x = pl.x + dx / d * min; f.y = pl.y + dy / d * min; }
    }
    f.x = clamp(f.x, AR.x + f.r, AR.x + AR.w - f.r);
    f.y = clamp(f.y, AR.y + f.r, AR.y + AR.h - f.r);
  }

  function separate(a, b) {
    const dx = b.x - a.x, dy = b.y - a.y, d = Math.hypot(dx, dy) || 1, min = a.r + b.r;
    if (d < min) {
      const push = (min - d) / 2;
      a.x -= dx / d * push; a.y -= dy / d * push; b.x += dx / d * push; b.y += dy / d * push;
      collide(a); collide(b);
    }
  }

  function stepFighter(f, o, c, dt) {
    f.atkCd -= dt; f.dashCd -= dt; f.flash -= dt; f.safe -= dt; f.sprintCd -= dt; f.popT -= dt; f.slowT -= dt;
    f.calm = (f.calm || 0) + dt;
    if (f.ai && f.ai.regen && f.calm > 2 && f.hp > 0 && f.hp < f.max) {   // Mint: heals after 2 s without being hit
      f.hp = Math.min(f.max, f.hp + f.ai.regen * dt);
      if (Math.random() < dt * 6) spark(f.x + (Math.random() - 0.5) * 34, f.y + (Math.random() - 0.5) * 34, 30 + Math.random() * 70, 0, 0, 90, 0.6, '#34d399');
    }
    if (f.swing > 0) f.swing -= dt;
    for (const t of f.trail) t.a -= dt * 2.5;
    f.trail = f.trail.filter(t => t.a > 0);

    // height: gravity pulls you down to the floor or onto a pillar top
    const sky = isSky(), gz = groundAt(f), onGround = f.z <= gz + 0.5 && f.vz <= 0;
    f.gustCd -= dt;
    if (sky && c.jumpPress && !onGround && f.z > gz + 40) { f.glide = !f.glide; sfx('dash'); }   // Space in the air: open / close the glider
    if (c.jump && onGround && f.ultT <= 0 && f.eatT <= 0) { f.vz = JUMP_V; f.peak = f.z; sfx('dash'); }
    if (f.z > gz || f.vz > 0) {
      if (f.glide) {                     // gliding: fall slowly; look down to dive faster
        const pitch = f.ai ? (c.pitch || 0) : input.pitch;
        const target = -SKY.glideFall + Math.min(0, pitch) * 700;
        f.vz += (target - f.vz) * Math.min(1, dt * 4);
      } else f.vz -= GRAVITY * dt;
      f.z += f.vz * dt;
      if (f.vz > 0) f.peak = Math.max(f.peak, f.z);
      if (f.z <= gz) land(f, gz);
    } else { f.z = gz; f.peak = gz; }
    // push from gust bursts fades out
    if (f.kvx || f.kvy) {
      f.x += f.kvx * dt; f.y += f.kvy * dt;
      const k = Math.exp(-3 * dt); f.kvx *= k; f.kvy *= k;
      if (Math.abs(f.kvx) + Math.abs(f.kvy) < 5) { f.kvx = 0; f.kvy = 0; }
    }

    const aimLocked = f.aimT > 0 && f.aimT < (f.weapon.lock || 0);   // the aim stops following you just before the shot
    if (f.ai) { if (!aimLocked) { const d = angDiff(c.aim, f.face), mx = (f.burstN > 0 ? f.weapon.burstTurn : f.ai.turn) * dt; f.face += clamp(d, -mx, mx); } }
    else f.face = c.aim;
    if (f.aimT > 0) { f.aimT -= dt; if (f.aimT <= 0) { if (f.weapon.burst) { f.burstN = f.weapon.burst; f.burstT = 0; } else fireTwin(f); } }
    if (f.burstN > 0) {                  // a one-shot burst (Poo Poo Head): one ball every `rate` seconds
      f.burstT -= dt;
      while (f.burstT <= 0 && f.burstN > 0) { firePoo(f); f.burstN--; f.burstT += f.weapon.rate; }
    }

    if (f.ultT > 0) {                    // charging a finisher: stand still
      f.ultT -= dt;
      if (f.ultT <= 0) fireBlast(f, o);
      return;
    }
    if (f.pending > 0) { f.pending -= dt; if (f.pending <= 0) meleeHit(f, o); }
    if (S.f.over) return;                // that hit ended the round: nothing else starts (no dash, finisher or swing)

    // eating a Golden Pie: slow, no attacks, then heal + gold health
    const pies = S.match.pies;
    if (c.eat && f.eatT <= 0 && pies[f.side] > 0 && f.draw <= 0) { f.eatT = EAT_TIME; pies[f.side]--; sfx('charge'); }
    if (f.eatT > 0) {
      f.eatT -= dt;
      if (f.eatT <= 0) {
        f.hp = Math.min(f.max, f.hp + PIE_HEAL); f.shield = Math.max(f.shield, PIE_GOLD);
        addNum(f, `+${PIE_HEAL} ♥`, '#facc15', 10); sfx('revive');
        for (let i = 0; i < 12; i++) spark(f.x, f.y, 40, (Math.random() - 0.5) * 160, (Math.random() - 0.5) * 160, 120 + Math.random() * 160, 0.6, '#facc15');
      }
    }

    f.sprint = !!c.sprint && f.sprintCd <= 0 && f.eatT <= 0 && f.draw <= 0;
    if (c.dash && f.dashCd <= 0) startDash(f, c);
    // Sky Smash: throw a gust charge (at your feet = launch yourself up)
    if (sky && c.gust && f.gusts > 0 && f.gustCd <= 0 && f.eatT <= 0) throwGust(f, o, c);
    if (f.glide && f.dashT <= 0) {       // gliding: you fly where you look
      const pitch = f.ai ? (c.pitch || 0) : input.pitch;
      const sp = SKY.glideSpeed + Math.max(0, -pitch) * SKY.diveSpeed;
      f.x += Math.cos(f.face) * sp * dt; f.y += Math.sin(f.face) * sp * dt;
      f.moving = true;
    } else if (f.dashT > 0) {
      f.dashT -= dt;
      f.x += f.dashDx * DASH_SPEED * dt; f.y += f.dashDy * DASH_SPEED * dt;
      f.trail.push({ x: f.x, y: f.y, face: f.face, a: 0.45 });
      if (f.dashT <= 0 && f.ninjaDash) {
        // Shade's attack dash: she is invisible, so she can come out right behind your back, wherever you are looking now.
        // (Just dashing there would not work: the straight line runs through you when you are facing her.)
        // She needs a moment before she can strike or start a finisher (ninjaPause), so turning around fast wins the race.
        // Her dodge dashes are plain dashes (no smoke, she stays visible), so a puff of smoke always means "behind you".
        f.x = o.x - Math.cos(o.face) * 64; f.y = o.y - Math.sin(o.face) * 64; collide(f);
        f.atkCd = Math.max(f.atkCd, f.ai.ninjaPause || 0); f.popT = f.ai.ninjaPause || 0;
        f.ninjaDash = false;
        poof(f);
      }
    } else {
      let mx = c.mx, my = c.my;
      const l = Math.hypot(mx, my);
      if (l > 0) { mx /= l; my /= l; }
      const sp = (f.ai ? f.ai.speed : PLAYER_SPEED) * (f.swing > 0 ? 0.7 : 1) * (f.aimT > 0 || f.burstN > 0 ? 0.35 : 1)
        * (f.sprint ? SPRINT_MUL : 1) * (f.eatT > 0 ? 0.4 : 1) * (f.draw > 0 ? 0.55 : 1) * (f.slowT > 0 ? 0.5 : 1)
        * (sky && f.z > groundAt(f) + 0.5 ? 0.55 : 1);   // Sky Smash: less control in the air (gliding is different)
      f.x += mx * sp * dt; f.y += my * sp * dt;
      f.moving = l > 0;
    }
    collide(f);

    // A finisher never starts in the middle of a dash (the fighter would freeze inside an untouchable dash, and Shade's
    // warning ring would be hidden with her): the rival waits for its dash to end, and Shade for her pop-out pause.
    // Your own F press just ends your dash.
    if (c.ult && f.ult >= 100 && f.eatT <= 0 && !(f.ai && (f.dashT > 0 || f.popT > 0))) {
      f.dashT = 0;
      if (o.ult >= 100) { startClash(f); return; }   // both finishers ready → clash
      f.ultT = ULT_WIND; f.draw = 0; sfx('charge');
      return;
    }
    if (f.eatT > 0) return;
    const w = f.weapon;
    // Gravity Mace: hold attack while falling and it smashes the moment you reach your rival
    if (w.id === 'mace' && f.vz < -120 && f.z > groundAt(f) + 15 && c.attack) f.smashArmed = 0.45;
    if (f.smashArmed > 0) {
      f.smashArmed -= dt;
      if (maceHit(f, o, true)) f.smashArmed = 0;
      return;
    }
    if (w.bow) {                       // hold to pull the string, let go to shoot
      if (c.attack && f.atkCd <= 0 && f.dashT <= 0) {
        if (f.draw <= 0) f.drawGoal = f.ai ? 0.55 + Math.random() * 0.45 : 1;
        f.draw = Math.min(1, f.draw + dt / w.drawTime);
      }
      if (f.draw > 0 && (!c.attack || (f.ai && f.draw >= f.drawGoal))) {
        if (f.draw > 0.15) fireArrow(f, f.draw);
        f.draw = 0;
      }
    } else if (c.attack && f.atkCd <= 0 && f.dashT <= 0) attack(f);
  }

  function fireArrow(f, power) {
    const w = f.weapon, pow = f.ai ? f.ai.power : 1;
    const a = f.face + (f.ai ? (Math.random() - 0.5) * f.ai.aimErr * 0.6 : 0);
    const sp = w.speed + (w.speedMax - w.speed) * power;
    S.f.proj.push({ kind: 'arrow', x: f.x + Math.cos(a) * 30, y: f.y + Math.sin(a) * 30, vx: Math.cos(a) * sp, vy: Math.sin(a) * sp, owner: f,
      dmg: Math.round((w.dmg + (w.dmgMax - w.dmg) * power) * pow), life: w.life, spin: 0, crit: power >= 0.97, knock: w.knock * (0.5 + power) });
    f.atkCd = w.cd * (f.ai ? f.ai.cdMul : 1);
    f.swing = 0.15; f.swingMax = 0.15;
    sfx('shot');
  }

  // Touching down. A long fall without the glider hurts (a mace smash or a gust resets your fall).
  function land(f, gz) {
    const blocks = (f.peak - gz) / SKY.block;
    f.z = gz; f.vz = 0;
    if (isSky() && !f.glide && blocks > SKY.fallSafe && S.f && !S.f.over) {
      const dmg = Math.round((blocks - SKY.fallSafe) * SKY.fallDmg);
      f.hp = Math.max(0, f.hp - dmg); f.flash = 0.12;
      addNum(f, `Fall −${dmg}`, '#fca5a5', 6); sfx('hit');
      if (f.hp <= 0) knockedOut(f);
    }
    f.peak = gz; f.glide = false;
  }

  function throwGust(f, o, c) {
    f.gusts--; f.gustCd = SKY.gustCd;
    sfx('dash');
    if (c.gust === 'self') { burst(f.x, f.y, f.z, f, true); return; }
    // fly where you look; the rival aims at you
    let dx, dy, dh;
    if (f.ai) { dx = o.x - f.x; dy = o.y - f.y; dh = (o.z + 50) - (f.z + 60); }
    else { const p = input.pitch; dx = Math.cos(f.face) * Math.cos(p); dy = Math.sin(f.face) * Math.cos(p); dh = Math.sin(p); }
    const l = Math.hypot(dx, dy, dh) || 1;
    S.f.proj.push({ kind: 'gust', x: f.x + dx / l * 30, y: f.y + dy / l * 30, h: f.z + 60, vx: dx / l * SKY.gustSpeed, vy: dy / l * SKY.gustSpeed, vh: dh / l * SKY.gustSpeed,
      owner: f, dmg: SKY.gustDmg, life: SKY.gustLife, spin: 0 });
  }

  // A gust charge bursts: everyone close is thrown up and away. Thrown at your own feet, it launches you straight up.
  function burst(x, y, h, owner, self) {
    const F = S.f;
    F.fx.push({ type: 'burst', x, y, h, r: 10, max: SKY.gustR, t: 0.45, life: 0.45, color: '#e0f2fe' });
    for (let i = 0; i < 16; i++) spark(x, y, h + 10, (Math.random() - 0.5) * 300, (Math.random() - 0.5) * 300, 150 + Math.random() * 300, 0.45, i % 2 ? '#bae6fd' : '#f8fafc');
    for (const f of [F.p, F.r]) {
      const d3 = Math.hypot(f.x - x, f.y - y, (f.z + 50) - h);
      if (d3 > SKY.gustR + 20) continue;
      const k = 1 - Math.min(1, d3 / (SKY.gustR + 20));
      if (self && f === owner) f.vz = Math.max(f.vz, 0) + SKY.selfLaunch;      // your own launch is always full strength
      else {
        f.vz = Math.max(f.vz, 0) + SKY.gustLaunch * (0.4 + 0.6 * k);
        const dh = Math.hypot(f.x - x, f.y - y) || 1;
        const push = SKY.gustPush * k * ((f.ai && f.ai.heavy) || 1);   // Brick is hard to push
        f.kvx += (f.x - x) / dh * push; f.kvy += (f.y - y) / dh * push;
      }
      f.peak = f.z; f.glide = false;
      if (f !== owner) hit(f, SKY.gustDmg, owner, 0, 0, 0);
    }
    F.shake = Math.min(10, F.shake + 3);
    sfx('blast');
  }

  function startDash(f, c) {
    if (S.f && S.f.over) return;         // no new dash once the round is over (Shade would stay vanished through the replay)
    let dx = c.mx, dy = c.my;
    if (c.dashDir != null) { dx = Math.cos(c.dashDir); dy = Math.sin(c.dashDir); }
    if (!dx && !dy) { dx = Math.cos(f.face); dy = Math.sin(f.face); }
    const l = Math.hypot(dx, dy) || 1;
    f.dashDx = dx / l; f.dashDy = dy / l; f.dashT = DASH_T; f.dashCd = DASH_CD;
    f.ninjaDash = !!(c.ninja && f.ai && f.ai.ninja);   // Shade's attack dash (not a dodge): she comes out behind you
    if (f.ninjaDash) poof(f);
    sfx('dash');
  }
  // Shade vanishes in a puff of smoke for her attack dash (the 3D view hides her) and reappears in another
  function poof(f) {
    if (!S.f) return;
    for (let i = 0; i < 14; i++) spark(f.x, f.y, 30 + Math.random() * 60, (Math.random() - 0.5) * 170, (Math.random() - 0.5) * 170, 40 + Math.random() * 90, 0.5, i % 2 ? '#a78bfa' : '#52525b');
  }

  function attack(f) {
    const w = f.weapon;
    f.atkCd = w.cd * (f.ai ? f.ai.cdMul : 1);
    if (w.kind === 'melee') {
      f.swing = SWING_T; f.swingMax = SWING_T; f.swingDir = f.face; f.pending = 0.06;
      sfx('swing');
    } else if (w.oneShot) {
      f.aimT = w.charge;          // glow + aim line first, then fire (see stepFighter)
      if (w.burst) f.atkCd = w.charge + w.burst * w.rate + w.cd * (f.ai ? f.ai.cdMul : 1);   // spin up, fire the burst, cool down
      sfx('charge');
    } else {
      const pow = f.ai ? f.ai.power : 1, n = w.pellets || 1;
      const base = f.face + (f.ai ? (Math.random() - 0.5) * f.ai.aimErr : 0);
      for (let i = 0; i < n; i++) {
        const a = base + (n > 1 ? (i / (n - 1) - 0.5) * w.spread + (Math.random() - 0.5) * 0.05 : (Math.random() - 0.5) * (w.spread || 0));
        const roll = w.proj === 'die' ? 1 + Math.floor(Math.random() * 6) : 0;
        S.f.proj.push({ kind: w.proj, x: f.x + Math.cos(a) * 32, y: f.y + Math.sin(a) * 32, vx: Math.cos(a) * w.speed, vy: Math.sin(a) * w.speed, owner: f, roll,
          dmg: Math.round((roll || 1) * w.dmg * pow), life: w.life, spin: Math.random() * 6, knock: w.knock,
          splash: w.splash, slow: w.slow, pull: w.pull, pullR: w.pullR, color: w.color });
      }
      f.swing = 0.12; f.swingMax = 0.12;
      sfx(['railgun', 'shotgun', 'firework', 'blackhole'].includes(w.id) ? 'boom' : 'shot');
    }
  }

  // a spark that flies in 3D: (x, y) on the arena map, h = height
  function spark(x, y, h, vx, vy, vh, t, c) { S.f.parts.push({ x, y, h, vx, vy, vh, t, c }); }

  // Yara Yara Cannons: two big cannonballs side by side.
  function fireTwin(f) {
    const w = f.weapon, a = f.face, cx = Math.cos(a), cy = Math.sin(a);
    for (const s of [-1, 1]) {
      const ox = -cy * 15 * s, oy = cx * 15 * s;
      S.f.proj.push({ kind: 'ball', x: f.x + cx * 46 + ox, y: f.y + cy * 46 + oy, vx: cx * w.speed, vy: cy * w.speed, owner: f, dmg: Infinity, life: w.life, spin: 0, trail: [] });
    }
    f.swing = 0.25; f.swingMax = 0.25;
    f.x -= cx * 10; f.y -= cy * 10; collide(f);   // recoil
    S.f.shake = Math.min(10, S.f.shake + 5);
    sfx('boom');
  }

  // Poo Poo Head's minigun: one poo ball per shot, a little spread; one hit knocks you out (dodging or a pillar saves you)
  function firePoo(f) {
    const w = f.weapon, a = f.face + (Math.random() - 0.5) * w.spread, cx = Math.cos(a), cy = Math.sin(a);
    S.f.proj.push({ kind: 'poo', x: f.x + Math.cos(f.face) * 44, y: f.y + Math.sin(f.face) * 44, vx: cx * w.speed, vy: cy * w.speed, owner: f,
      dmg: Infinity, life: w.life, spin: Math.random() * 6, knock: w.knock });
    f.swing = 0.08; f.swingMax = 0.08;
    S.f.shake = Math.min(6, S.f.shake + 0.6);
    sfx('shot');
  }

  // Gravity Mace. Returns true when it reached the rival (hit or dodged), so an armed smash is used up.
  function maceHit(f, o, armed) {
    const w = f.weapon, dx = o.x - f.x, dy = o.y - f.y, d = Math.hypot(dx, dy) || 1, dz = f.z - o.z;
    if (d > w.range + o.r + (armed ? 25 : 0) || dz < -70 || dz > 140) return false;
    if (!(armed && dz > 40) && Math.abs(angDiff(Math.atan2(dy, dx), f.swingDir)) > w.arc / 2 + Math.atan2(o.r, d)) return false;
    const blocks = f.vz < 0 ? Math.max(0, (f.peak - f.z) / SKY.block) : 0;
    const bonus = blocks >= 1 ? smashBonus(blocks) : 0;
    // Poo Poo Head's mace SMASH (a dive from 1+ block up) knocks you out in one hit, like his minigun
    const dmg = f.ai && f.ai.smashKO && bonus > 0 ? Infinity : Math.round((w.dmg + bonus) * (f.ai ? f.ai.power : 1));
    if (armed) { f.swing = SWING_T; f.swingMax = SWING_T; f.swingDir = Math.atan2(dy, dx); f.atkCd = w.cd; }
    const landed = hit(o, dmg, f, dx / d, dy / d, w.knock + bonus * 0.4);
    if (landed && bonus > 0) {           // SMASH: big hit, shockwave, you bounce off and your fall is used up
      addNum(o, Number.isFinite(dmg) ? `SMASH! ${dmg}` : 'POO SMASH!', '#c4b5fd', 34);
      S.f.fx.push({ type: 'ring', x: o.x, y: o.y, r: 10, max: 120 + blocks * 8, t: 0.5, life: 0.5, color: '#a78bfa' });
      for (let i = 0; i < 22; i++) spark(o.x, o.y, o.z + 40, (Math.random() - 0.5) * 420, (Math.random() - 0.5) * 420, Math.random() * 380, 0.55, i % 2 ? '#c4b5fd' : '#f5f3ff');
      S.f.shake = 14; sfx('blast');
      if (o.z > groundAt(o) + 1) o.vz = Math.min(o.vz, -350);   // knocked out of the air
    }
    if (bonus > 0) { f.vz = 320; f.peak = f.z; f.glide = false; }
    return true;
  }

  function meleeHit(f, o) {
    const w = f.weapon, dx = o.x - f.x, dy = o.y - f.y, d = Math.hypot(dx, dy) || 1;
    if (w.id === 'mace') { maceHit(f, o, false); return; }
    if (isSky() && Math.abs(f.z - o.z) > 110) return;     // too far above or below
    if (d > w.range + o.r) return;
    const tol = w.arc / 2 + Math.atan2(o.r, d);
    if (Math.abs(angDiff(Math.atan2(dy, dx), f.swingDir)) > tol) return;
    const crit = f.z > 6 && f.vz < 0;                 // hitting while falling from a jump = critical hit
    const knock = w.knock * (f.sprint ? SPRINT_KNOCK : 1);  // sprint hits knock them far back
    const landed = hit(o, Math.round(w.dmg * (f.ai ? f.ai.power : 1) * (crit ? CRIT_MUL : 1)), f, dx / d, dy / d, knock);
    if (landed && crit) {
      addNum(o, 'CRIT!', '#fde047', 26);
      for (let i = 0; i < 10; i++) spark(o.x, o.y, 80, (Math.random() - 0.5) * 220, (Math.random() - 0.5) * 220, 100 + Math.random() * 200, 0.5, '#fef08a');
    }
    if (landed && f.sprint) f.sprintCd = 0.45;        // sprint breaks on a hit: re-press to sprint again
  }

  // Returns true if the hit landed.
  function hit(target, dmg, src, nx, ny, knock, unavoidable) {
    const F = S.f;
    if (!F || F.over) return false;
    const oneShot = !Number.isFinite(dmg);
    if (!unavoidable) {
      if (target.safe > 0) return false;     // just revived by the Tiki Totem
      if (target.dashT > 0) { addNum(target, 'dodge', '#93c5fd'); return false; }
      // the computer rival sometimes reacts in time and dashes out of a hit
      if (target.ai && target.dashCd <= 0 && target.ultT <= 0 && Math.random() < target.ai.dodge * 0.55) {
        startDash(target, { mx: 0, my: 0, dashDir: Math.atan2(ny, nx) + (Math.random() < 0.5 ? 1.2 : -1.2) });
        addNum(target, 'dodge', '#93c5fd');
        return false;
      }
    }
    let d = oneShot ? target.hp : dmg;          // the Yara Yara Cannon goes straight through shields
    if (target.shield > 0 && !oneShot) {
      const s = Math.min(target.shield, d);
      target.shield -= s; d -= s;
      if (s) addNum(target, `-${s} shield`, '#67e8f9', 16);
    }
    target.hp = Math.max(0, target.hp - d);
    target.flash = 0.12;
    target.calm = 0;                                // Mint only heals while nobody is hitting her (shield hits count)
    const kb = knock * ((target.ai && target.ai.heavy) || 1);   // Brick hardly moves when hit
    target.x += nx * kb; target.y += ny * kb; collide(target);
    if (target.z <= groundAt(target) + 0.5) target.vz = Math.max(target.vz, 120 + kb * 2);   // knockback pops them up a little
    src.combo++; target.combo = 0;
    src.ult = Math.min(100, src.ult + d * ULT_GAIN_DEAL);
    target.ult = Math.min(100, target.ult + d * ULT_GAIN_TAKE);
    if (oneShot) addNum(target, 'K.O.!', '#fb923c', 8);
    else if (d > 0) addNum(target, String(d), target.side === 'p' ? '#fca5a5' : '#fde68a');
    for (let i = 0; i < 8; i++) {
      const a = Math.atan2(ny, nx) + (Math.random() - 0.5) * 1.6, sp = 120 + Math.random() * 220;
      spark(target.x, target.y, 60, Math.cos(a) * sp, Math.sin(a) * sp, 60 + Math.random() * 160, 0.35 + Math.random() * 0.2, src.weapon.color);
    }
    F.shake = Math.min(10, F.shake + 2 + Math.min(d, 40) * 0.25);
    sfx('hit');
    if (target.hp <= 0) knockedOut(target);
    return true;
  }

  // Someone is down to 0 health. A Tiki Totem, one of Poo Poo Head's comebacks or one of your extra lives
  // (the prize for beating him) brings them back; otherwise the round is over.
  function knockedOut(f) {
    const m = S.match;
    if (f.totem) revive(f);
    else if (f.side === 'r' && m.revives > 0) { m.revives--; pooRevive(f); }
    else if (f.side === 'p' && m.lives > 0) { m.lives--; extraLife(f); }
    else finishRound(f.side === 'p' ? 'r' : 'p', 'ko');
  }

  // Tiki Totem: back up with half health, safe for a moment, totem used up.
  function revive(f) {
    const F = S.f;
    f.totem = false;
    if (f.side === 'p') { S.match.totem = false; f.draw = 0; f.glide = false; }   // your bought totem is used up
    f.hp = Math.round(f.max / 2);
    f.safe = TOTEM_SAFE; f.ultT = 0; f.pending = 0;
    F.fx.push({ type: 'totem', who: f.side, x: f.x, y: f.y, t: 1.6, life: 1.6 });
    F.fx.push({ type: 'ring', x: f.x, y: f.y, r: 10, max: 110, t: 0.6, life: 0.6, color: '#4ade80' });
    for (let i = 0; i < 26; i++) {
      const a = Math.random() * Math.PI * 2, sp = 80 + Math.random() * 220;
      spark(f.x, f.y, 40, Math.cos(a) * sp, Math.sin(a) * sp, 150 + Math.random() * 200, 0.5 + Math.random() * 0.4, i % 2 ? '#facc15' : '#4ade80');
    }
    addNum(f, 'TIKI REVIVE!', '#4ade80', 30);
    F.shake = 8;
    sfx('revive');
  }

  // Poo Poo Head gets back up (a few times per match), with part of his health and a moment where he can't be hit.
  function pooRevive(f) {
    const F = S.f, P = f.ai;
    f.hp = Math.round(f.max * (P.reviveHp || 0.5));
    f.safe = P.reviveSafe || TOTEM_SAFE; f.ultT = 0; f.pending = 0; f.aimT = 0; f.burstN = 0;
    F.fx.push({ type: 'ring', x: f.x, y: f.y, r: 10, max: 130, t: 0.7, life: 0.7, color: '#a16207' });
    F.fx.push({ type: 'ring', x: f.x, y: f.y, r: 10, max: 80, t: 0.5, life: 0.5, color: '#a3e635' });
    for (let i = 0; i < 30; i++) {
      const a = Math.random() * Math.PI * 2, sp = 80 + Math.random() * 240;
      spark(f.x, f.y, 50, Math.cos(a) * sp, Math.sin(a) * sp, 150 + Math.random() * 220, 0.5 + Math.random() * 0.5, i % 3 ? '#92400e' : '#a3e635');
    }
    const left = S.match.revives;
    addNum(f, left ? `POO REVIVE! ${left} left` : 'POO REVIVE! Last one!', '#bef264', 30);
    F.shake = 9;
    sfx('revive');
  }

  // Extra life (the prize for beating Poo Poo Head): back up with full health and a short safe time.
  function extraLife(f) {
    const F = S.f;
    f.hp = f.max; f.safe = 1.6; f.ultT = 0; f.pending = 0; f.eatT = 0; f.draw = 0; f.glide = false;
    F.fx.push({ type: 'ring', x: f.x, y: f.y, r: 10, max: 120, t: 0.6, life: 0.6, color: '#f87171' });
    for (let i = 0; i < 24; i++) {
      const a = Math.random() * Math.PI * 2, sp = 80 + Math.random() * 220;
      spark(f.x, f.y, 40, Math.cos(a) * sp, Math.sin(a) * sp, 150 + Math.random() * 200, 0.5 + Math.random() * 0.4, i % 2 ? '#fde047' : '#f87171');
    }
    const left = S.match.lives;
    addNum(f, `EXTRA LIFE! ${left} left`, '#fca5a5', 30);
    F.shake = 8;
    sfx('revive');
  }

  // The Dude's kill effect: rainbow unicorns burst out of whoever he knocked out.
  function unicornBurst(x, y) {
    const F = S.f;
    F.fx.push({ type: 'rainbow', x, y, t: 2.6, life: 2.6 });
    for (let i = 0; i < 10; i++) {           // unicorns fly out in every direction and up into the sky
      const a = (i / 10) * Math.PI * 2 + Math.random() * 0.5, sp = 90 + Math.random() * 110;
      F.unis.push({ x, y, h: 50, vx: Math.cos(a) * sp, vy: Math.sin(a) * sp, vh: 70 + Math.random() * 90, t: 0, life: 2.8 + Math.random() * 0.6, size: 34 + Math.random() * 14, wob: Math.random() * 6, trail: [] });
    }
    for (let i = 0; i < 40; i++) {
      const a = Math.random() * Math.PI * 2, sp = 60 + Math.random() * 260;
      spark(x, y, 50, Math.cos(a) * sp, Math.sin(a) * sp, 100 + Math.random() * 300, 0.6 + Math.random() * 0.6, RAINBOW[i % RAINBOW.length]);
    }
    if (!save.mute) [523, 659, 784, 1047, 1319].forEach((hz, i) => setTimeout(() => tone(hz), i * 90));
  }

  // Poo Poo Head's kill effect: a fountain of poo swirls bursts out of whoever he knocked out, inside a green stink cloud.
  function pooBurst(x, y) {
    const F = S.f;
    F.fx.push({ type: 'ring', x, y, r: 10, max: 210, t: 1.3, life: 1.3, color: '#84cc16' });
    for (let i = 0; i < 14; i++) {
      const a = (i / 14) * Math.PI * 2 + Math.random() * 0.4, sp = 60 + Math.random() * 120;
      F.unis.push({ emoji: '💩', grav: 430, x, y, h: 60, vx: Math.cos(a) * sp, vy: Math.sin(a) * sp, vh: 260 + Math.random() * 230,
        t: 0, life: 2.7 + Math.random() * 0.6, size: 30 + Math.random() * 16, wob: Math.random() * 6, trail: [] });
    }
    for (let i = 0; i < 40; i++) {
      const a = Math.random() * Math.PI * 2, sp = 60 + Math.random() * 240;
      spark(x, y, 50, Math.cos(a) * sp, Math.sin(a) * sp, 100 + Math.random() * 300, 0.6 + Math.random() * 0.6, i % 3 ? '#92400e' : '#a3e635');
    }
    if (!save.mute) [392, 330, 262, 196, 131].forEach((hz, i) => setTimeout(() => tone(hz), i * 120));   // a sad little "plop plop plop"
  }

  function tone(hz) {
    try {
      actx = actx || new (window.AudioContext || window.webkitAudioContext)();
      const t = actx.currentTime, o = actx.createOscillator(), g = actx.createGain();
      o.type = 'triangle'; o.frequency.setValueAtTime(hz, t);
      g.gain.setValueAtTime(0.06, t); g.gain.exponentialRampToValueAtTime(0.0001, t + 0.25);
      o.connect(g).connect(actx.destination); o.start(t); o.stop(t + 0.27);
    } catch (e) { /* audio not available */ }
  }

  function fireBlast(f, o) {
    const F = S.f;
    F.fx.push({ type: 'ring', x: f.x, y: f.y, r: 20, max: ULT_R, t: 0.4, life: 0.4, color: f.look.glow || f.look.body });
    F.shake = 12;
    sfx('blast');
    const dx = o.x - f.x, dy = o.y - f.y, d = Math.hypot(dx, dy) || 1;
    if (d <= ULT_R + o.r && Math.abs(o.z - f.z) < 160) hit(o, Math.round(ULT_DMG * (f.ai ? f.ai.power : 1)), f, dx / d, dy / d, 70);
    f.ult = 0;
  }

  // floating text over a fighter (for you it shows under the crosshair instead)
  function addNum(f, text, color, dh = 0) { S.f.nums.push({ x: f.x, y: f.y, h: 104 + dh, who: f.side, text, color, t: 0.9 }); }

  const PROJ_R = { ball: 14, die: 7, bolt: 5, pellet: 4, rail: 5, arrow: 5, rocket: 8, poo: 7, laser: 5, ice: 7, firework: 7, hole: 16 };

  // Boom's bomb: sits on the floor blinking, then blows up (same blast as a rocket, a bit bigger)
  const BOMB = { fuse: 1.1, dmg: 30, splash: 100, knock: 70 };
  function dropBomb(f) {
    S.f.proj.push({ kind: 'bomb', x: f.x, y: f.y, h: 10, vx: 0, vy: 0, owner: f, dmg: BOMB.dmg, splash: BOMB.splash, knock: BOMB.knock, life: BOMB.fuse, fuse: BOMB.fuse, spin: 0,
      reach: BOMB.splash + 22 });   // explode() hits Boom's rival (never Boom) if their middle is within splash + body radius (22): the 3D ring is drawn there
    addNum(f, '💣 BOMB!', '#fbbf24', 12);
    sfx('dash');
  }

  // rockets (and bombs) explode: whoever is inside the blast gets hit (the shooter is safe)
  function explode(p) {
    const F = S.f, w = p.splash ? p : p.owner.weapon && p.owner.weapon.splash ? p.owner.weapon : WEAPONS.rocket;
    F.fx.push({ type: 'ring', x: p.x, y: p.y, r: 10, max: w.splash, t: 0.4, life: 0.4, color: p.kind === 'hole' ? '#a855f7' : '#fb923c' });
    for (let i = 0; i < 18; i++) spark(p.x, p.y, 50, (Math.random() - 0.5) * 420, (Math.random() - 0.5) * 420, Math.random() * 360, 0.45,
      p.kind === 'hole' ? (i % 2 ? '#c084fc' : '#4c1d95') : p.kind === 'firework' ? RAINBOW[i % RAINBOW.length] : i % 2 ? '#fde047' : '#f97316');
    F.shake = Math.min(12, F.shake + 6);
    sfx('blast');
    const target = p.owner === F.p ? F.r : F.p;
    const dx = target.x - p.x, dy = target.y - p.y, d = Math.hypot(dx, dy) || 1;
    if (d <= w.splash + target.r) hit(target, p.dmg, p.owner, dx / d, dy / d, w.knock);
  }
  function updateProjectiles(dt) {
    const F = S.f;
    for (const p of F.proj) {
      p.x += p.vx * dt; p.y += p.vy * dt; p.life -= dt; p.spin += dt * 14;
      if (p.kind === 'gust') {               // gust charges fly in 3D and burst on whatever they touch
        p.h += p.vh * dt;
        const target = p.owner === F.p ? F.r : F.p;
        let pop = p.life <= 0 || p.h <= 0 || p.x < AR.x || p.x > AR.x + AR.w || p.y < AR.y || p.y > AR.y + AR.h;
        for (const pl of PILLARS) if (p.h < SKY.pillarTop && Math.hypot(p.x - pl.x, p.y - pl.y) < pl.r + 8) pop = true;
        if (Math.hypot(p.x - target.x, p.y - target.y, p.h - (target.z + 50)) < target.r + 30) pop = true;
        if (pop) { p.dead = true; burst(p.x, p.y, Math.max(0, p.h), p.owner, false); }
        continue;
      }
      if (p.kind === 'bomb') { if (p.life <= 0) { p.dead = true; explode(p); } continue; }   // only the fuse sets it off
      if (p.pull) {                          // a black hole drags the other fighter toward it (a dash breaks free)
        const t = p.owner === F.p ? F.r : F.p, dx = p.x - t.x, dy = p.y - t.y, d = Math.hypot(dx, dy) || 1;
        if (d < p.pullR && t.dashT <= 0 && t.safe <= 0) {
          const mv = Math.min(d, p.pull * ((t.ai && t.ai.heavy) || 1) * dt);
          t.x += dx / d * mv; t.y += dy / d * mv; collide(t);
        }
      }
      const pr = PROJ_R[p.kind] || 7, big = p.kind === 'ball';
      if (p.trail) { p.trail.push({ x: p.x, y: p.y }); if (p.trail.length > 12) p.trail.shift(); }
      let dead = p.life <= 0 || p.x < AR.x || p.x > AR.x + AR.w || p.y < AR.y || p.y > AR.y + AR.h;
      if (!dead) for (const pl of PILLARS) if (Math.hypot(p.x - pl.x, p.y - pl.y) < pl.r + pr) dead = true;
      const target = p.owner === F.p ? F.r : F.p;
      if (!dead && Math.hypot(p.x - target.x, p.y - target.y) < target.r + pr + 2) {
        const l = Math.hypot(p.vx, p.vy) || 1;
        if (p.splash) dead = true;                       // the blast does the damage
        else if (hit(target, p.dmg, p.owner, p.vx / l, p.vy / l, p.knock || 8)) {
          dead = true;
          if (p.slow && !F.over) {
            if (target.slowT <= 0) addNum(target, 'FROZEN!', '#a5f3fc', 26);
            target.slowT = p.slow;
          }
          if (p.crit) addNum(target, 'CRIT!', '#fde047', 26);
        }
      }
      if (dead && p.splash) { p.dead = true; explode(p); continue; }
      if (dead) {
        p.dead = true;
        const sp = big ? 400 : 200, col = big ? '#fb923c' : (p.owner.weapon && p.owner.weapon.color) || '#fbcfe8';
        for (let i = 0; i < (big ? 14 : 4); i++) spark(p.x, p.y, 54, (Math.random() - 0.5) * sp, (Math.random() - 0.5) * sp, (Math.random() - 0.2) * sp * 0.6, big ? 0.4 : 0.25, col);
      }
    }
    F.proj = F.proj.filter(p => !p.dead);
  }

  function updateFx(dt) {
    const F = S.f;
    if (!F) return;
    for (const n of F.nums) { n.t -= dt; n.h += 40 * dt; }
    F.nums = F.nums.filter(n => n.t > 0);
    for (const p of F.parts) {
      p.t -= dt; p.x += p.vx * dt; p.y += p.vy * dt; p.vx *= 0.9; p.vy *= 0.9;
      p.h = Math.max(2, p.h + p.vh * dt); p.vh -= 500 * dt;
    }
    F.parts = F.parts.filter(p => p.t > 0);
    for (const e of F.fx) { e.t -= dt; if (e.max) e.r = e.max * (1 - e.t / e.life); }
    F.fx = F.fx.filter(e => e.t > 0);
    for (const u of F.unis) {
      u.t += dt;
      u.x += u.vx * dt; u.y += u.vy * dt; u.h += u.vh * dt + Math.sin(u.t * 7 + u.wob) * 30 * dt;
      if (u.grav) { u.vh -= u.grav * dt; if (u.h < 10) { u.h = 10; u.vh = Math.abs(u.vh) * 0.45; u.vx *= 0.7; u.vy *= 0.7; } }   // poo swirls fall and bounce
      u.trail.push({ x: u.x, y: u.y, h: u.h }); if (u.trail.length > 16) u.trail.shift();
    }
    F.unis = F.unis.filter(u => u.t < u.life);
    F.shake = Math.max(0, F.shake - dt * 30);
  }

  function updateFight(dt) {
    const F = S.f;
    if (F.intro > 0) { F.intro -= dt; updateFx(dt); return; }
    if (F.over) {
      F.over.t -= dt; updateFx(dt);
      if (F.over.t <= 0) endRound();
      return;
    }
    F.time -= dt;
    if (F.time <= 0) {
      F.time = 0;
      // more health left wins. Unused revives (Poo Poo Head: half a health bar each) and prize extra lives count as health,
      // so you can't beat him by hitting once and running out the clock. Extra lives are a full bar each against normal
      // rivals, but against a boss who revives they count the same as his revives (else 3 lives beat his 5 without a hit).
      const m = S.match, lifeW = m.rival.revives ? (m.rival.reviveHp || 0.5) : 1;
      const pp = F.p.hp / F.p.max + (m.lives || 0) * lifeW, rr = F.r.hp / F.r.max + (m.revives || 0) * (m.rival.reviveHp || 0);
      finishRound(pp > rr ? 'p' : rr > pp ? 'r' : null, 'time');
      return;
    }
    const pc = playerCtrl(dt), rc = isSky() ? aiCtrlSky(F.r, F.p, dt) : aiCtrl(F.r, F.p, dt);
    stepFighter(F.p, F.r, pc, dt);
    if (S.mode !== 'fight' || F.over) return;
    stepFighter(F.r, F.p, rc, dt);
    if (S.mode !== 'fight' || F.over) return;
    if (!(F.r.ninjaDash && F.r.dashT > 0)) separate(F.p, F.r);   // Shade's attack dash goes through you without shoving you
    updateProjectiles(dt);
    updateFx(dt);
  }

  function finishRound(winner, how) {
    const F = S.f;
    if (!F || F.over) return;
    F.over = { winner, how, t: 2.2 };
    F.p.ultT = 0; F.r.ultT = 0; F.p.pending = 0; F.r.pending = 0; F.r.aimT = 0; F.r.burstN = 0;
    for (const f of [F.p, F.r]) { if (f.dashT > 0 && f.ninjaDash) poof(f); f.dashT = 0; f.ninjaDash = false; }
    // the Dude's kill effect
    const fx = how === 'ko' && winner === 'r' ? S.match.rival.killFx : null;
    if (fx === 'unicorns') { unicornBurst(F.p.x, F.p.y); F.over.t = 3.4; }
    if (fx === 'poo') { pooBurst(F.p.x, F.p.y); F.over.t = 3.4; }
    const m = S.match;
    if (winner) m.wins[winner]++;
    m.results.push(winner);
    sfx(winner === 'p' ? 'win' : 'bad');
  }

  function endRound() {
    const m = S.match;
    if (m.wins.p >= WINS_NEEDED || m.wins.r >= WINS_NEEDED || m.round >= MAX_ROUNDS) endMatch();
    else startArmory();
  }

  // ------------------------------------------------------------------ clash
  function startClash(initiator) {
    const F = S.f, m = S.match, r = m.rival;
    F.p.ultT = 0; F.r.ultT = 0; F.r.aimT = 0; F.r.burstN = 0;
    const prob = takeClashProblem(), step = prob.steps[0];
    // both of you get the same reading time first; the rival only starts thinking after it (difficulty changes its speed)
    const aiT = (5 + plain(stemOf(prob).en).length / 40) * r.clashSpeed;
    S.cl = { prob, step, aiT, aiP: 0, misses: 0, t0: performance.now(), readLeft: READ_FIRST, done: false, tried: new Set(), initiator: initiator.side, winner: null, msg: '' };
    S.mode = 'clash';
    input.down = false; input.keys.clear();
    F.fx.push({ type: 'ring', x: (F.p.x + F.r.x) / 2, y: (F.p.y + F.r.y) / 2, r: 10, max: 260, t: 0.6, life: 0.6, color: '#fbbf24' });
    sfx('clash');
    showOverlay('clash');
    $('cl-title').textContent = 'CLASH!';
    $('cl-sub').textContent = `${initiator.side === 'p' ? 'You' : r.name} fired a finisher while ${initiator.side === 'p' ? r.name + '’s' : 'yours'} was charged too. First right answer wins.`;
    $('cl-rname').textContent = r.name;
    $('cl-src').textContent = prob.quiz ? `${srcLabel(prob.id)} · Quick question` : `${srcLabel(prob.id)} · Step 1 · ${stepKind(0, prob.steps.length).en}`;
    showStem('cl', prob);
    $('cl-fig').innerHTML = figureHtml(prob);
    $('cl-next').hidden = true;
    renderClash();
    startReading('cl', READ_FIRST);
  }

  function finishClashReading() {
    const cl = S.cl;
    if (!cl || cl.readLeft <= 0) return;
    cl.readLeft = 0; cl.t0 = performance.now();      // the race starts now
    stopReading('cl');
  }

  function renderClash() {
    const cl = S.cl;
    $('cl-prompt').innerHTML = bi(cl.step.prompt);
    $('cl-opts').innerHTML = optionsHtml(cl.step, cl.tried, cl.done ? cl.step.correct : null);
    $('cl-fb').innerHTML = cl.msg;
    $('cl-rbar').style.width = (cl.done && cl.winner === 'r' ? 100 : clamp(cl.aiP / cl.aiT, 0, 1) * 100) + '%';
  }

  function updateClash(dt) {
    const cl = S.cl;
    if (!cl || cl.done) { updateFx(dt); return; }
    if (cl.readLeft > 0) {
      cl.readLeft -= dt;
      $('cl-readtxt').textContent = `Read first: the race starts in ${Math.max(1, Math.ceil(cl.readLeft))} s`;
      if (cl.readLeft <= 0) { cl.readLeft = 1e-6; finishClashReading(); }
      return;
    }
    cl.aiP += dt;
    if (cl.aiP >= cl.aiT) {
      if (Math.random() < S.match.rival.acc || cl.misses >= 2) {
        resolveClash('r', null);
      } else {
        cl.misses++; cl.aiP = 0; cl.aiT *= 0.6;
        cl.msg = `<div class="hint">${esc(S.match.rival.name)} picked a wrong answer and has to think again. Your chance!</div>`;
        renderClash();
      }
      return;
    }
    $('cl-rbar').style.width = clamp(cl.aiP / cl.aiT, 0, 1) * 100 + '%';
  }

  function answerClash(key) {
    const cl = S.cl;
    if (!cl || cl.done || S.mode !== 'clash') return;
    if (cl.readLeft > 0 || cl.tried.has(key)) return;
    if (key === cl.step.correct) resolveClash('p', key);
    else { cl.tried.add(key); resolveClash('r', key); }
  }

  function resolveClash(winner, key) {
    const cl = S.cl, m = S.match, F = S.f;
    cl.done = true; cl.winner = winner;
    const t = (performance.now() - cl.t0) / 1000;
    m.clashes.push({ pid: cl.prob.id, won: winner === 'p', t, key });
    F.p.ult = 0; F.r.ult = 0;
    const wrongHint = key && key !== cl.step.correct ? cl.step.options[key].hint : null;
    const right = `The answer is <b>${cl.step.correct}</b>: ${bi(cl.step.takeaway)}`;
    if (winner === 'p') {
      cl.msg = `<div class="ok"><b>You win the clash!</b> (${t.toFixed(1)} s) ${esc(m.rival.name)} takes ${CLASH_DMG} damage.<br>${right}</div>`;
      sfx('win');
    } else if (key) {
      cl.msg = `<div class="hint"><b>${key} is not right, so ${esc(m.rival.name)} wins the clash.</b> You take ${CLASH_DMG} damage.${wrongHint ? '<br>' + bi(wrongHint) : ''}</div><div class="ok" style="margin-top:8px">${right}</div>`;
      sfx('bad');
    } else {
      cl.msg = `<div class="hint"><b>${esc(m.rival.name)} answered first and wins the clash.</b> You take ${CLASH_DMG} damage.</div><div class="ok" style="margin-top:8px">${right}</div>`;
      sfx('bad');
    }
    $('cl-title').textContent = winner === 'p' ? 'CLASH WON' : 'CLASH LOST';
    renderClash();
    $('cl-next').hidden = false;
    $('cl-next').focus();
  }

  function endClash() {
    const cl = S.cl, F = S.f;
    if (!cl || !cl.done || S.mode !== 'clash') return;
    hideOverlays();
    S.mode = 'fight';
    requestLock();
    input.down = false; input.dashQ = false; input.ultQ = false;
    const W_ = cl.winner === 'p' ? F.p : F.r, L = cl.winner === 'p' ? F.r : F.p;
    const dx = L.x - W_.x, dy = L.y - W_.y, d = Math.hypot(dx, dy) || 1;
    F.fx.push({ type: 'ring', x: L.x, y: L.y, r: 10, max: 120, t: 0.45, life: 0.45, color: W_.look.glow || W_.look.body });
    L.dashT = 0; L.ninjaDash = false;
    hit(L, CLASH_DMG, W_, dx / d, dy / d, 60, true);
    W_.ult = 0; L.ult = 0;
    S.cl = null;
  }

  // ------------------------------------------------------------------ pause
  function pause() {
    if (S.mode !== 'fight' || !S.f || S.f.over) return;
    S.mode = 'paused'; input.down = false; input.keys.clear();
    showOverlay('pause');
  }
  function resume() {
    if (S.mode !== 'paused') return;
    hideOverlays(); S.mode = 'fight';
    requestLock();
  }

  // ------------------------------------------------------------------ summary
  function endMatch() {
    const m = S.match;
    const won = m.wins.p > m.wins.r;
    const mt = mathTotals(m.steps);
    const clashWins = m.clashes.filter(c => c.won).length;
    const score = mt.credits + clashWins * 100;
    const coins = Math.round(score / 10) + (won ? 50 : 15);
    save.coins += coins; store.set('coins', save.coins);
    const newlyBeaten = won && !save.beaten.includes(m.rival.id);
    if (newlyBeaten) { save.beaten.push(m.rival.id); store.set('beaten', save.beaten); }
    const wasReady = pooReady(), newlyHard = won && m.diff === 'hard' && !save.beatenHard.includes(m.rival.id);
    if (newlyHard) { save.beatenHard.push(m.rival.id); store.set('beatenHard', save.beatenHard); }
    if (m.reward) { save.reward = null; store.set('reward', null); }      // the prize lasts one match
    const prize = won && m.rival.id === 'poo';
    if (prize) { save.reward = { lives: 3, infinite: true }; store.set('reward', save.reward); }
    const entry = { name: save.name || 'Player', rival: m.rival.name, sec: m.sec.id, diff: m.diff, won, score, acc: mt.acc, avg: mt.avg, rounds: `${m.wins.p}–${m.wins.r}`, date: Date.now() };
    save.board.push(entry);
    save.board.sort((a, b) => b.score - a.score || b.acc - a.acc);
    save.board = save.board.slice(0, 30);
    store.set('board', save.board);
    if (window.DivisDB) DivisDB.addMatch({   // this player's match history (db.js), shown under History & prizes
      t: entry.date, mode: m.mode, rival: m.rival.id, rivalName: m.rival.name, sec: m.sec.id, diff: m.diff, real: !!save.real,
      won, draw: m.wins.p === m.wins.r, rounds: entry.rounds, score, acc: mt.acc, avg: mt.avg, steps: mt.n, first: mt.first,
      clashes: m.clashes.length, clashWins, coins, balance: save.coins, weapons: [...m.owned.p],
      prizes: [newlyBeaten && 'beat', newlyHard && 'hard', prize && 'reward', m.reward && 'used'].filter(Boolean),
      missed: m.steps.filter(s => !s.first).slice(0, 8)
        .map(s => ({ src: srcLabel(s.pid), q: plain((s.prompt || {}).en || '').slice(0, 200), a: plain((s.takeaway || {}).en || '').slice(0, 200) })),
    });

    S.mode = 'summary';
    showOverlay('summary');
    $('sm-result').textContent = won ? 'Victory!' : m.wins.p === m.wins.r ? 'Draw' : 'Defeated';
    $('sm-result').style.color = won ? 'var(--good)' : 'var(--bad)';
    $('sm-sub').textContent = `Rounds ${m.wins.p}–${m.wins.r} against ${m.rival.name} · Section ${m.sec.id} ${m.sec.title.en}`
      + (newlyBeaten && m.rival.secret && !prize ? ' · You beat the secret boss!' : '')
      + (newlyBeaten && DUDE_GOAL.includes(m.rival.id) && allBeaten() && !save.secret ? ' · Pip, Nova, Blitz and Sigma beaten… something in the lobby just woke up.' : '')
      + (newlyHard && !wasReady && pooReady() && !save.poo ? ' · You beat everyone on Hard… something stinky is hiding in the lobby.' : '')
      + (prize ? ' · YOU BEAT POO POO HEAD! Your next match: 3 extra lives and infinite credits.' : '');
    $('sm-coins').textContent = `+${coins} coins · ● ${save.coins}`;
    $('sm-tiles').innerHTML = [
      [score, 'Math score'],
      [`${Math.round(mt.acc * 100)}%`, `Right first try (${mt.first}/${mt.n} steps)`],
      [mt.n ? `${mt.avg.toFixed(1)} s` : '–', 'Average time per step'],
      [`${clashWins}/${m.clashes.length}`, 'Clashes won'],
    ].map(([v, l]) => `<div class="tile"><b>${v}</b><span>${l}</span></div>`).join('');
    const missed = m.steps.filter(s => !s.first);
    $('sm-review').innerHTML = missed.length
      ? `<div class="lbl">Review these steps</div><ul class="review">${missed.map(s => `<li><b>${esc(srcLabel(s.pid))}, ${GEN.has(s.pid) ? 'question' : 'step'} ${s.si + 1}:</b> ${bi(s.prompt)}<div class="muted">${bi(s.takeaway)}</div></li>`).join('')}</ul>`
      : '<div class="lbl">Review</div><div class="muted">Every step right on the first try. Nothing to review!</div>';
    $('sm-board').innerHTML = boardHtml(entry);
    $('sm-again').focus();
  }

  // ------------------------------------------------------------------ input
  const HOTKEYS = '1234567890-=[]\\;';        // weapon slots 1-16 on the hotbar
  // the same keys by position on the keyboard, so they still work while Shift (sprint) is held
  const SLOT_CODES = ['Digit1', 'Digit2', 'Digit3', 'Digit4', 'Digit5', 'Digit6', 'Digit7', 'Digit8', 'Digit9', 'Digit0', 'Minus', 'Equal', 'BracketLeft', 'BracketRight', 'Backslash', 'Semicolon'];
  const MOVE_KEYS = new Set(['w', 'a', 's', 'd', 'arrowup', 'arrowdown', 'arrowleft', 'arrowright', 'j', ' ', 'shift']);
  let lastW = 0;
  window.addEventListener('keydown', e => {
    const k = e.key.toLowerCase();
    if (e.target && e.target.tagName === 'INPUT') return;
    if (S.mode === 'fight') {
      if (MOVE_KEYS.has(k)) { input.keys.add(k); e.preventDefault(); }
      if (k === ' ' && !e.repeat) input.jumpQ = true;
      if (k === 'w' && !e.repeat) { const now = performance.now(); if (now - lastW < 300) input.sprintW = true; lastW = now; }   // double-tap W = sprint
      if ((k === 'q' || k === 'k') && !e.repeat) input.dashQ = true;
      if (k === 'r' && !e.repeat) input.eatQ = true;
      if ((k === 'f' || k === 'e' || k === 'l') && !e.repeat) input.ultQ = true;
      if (isSky() && !e.repeat) {          // Sky Smash: G throws a gust where you look, V launches you straight up
        if (k === 'g') input.gustQ = 'aim';
        if (k === 'v') input.gustQ = 'self';
      }
      const slot = SLOT_CODES.includes(e.code) ? SLOT_CODES.indexOf(e.code) : k.length === 1 ? HOTKEYS.indexOf(k) : -1;   // (e.key: number pad)
      if (slot >= 0 && S.f) switchWeapon(S.f.p, hotbar('p')[slot]);
      if (k === 'escape' || k === 'p') pause();
      return;
    }
    if (S.mode === 'paused' && (k === 'escape' || k === 'p')) { resume(); return; }
    if (e.repeat) return;
    const idx = ['1', '2', '3'].indexOf(k);
    if (idx >= 0 && S.mode === 'armory') answerArmory('ABC'[idx]);
    if (idx >= 0 && S.mode === 'clash') answerClash('ABC'[idx]);
    if (k === 'enter' && S.mode === 'shop' && document.activeElement === document.body) startRound();
  });
  window.addEventListener('keyup', e => {
    const k = e.key.toLowerCase();
    input.keys.delete(k);
    if (k === 'w') input.sprintW = false;
  });
  // mouse wheel cycles through the hotbar
  hud.addEventListener('wheel', e => {
    if (S.mode !== 'fight' || !S.f) return;
    e.preventDefault();
    const bar = hotbar('p'), i = bar.indexOf(S.f.p.weapon.id);
    switchWeapon(S.f.p, bar[(i + (e.deltaY > 0 ? 1 : -1) + bar.length) % bar.length]);
  }, { passive: false });
  window.addEventListener('blur', () => { input.keys.clear(); input.down = false; pause(); });

  // Mouse: click the arena to capture the mouse (pointer lock). Left button attacks, right button fires the finisher.
  hud.addEventListener('pointerdown', e => {
    if (S.mode !== 'fight') return;
    if (!locked()) requestLock();
    if (e.button === 2) { if (isSky()) input.gustQ = 'aim'; else input.ultQ = true; }   // Sky Smash: right-click = gust charge
    else if (e.button === 0) input.down = true;
  });
  window.addEventListener('pointerup', e => { if (e.button === 0) input.down = false; });
  hud.addEventListener('contextmenu', e => e.preventDefault());

  // ------------------------------------------------------------------ drawing: HUD over the 3D view, small 2D pictures for menus
  function roundRect(c, x, y, w, h, r) {
    c.beginPath(); c.moveTo(x + r, y); c.arcTo(x + w, y, x + w, y + h, r); c.arcTo(x + w, y + h, x, y + h, r);
    c.arcTo(x, y + h, x, y, r); c.arcTo(x, y, x + w, y, r); c.closePath();
  }

  // top-down weapon picture, used by the small lobby portraits
  function drawWeapon(c, f) {
    const w = f.weapon;
    c.save();
    c.lineCap = 'round';
    if (w.id === 'staff') {
      c.strokeStyle = '#a16207'; c.lineWidth = 6; c.beginPath(); c.moveTo(4, 14); c.lineTo(58, 14); c.stroke();
      c.fillStyle = '#e2e8f0'; c.beginPath(); c.arc(60, 14, 6, 0, Math.PI * 2); c.fill();
    } else if (w.id === 'yara') {
      for (const s of [-1, 1]) {
        c.fillStyle = '#3f3f46'; roundRect(c, 6, 15 * s - 7, 46, 14, 4); c.fill();
        c.fillStyle = '#18181b'; roundRect(c, 46, 15 * s - 9, 10, 18, 3); c.fill();
        c.fillStyle = '#fb923c'; c.fillRect(20, 15 * s - 7, 4, 14); c.fillRect(32, 15 * s - 7, 4, 14);
      }
    } else if (w.id === 'poogun') {               // bronze barrels, gold band, toilet-paper-roll drum
      c.fillStyle = '#78350f'; roundRect(c, 4, 5, 22, 18, 4); c.fill();
      c.fillStyle = '#92400e'; for (const y of [9, 14, 19]) { roundRect(c, 24, y - 2, 36, 4, 2); c.fill(); }
      c.fillStyle = '#facc15'; c.fillRect(46, 6, 3, 16);
      c.fillStyle = '#f8fafc'; c.beginPath(); c.arc(13, 2, 7, 0, Math.PI * 2); c.fill();
      c.fillStyle = '#9ca3af'; c.beginPath(); c.arc(13, 2, 2.5, 0, Math.PI * 2); c.fill();
    }
    c.restore();
  }

  function drawTotem(c, x, y, s) {               // Tiki Totem: three stacked faces with leaves on top
    c.save(); c.translate(x, y); c.scale(s, s);
    c.fillStyle = '#22c55e';
    for (const a of [-0.7, 0, 0.7]) { c.save(); c.translate(0, -30); c.rotate(a); c.beginPath(); c.ellipse(0, -9, 4.5, 11, 0, 0, Math.PI * 2); c.fill(); c.restore(); }
    for (const [col, by] of [['#d97706', -22], ['#b45309', -6], ['#92400e', 10]]) {
      c.fillStyle = col; roundRect(c, -14, by - 8, 28, 16, 4); c.fill();
      c.strokeStyle = '#451a03'; c.lineWidth = 2; c.stroke();
      c.fillStyle = '#fef3c7'; c.fillRect(-9, by - 4, 6, 4); c.fillRect(3, by - 4, 6, 4);
      c.fillStyle = '#451a03'; c.fillRect(-5, by + 2, 10, 3);
    }
    c.restore();
  }

  // a cartoon poo swirl seen from the side: three stacked blobs and a curl on top (Poo Poo Head's button and HUD)
  function drawPoo(c, x, y, s, face = true) {
    c.save(); c.translate(x, y); c.scale(s, s);
    c.lineWidth = 2; c.strokeStyle = '#451a03';
    for (const [by, rx, ry, col] of [[12, 20, 9, '#78350f'], [2, 15, 8, '#92400e'], [-7, 10, 6.5, '#a16207']]) {
      c.fillStyle = col; c.beginPath(); c.ellipse(0, by, rx, ry, 0, 0, Math.PI * 2); c.fill(); c.stroke();
    }
    c.fillStyle = '#a16207'; c.beginPath(); c.moveTo(-3, -11); c.quadraticCurveTo(4, -23, 9, -15); c.quadraticCurveTo(3, -14, 3, -10); c.closePath(); c.fill(); c.stroke();
    if (face) {
      for (const ex of [-6, 6]) {
        c.fillStyle = '#fff'; c.beginPath(); c.arc(ex, 1, 3.6, 0, Math.PI * 2); c.fill();
        c.fillStyle = '#111'; c.beginPath(); c.arc(ex + 0.8, 1.4, 1.7, 0, Math.PI * 2); c.fill();
      }
      c.strokeStyle = '#fef3c7'; c.lineWidth = 1.8; c.beginPath(); c.arc(0, 9, 6, 0.15 * Math.PI, 0.85 * Math.PI); c.stroke();
    }
    c.restore();
  }

  // top-down fighter picture, used by the small lobby portraits
  function drawBody(c, f, scale = 1) {
    const L = f.look;
    c.save();
    c.translate(f.x, f.y); c.scale(scale, scale);
    c.fillStyle = 'rgba(0,0,0,.35)'; c.beginPath(); c.ellipse(4, 10, 26, 16, 0, 0, Math.PI * 2); c.fill();
    c.rotate(f.face);
    if (L.glow) { c.shadowColor = L.glow; c.shadowBlur = 18; }
    drawWeapon(c, f);
    c.fillStyle = L.body; c.strokeStyle = L.rim; c.lineWidth = 3;
    c.beginPath(); c.ellipse(0, 0, 15, 24, 0, 0, Math.PI * 2); c.fill(); c.stroke();
    c.shadowBlur = 0;
    c.fillStyle = L.accent;
    for (const s of [-1, 1]) { c.beginPath(); c.arc(15, 14 * s, 5.5, 0, Math.PI * 2); c.fill(); c.stroke(); }
    if (L.poo) {                                  // Poo Poo Head from above: a brown swirl with big eyes
      for (const [r, col] of [[13, '#78350f'], [9.5, '#92400e'], [6, '#a16207']]) { c.fillStyle = col; c.beginPath(); c.arc(-1, 0, r, 0, Math.PI * 2); c.fill(); c.stroke(); }
      c.fillStyle = '#a16207'; c.beginPath(); c.arc(-2, 0, 2.6, 0, Math.PI * 2); c.fill();
      for (const s of [-1, 1]) {
        c.fillStyle = '#fff'; c.beginPath(); c.arc(9, 5 * s, 3.2, 0, Math.PI * 2); c.fill();
        c.fillStyle = '#111'; c.beginPath(); c.arc(10.2, 5 * s, 1.6, 0, Math.PI * 2); c.fill();
      }
    } else {
      c.fillStyle = L.accent; c.beginPath(); c.arc(0, 0, 12, 0, Math.PI * 2); c.fill();
      c.fillStyle = L.rim; c.beginPath(); c.arc(0, 0, 12, Math.PI / 2, Math.PI * 1.5); c.closePath(); c.fill();
      c.fillStyle = '#0f172a';
      c.beginPath(); c.arc(7, -4.5, 2, 0, Math.PI * 2); c.arc(7, 4.5, 2, 0, Math.PI * 2); c.fill();
    }
    if (L.hat) drawHat(c, L.hat);
    if (L.shades) {                               // the Dude's sunglasses
      c.fillStyle = '#020617';
      for (const s of [-1, 1]) { c.beginPath(); c.ellipse(7.5, 4.8 * s, 2.8, 3.8, 0, 0, Math.PI * 2); c.fill(); }
      c.fillRect(6.6, -1.5, 1.8, 3);
      c.fillStyle = 'rgba(255,255,255,.7)'; c.fillRect(8.4, -7, 1, 2); c.fillRect(8.4, 2.6, 1, 2);
    }
    c.restore();
  }

  // the new rivals' headgear seen from above (the head faces +x)
  function drawHat(c, hat) {
    const circle = (x, y, r) => { c.beginPath(); c.arc(x, y, r, 0, Math.PI * 2); };
    c.lineWidth = 2;
    if (hat === 'hardhat') {
      c.fillStyle = '#facc15'; c.strokeStyle = '#a16207'; circle(1, 0, 14.5); c.fill(); c.stroke();
      circle(0, 0, 11); c.stroke(); c.beginPath(); c.moveTo(-11, 0); c.lineTo(11, 0); c.stroke();
    } else if (hat === 'headband') {
      c.strokeStyle = '#fff'; c.lineWidth = 3.4; circle(0, 0, 11.5); c.stroke();
      c.beginPath(); c.moveTo(-11, -1); c.lineTo(-22, -6); c.moveTo(-11, 1); c.lineTo(-21, 5); c.stroke();
    } else if (hat === 'crest') {                  // Polly: three parrot feathers fanned out behind the head
      for (const [col, a] of [['#ef4444', -0.5], ['#facc15', 0], ['#3b82f6', 0.5]]) {
        c.save(); c.rotate(Math.PI + a); c.fillStyle = col; c.beginPath(); c.ellipse(10, 0, 8, 3, 0, 0, Math.PI * 2); c.fill(); c.restore();
      }
    } else if (hat === 'goggles') {
      c.strokeStyle = '#292524'; c.lineWidth = 2.4; circle(0, 0, 11.6); c.stroke();
      for (const s of [-1, 1]) { c.fillStyle = '#fbbf24'; c.strokeStyle = '#b45309'; c.lineWidth = 2; circle(6, 5 * s, 3.6); c.fill(); c.stroke(); }
    } else if (hat === 'mask') {
      c.fillStyle = '#18181b'; c.beginPath(); c.arc(0, 0, 12.2, -1.25, 1.25); c.closePath(); c.fill();
      c.strokeStyle = '#a78bfa'; c.lineWidth = 3; circle(0, 0, 11.6); c.stroke();
      c.beginPath(); c.moveTo(-11, -1); c.lineTo(-22, -5); c.moveTo(-11, 1); c.lineTo(-22, 4); c.stroke();
      c.fillStyle = '#fff'; for (const s of [-1, 1]) { c.fillRect(6.5, 4.5 * s - 1, 3.5, 2); }
    } else if (hat === 'medic') {
      c.fillStyle = '#f8fafc'; c.strokeStyle = '#0f766e'; circle(0, 0, 12.6); c.fill(); c.stroke();
      c.fillStyle = '#10b981'; c.fillRect(-2, -6.5, 4, 13); c.fillRect(-6.5, -2, 13, 4);
    }
  }

  function drawPortrait(canvas, look, weaponId, scale) {
    const c = canvas.getContext('2d');
    c.setTransform(1, 0, 0, 1, 0, 0);
    c.clearRect(0, 0, canvas.width, canvas.height);
    const s = canvas.width / 64;
    c.setTransform(s, 0, 0, s, 0, 0);
    drawBody(c, { x: 27, y: 34, face: -0.5, look, weapon: WEAPONS[weaponId] }, scale);
  }

  function bar(c, x, y, w, h, frac, color, back, rightToLeft) {
    c.fillStyle = back; roundRect(c, x, y, w, h, h / 2); c.fill();
    const fw = Math.max(0, w * clamp(frac, 0, 1));
    if (fw > 0) { c.fillStyle = color; roundRect(c, rightToLeft ? x + w - fw : x, y, fw, h, h / 2); c.fill(); }
  }

  function drawHud(c) {
    const F = S.f, m = S.match;
    c.fillStyle = 'rgba(5,8,18,.45)'; c.fillRect(0, 0, W, 84);
    const sides = [
      { f: F.p, name: save.name || 'You', x: 40, right: false },
      { f: F.r, name: m.rival.name, x: W - 40 - 440, right: true },
    ];
    for (const s of sides) {
      const f = s.f;
      const align = s.right ? 'right' : 'left', nx = s.right ? s.x + 440 : s.x;
      c.textBaseline = 'alphabetic'; c.textAlign = align;
      c.font = '800 18px system-ui, sans-serif'; c.fillStyle = '#fff';
      c.fillText(s.name, nx, 30);
      const nw = c.measureText(s.name).width;
      c.font = '600 13px system-ui, sans-serif'; c.fillStyle = '#94a3c9';
      const extra = s.right ? (m.rival.revives ? ` · 💩 revives × ${m.revives}` : '') : (m.lives > 0 ? ` · ❤ extra lives × ${m.lives}` : '');
      c.fillText(`${f.weapon.name}${f.shield > 0 ? ' · shield ' + Math.ceil(f.shield) : ''}${f.totem ? (s.right ? ' · Tiki Totem' : ' · Tiki Tiki Totem') : ''}${extra}`, s.right ? nx - nw - 12 : nx + nw + 12, 30);
      bar(c, s.x, 40, 440, 18, f.hp / f.max, f.hp / f.max > 0.3 ? (s.right ? '#fb7185' : '#4ade80') : '#f87171', '#1b2650', s.right);
      if (f.shield > 0) bar(c, s.right ? s.x + 440 - 440 * f.shield / f.max : s.x, 40, 440 * f.shield / f.max, 5, 1, '#67e8f9', 'rgba(0,0,0,0)', s.right);
      c.font = '800 12px system-ui, sans-serif'; c.lineWidth = 3; c.strokeStyle = 'rgba(0,0,0,.7)'; c.fillStyle = '#fff';
      c.strokeText(String(Math.ceil(f.hp)), s.right ? nx - 8 : nx + 8, 54); c.fillText(String(Math.ceil(f.hp)), s.right ? nx - 8 : nx + 8, 54);
      const full = f.ult >= 100, ux = s.right ? s.x + 140 : s.x;
      bar(c, ux, 64, 300, 9, f.ult / 100, full ? '#fde047' : '#a78bfa', '#1b2650', s.right);
      c.font = '700 12px system-ui, sans-serif'; c.fillStyle = full ? '#fde047' : '#94a3c9';
      const ultText = full ? (s.right ? 'FINISHER READY' : 'FINISHER READY · press F') : `Finisher ${Math.floor(f.ult)}%`;
      c.fillText(ultText, s.right ? ux - 10 : ux + 310, 73);
    }
    c.textAlign = 'center';
    c.font = '700 13px system-ui, sans-serif'; c.fillStyle = '#94a3c9';
    c.fillText(`ROUND ${m.round}`, W / 2, 24);
    c.font = '900 34px system-ui, sans-serif'; c.fillStyle = F.time <= 10 ? '#fca5a5' : '#fff';
    c.fillText(String(Math.ceil(F.time)), W / 2, 58);
    for (let i = 0; i < WINS_NEEDED; i++) {
      c.fillStyle = i < m.wins.p ? '#60a5fa' : '#26345e';
      c.beginPath(); c.arc(W / 2 - 40 - i * 16, 46, 6, 0, Math.PI * 2); c.fill();
      c.fillStyle = i < m.wins.r ? '#fb7185' : '#26345e';
      c.beginPath(); c.arc(W / 2 + 40 + i * 16, 46, 6, 0, Math.PI * 2); c.fill();
    }
    c.textAlign = 'left'; c.font = '600 12px system-ui, sans-serif'; c.fillStyle = 'rgba(203,213,225,.8)';
    c.fillText(isSky()
      ? 'Mouse look · WASD move · right-click / G gust · look down or V = launch up · Space in air = glider · hold click while falling = SMASH · Q dash · R eat · F finisher'
      : 'Mouse look · WASD move · Space jump · Shift sprint · Q dash · click attack · 1–9 0 - = weapons · R eat · F finisher · Esc pause', 16, 100);
  }

  function banner(c, big, small, color) {
    c.fillStyle = 'rgba(5,8,18,.55)'; c.fillRect(0, MID_Y - 70, W, 140);
    c.textAlign = 'center'; c.textBaseline = 'middle';
    c.font = '900 64px system-ui, sans-serif'; c.fillStyle = color;
    c.fillText(big, W / 2, MID_Y - 10);
    if (small) { c.font = '700 18px system-ui, sans-serif'; c.fillStyle = '#cbd5e1'; c.fillText(small, W / 2, MID_Y + 40); }
  }

  const P3 = (x, h, y) => window.ArenaView.project(x, h, y);

  function vignette(c, color) {
    const g = c.createRadialGradient(W / 2, H / 2, H * 0.32, W / 2, H / 2, H * 0.85);
    g.addColorStop(0, 'rgba(0,0,0,0)'); g.addColorStop(1, color);
    c.fillStyle = g; c.fillRect(0, 0, W, H);
  }

  // things in the 3D world that are easier to draw flat: sparks, fire trails, the totem, name tag, numbers
  function drawWorldFx(c, F) {
    for (const p of F.parts) {
      const q = P3(p.x, p.h, p.y); if (!q.on) continue;
      c.globalAlpha = clamp(p.t / 0.35, 0, 1); c.fillStyle = p.c;
      c.beginPath(); c.arc(q.x, q.y, clamp(3 * q.s, 1.5, 9), 0, Math.PI * 2); c.fill();
    }
    for (const p of F.proj) if (p.trail) p.trail.forEach((t, i) => {     // Yara Yara cannonball fire
      const q = P3(t.x, 54, t.y); if (!q.on) return;
      const k = (i + 1) / p.trail.length;
      c.globalAlpha = k * 0.45; c.fillStyle = i % 2 ? '#facc15' : '#f97316';
      c.beginPath(); c.arc(q.x, q.y, 14 * k * q.s, 0, Math.PI * 2); c.fill();
    });
    c.globalAlpha = 1;
    for (const e of F.fx) if (e.type === 'totem') {     // Tiki Totem revive: a big totem rises over the Dude
      const k = e.t / e.life;
      if (e.who === 'p') {                       // yours: it rises in front of you
        c.globalAlpha = Math.min(1, k * 2); drawTotem(c, W / 2, H / 2 - 60 - (1 - k) * 70, 2.6); c.globalAlpha = 1; continue;
      }
      const q = P3(e.x, 150 + (1 - k) * 60, e.y); if (!q.on) continue;
      c.globalAlpha = Math.min(1, k * 2); drawTotem(c, q.x, q.y, clamp(1.6 * q.s, 0.4, 3)); c.globalAlpha = 1;
    }
    const r = F.r, tag = P3(r.x, 124, r.y);
    if (tag.on && !F.over && !(r.ninjaDash && r.dashT > 0)) {   // (no name tag while Shade is vanished)
      c.font = '700 14px system-ui, sans-serif'; c.textAlign = 'center'; c.textBaseline = 'bottom';
      c.fillStyle = '#fecdd3'; c.strokeStyle = 'rgba(0,0,0,.6)'; c.lineWidth = 3;
      c.strokeText(S.match.rival.name, tag.x, tag.y); c.fillText(S.match.rival.name, tag.x, tag.y);
    }
    c.textAlign = 'center'; c.textBaseline = 'middle';
    for (const n of F.nums) {
      let x, y, size;
      if (n.who === 'p' && !F.over) { x = W / 2; y = H / 2 + 70 - (n.h - 104); size = 24; }   // yours show under the crosshair
      else { const q = P3(n.x, n.h, n.y); if (!q.on) continue; x = q.x; y = q.y; size = clamp(30 * q.s, 15, 44); }
      c.font = `900 ${Math.round(size)}px system-ui, sans-serif`;
      c.globalAlpha = clamp(n.t / 0.5, 0, 1); c.fillStyle = n.color; c.strokeStyle = 'rgba(0,0,0,.65)'; c.lineWidth = 4;
      c.strokeText(n.text, x, y); c.fillText(n.text, x, y);
    }
    c.globalAlpha = 1;
  }

  function drawUnicorns(c, F) {                  // the Dude's kill effect, flying out in 3D
    for (const u of F.unis) {
      const head = P3(u.x, u.h, u.y);
      if (!head.on) continue;
      const k = clamp((u.life - u.t) / 0.6, 0, 1);
      const pts = u.trail.map(t => P3(t.x, t.h, t.y)).filter(q => q.on);
      c.globalAlpha = 0.85 * k; c.lineCap = 'round';
      const stripe = clamp(4 * head.s, 1.5, 7);
      if (u.emoji) {                               // poo swirls leave little green stink puffs
        c.fillStyle = 'rgba(163,230,53,.45)';
        pts.forEach((q, i) => { if (i % 3) return; c.beginPath(); c.arc(q.x, q.y, stripe * 1.2, 0, Math.PI * 2); c.fill(); });
      } else RAINBOW.forEach((col, j) => {
        c.strokeStyle = col; c.lineWidth = stripe; c.beginPath();
        pts.forEach((q, i) => { const off = (j - 3) * stripe; if (i) c.lineTo(q.x, q.y + off); else c.moveTo(q.x, q.y + off); });
        c.stroke();
      });
      c.globalAlpha = k;
      const prev = pts.length > 1 ? pts[pts.length - 2] : head;
      c.save(); c.translate(head.x, head.y); if (head.x > prev.x) c.scale(-1, 1);
      c.font = `${Math.round(clamp(u.size * head.s * 1.2, 18, 96))}px "Segoe UI Emoji", "Apple Color Emoji", "Noto Color Emoji", sans-serif`;
      c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText(u.emoji || '🦄', 0, 0);
      c.restore();
    }
    c.globalAlpha = 1; c.lineCap = 'butt';
  }

  function crosshair(c, F) {
    const p = F.p, r = F.r, w = p.weapon;
    const dx = r.x - p.x, dy = r.y - p.y, d = Math.hypot(dx, dy) || 1, off = Math.abs(angDiff(Math.atan2(dy, dx), input.yaw));
    const onTarget = w.kind === 'melee' ? d <= w.range + r.r && off <= w.arc / 2 + Math.atan2(r.r, d) : d < w.range && off < Math.atan2(r.r + 4, d);
    const col = onTarget ? '#f87171' : '#ffffff', g = w.kind === 'melee' ? 11 : 6, cx = W / 2, cy = H / 2;
    c.strokeStyle = 'rgba(0,0,0,.5)'; c.lineWidth = 4;
    const lines = () => { c.beginPath(); c.moveTo(cx - g - 10, cy); c.lineTo(cx - g, cy); c.moveTo(cx + g, cy); c.lineTo(cx + g + 10, cy); c.moveTo(cx, cy - g - 10); c.lineTo(cx, cy - g); c.moveTo(cx, cy + g); c.lineTo(cx, cy + g + 10); c.stroke(); };
    lines(); c.strokeStyle = col; c.lineWidth = 2; lines();
    c.fillStyle = col; c.beginPath(); c.arc(cx, cy, 2, 0, Math.PI * 2); c.fill();
    if (p.draw > 0) {                             // bow pull meter
      c.strokeStyle = p.draw >= 1 ? '#fde047' : '#a3e635'; c.lineWidth = 4;
      c.beginPath(); c.arc(cx, cy, 26, -Math.PI / 2, -Math.PI / 2 + p.draw * Math.PI * 2); c.stroke();
    }
    if (p.atkCd > 0 && w.cd >= 0.5) {           // reload ring for slow weapons
      const k = 1 - p.atkCd / w.cd;
      c.strokeStyle = 'rgba(255,255,255,.55)'; c.lineWidth = 3;
      c.beginPath(); c.arc(cx, cy, 24, -Math.PI / 2, -Math.PI / 2 + k * Math.PI * 2); c.stroke();
    }
  }

  function rivalArrow(c, F) {                    // points at your rival when they are off screen
    const p = F.p, r = F.r;
    const q = P3(r.x, 60, r.y);
    if (q.on && q.x > 30 && q.x < W - 30) return;
    const left = angDiff(Math.atan2(r.y - p.y, r.x - p.x), input.yaw) < 0, y = H / 2, x = left ? 30 : W - 30;
    c.fillStyle = 'rgba(251,113,133,.95)'; c.beginPath();
    if (left) { c.moveTo(x - 14, y); c.lineTo(x + 10, y - 18); c.lineTo(x + 10, y + 18); }
    else { c.moveTo(x + 14, y); c.lineTo(x - 10, y - 18); c.lineTo(x - 10, y + 18); }
    c.closePath(); c.fill();
    c.font = '700 13px system-ui, sans-serif'; c.textAlign = left ? 'left' : 'right'; c.textBaseline = 'top';
    c.fillText(S.match.rival.name, left ? 16 : W - 16, y + 24);
  }

  function minimap(c, F) {
    const mw = 220, s = mw / AR.w, mh = AR.h * s, x0 = W - mw - 18, y0 = H - mh - 18;
    const X = x => x0 + (x - AR.x) * s, Y = y => y0 + (y - AR.y) * s;
    const p = F.p, r = F.r;
    c.fillStyle = 'rgba(8,13,28,.78)'; roundRect(c, x0 - 6, y0 - 6, mw + 12, mh + 12, 8); c.fill();
    c.save(); c.beginPath(); c.rect(x0, y0, mw, mh); c.clip();
    c.fillStyle = 'rgba(30,42,80,.9)'; c.fillRect(x0, y0, mw, mh);
    c.fillStyle = '#64748b';
    for (const pl of PILLARS) { c.beginPath(); c.arc(X(pl.x), Y(pl.y), pl.r * s, 0, Math.PI * 2); c.fill(); }
    if ((r.aimT > 0 || r.burstN > 0) && r.weapon.oneShot) {
      c.strokeStyle = r.weapon.burst ? 'rgba(163,230,53,.95)' : 'rgba(248,113,113,.95)'; c.lineWidth = 2;
      c.beginPath(); c.moveTo(X(r.x), Y(r.y)); c.lineTo(X(r.x + Math.cos(r.face) * 1300), Y(r.y + Math.sin(r.face) * 1300)); c.stroke();
    }
    for (const q of F.proj) {
      if (q.kind === 'bomb') { c.fillStyle = '#fb923c'; c.beginPath(); c.arc(X(q.x), Y(q.y), 4.5, 0, Math.PI * 2); c.fill(); continue; }   // Boom's bomb
      c.fillStyle = q.owner === p ? '#bfdbfe' : '#fda4af'; c.fillRect(X(q.x) - 1.5, Y(q.y) - 1.5, 3, 3);
    }
    c.fillStyle = 'rgba(96,165,250,.28)';
    c.beginPath(); c.moveTo(X(p.x), Y(p.y)); c.arc(X(p.x), Y(p.y), 46, input.yaw - 0.9, input.yaw + 0.9); c.closePath(); c.fill();
    for (const [f, col] of [[r, '#fb7185'], [p, '#60a5fa']]) { c.fillStyle = col; c.beginPath(); c.arc(X(f.x), Y(f.y), 4.5, 0, Math.PI * 2); c.fill(); }
    c.restore();
    c.strokeStyle = 'rgba(96,165,250,.6)'; c.lineWidth = 1.5; c.strokeRect(x0, y0, mw, mh);
  }

  function heartPath(c, x, y, s) {
    c.beginPath(); c.moveTo(x, y + s * 0.9);
    c.bezierCurveTo(x - s * 1.4, y - s * 0.1, x - s * 0.6, y - s * 1.1, x, y - s * 0.35);
    c.bezierCurveTo(x + s * 0.6, y - s * 1.1, x + s * 1.4, y - s * 0.1, x, y + s * 0.9);
    c.closePath();
  }
  function heart(c, x, y, v, col) {               // v = how full (0 … 1)
    heartPath(c, x, y, 8); c.fillStyle = 'rgba(0,0,0,.55)'; c.fill();
    if (v > 0) { c.save(); heartPath(c, x, y, 8); c.clip(); c.fillStyle = col; c.fillRect(x - 12, y - 12, 24 * v, 24); c.restore(); }
    heartPath(c, x, y, 8); c.strokeStyle = 'rgba(0,0,0,.85)'; c.lineWidth = 1.5; c.stroke();
  }

  // block-game style hotbar (keys 1–9 0 - = / mouse wheel), hearts above it, pies next to it
  function weaponPanel(c, F) {
    // at least 9 slots (empty ones dimmed), so the hearts and labels above never squeeze together; up to 16 (keys 0 - = [ ] \ ;),
    // which get smaller past 12 so they stay clear of the minimap
    const p = F.p, slots = hotbar('p'), n = Math.max(9, slots.length), gap = 4, sz = n > 12 ? Math.floor(600 / n) - gap : 46, small = sz < 46;
    const x0 = W / 2 - (n * (sz + gap) - gap) / 2, y0 = H - sz - 14;
    for (let i = slots.length; i < n; i++) {
      const x = x0 + i * (sz + gap);
      c.fillStyle = 'rgba(10,14,30,.4)'; c.fillRect(x, y0, sz, sz);
      c.strokeStyle = 'rgba(148,163,201,.25)'; c.lineWidth = 1; c.strokeRect(x, y0, sz, sz);
    }
    slots.forEach((id, i) => {
      const w = WEAPONS[id], x = x0 + i * (sz + gap), sel = p.weapon.id === id;
      c.fillStyle = sel ? 'rgba(255,255,255,.22)' : 'rgba(10,14,30,.72)'; c.fillRect(x, y0, sz, sz);
      c.fillStyle = w.color; c.fillRect(x + (small ? 5 : 8), y0 + (small ? 12 : 9), sz - (small ? 10 : 16), small ? 7 : 11);
      c.font = small ? '700 8px system-ui, sans-serif' : '700 10px system-ui, sans-serif'; c.fillStyle = '#e2e8f0'; c.textAlign = 'center'; c.textBaseline = 'middle';
      c.fillText(w.name.split(' ').pop().slice(0, small ? 6 : 8), x + sz / 2, y0 + (small ? sz - 7 : 32));
      c.textAlign = 'left'; c.fillStyle = 'rgba(255,255,255,.65)'; c.fillText(HOTKEYS[i] || '', x + 3, y0 + 7);
      if (sel && p.atkCd > 0) {
        const k = clamp(p.atkCd / w.cd, 0, 1);
        c.fillStyle = 'rgba(0,0,0,.45)'; c.fillRect(x, y0 + sz * (1 - k), sz, sz * k);
      }
      c.strokeStyle = sel ? '#ffffff' : 'rgba(148,163,201,.6)'; c.lineWidth = sel ? 3 : 1.5; c.strokeRect(x, y0, sz, sz);
    });
    const px = x0 + n * (sz + gap) + 8;
    c.textAlign = 'left'; c.textBaseline = 'middle';
    c.font = '22px "Segoe UI Emoji", "Apple Color Emoji", sans-serif'; c.fillText('🥧', px, y0 + sz / 2);
    c.font = '800 14px system-ui, sans-serif'; c.fillStyle = '#facc15'; c.fillText(`× ${S.match.pies.p}  (R)`, px + 28, y0 + sz / 2);
    // 10 hearts = 200 health; gold hearts = shield / gold health
    const hy = y0 - 16;
    for (let i = 0; i < 10; i++) heart(c, x0 + 8 + i * 18, hy, clamp((p.hp - i * 20) / 20, 0, 1), '#ef4444');
    for (let i = 0; i < Math.ceil(p.shield / 20); i++) heart(c, x0 + 8 + (10 + i) * 18 + 4, hy, clamp((p.shield - i * 20) / 20, 0, 1), '#facc15');
    if (S.match.lives > 0) {                      // extra lives (prize for beating Poo Poo Head)
      const lx = x0, ly = hy - 20;                // just above the hearts, clear of the weapon name
      c.font = '900 14px system-ui, sans-serif'; c.textAlign = 'left'; c.textBaseline = 'middle'; c.fillStyle = '#fca5a5';
      c.strokeStyle = 'rgba(0,0,0,.6)'; c.lineWidth = 3;
      const t = `❤ +${S.match.lives} extra ${S.match.lives === 1 ? 'life' : 'lives'}`;
      c.strokeText(t, lx, ly); c.fillText(t, lx, ly);
    }
    let status = p.weapon.name, col = p.weapon.color;
    if (p.eatT > 0) { status = `Eating… ${p.eatT.toFixed(1)} s`; col = '#facc15'; }
    else if (p.slowT > 0) { status = 'Frozen: half speed!'; col = '#a5f3fc'; }
    else if (p.draw > 0) { status = p.draw >= 1 ? 'Full pull: let go to shoot!' : `Pulling the bow ${Math.round(p.draw * 100)}%`; col = '#a3e635'; }
    else if (p.sprint) { status = `Sprinting · ${p.weapon.name}`; }
    c.font = '800 14px system-ui, sans-serif'; c.textAlign = 'right'; c.fillStyle = col;
    c.strokeStyle = 'rgba(0,0,0,.6)'; c.lineWidth = 3;
    const sx = x0 + n * (sz + gap) - gap;
    c.strokeText(status, sx, hy); c.fillText(status, sx, hy);
    if (p.dashCd <= 0) { c.textAlign = 'left'; c.font = '700 12px system-ui, sans-serif'; c.fillStyle = '#93c5fd'; c.fillText('Dash ready · Q', px, hy); }
    if (p.combo >= 3) {                              // combo counter
      c.textAlign = 'left'; c.font = '900 30px system-ui, sans-serif'; c.fillStyle = '#fde047';
      c.strokeStyle = 'rgba(0,0,0,.7)'; c.lineWidth = 4;
      c.strokeText(`COMBO ×${p.combo}`, 40, H / 2 + 40); c.fillText(`COMBO ×${p.combo}`, 40, H / 2 + 40);
    }
  }

  function warnings(c, F) {
    const p = F.p, r = F.r;
    if (p.flash > 0) vignette(c, `rgba(239,68,68,${0.6 * clamp(p.flash / 0.12, 0, 1)})`);
    c.textAlign = 'center'; c.textBaseline = 'middle';
    if ((r.aimT > 0 || r.burstN > 0) && r.weapon.oneShot && Math.abs(angDiff(Math.atan2(p.y - r.y, p.x - r.x), r.face)) < 0.3) {
      const storm = r.burstN > 0 || r.weapon.burst;
      vignette(c, storm ? `rgba(132,204,22,${0.28 + 0.22 * Math.sin(S.clock * 20)})` : `rgba(239,68,68,${0.3 + 0.25 * Math.sin(S.clock * 20)})`);
      c.font = '900 30px system-ui, sans-serif'; c.fillStyle = storm ? '#d9f99d' : '#fecaca';
      c.fillText(r.burstN > 0 ? '⚠ POO STORM: RUN SIDEWAYS OR DASH! ⚠' : storm ? '⚠ SPINNING UP AT YOU: MOVE! ⚠' : '⚠ AIMED AT YOU: DODGE! ⚠', W / 2, H / 2 - 70);
    }
    const bomb = F.proj.find(q => q.kind === 'bomb' && Math.hypot(q.x - p.x, q.y - p.y) < q.splash + 60);
    if (bomb) {
      vignette(c, `rgba(251,146,60,${0.25 + 0.2 * Math.sin(S.clock * 24)})`);
      c.font = '900 28px system-ui, sans-serif'; c.fillStyle = '#fed7aa';
      c.fillText(`💣 BOMB! GET AWAY! ${Math.max(0, bomb.life).toFixed(1)} s`, W / 2, H / 2 - 150);
    }
    if (r.ultT > 0 && Math.hypot(r.x - p.x, r.y - p.y) < ULT_R + 40) {
      c.font = '900 24px system-ui, sans-serif'; c.fillStyle = '#fde047';
      c.fillText('Finisher incoming: get out of the ring!', W / 2, H / 2 - 110);
    }
  }

  // Sky Smash HUD: gust charges, height, the smash you would deal right now, glider, incoming smash
  function skyHud(c, F) {
    const p = F.p, r = F.r, gz = groundAt(p), up = (p.z - gz) / SKY.block;
    c.textAlign = 'left'; c.textBaseline = 'middle';
    c.font = '800 16px system-ui, sans-serif'; c.fillStyle = '#bae6fd'; c.strokeStyle = 'rgba(0,0,0,.6)'; c.lineWidth = 3;
    const g = `💨 Gust charges × ${p.gusts}${p.gustCd > 0 ? ' (…)' : ''}`;
    c.strokeText(g, 24, H - 120); c.fillText(g, 24, H - 120);
    c.font = '600 12px system-ui, sans-serif'; c.fillStyle = 'rgba(203,213,225,.85)';
    c.fillText('right-click / G: throw · look down or V: launch up', 24, H - 100);
    c.textAlign = 'center';
    if (up > 0.3) {
      c.font = '800 15px system-ui, sans-serif'; c.fillStyle = '#e0e7ff';
      const h = `↑ ${up.toFixed(1)} blocks up`;
      c.strokeText(h, W / 2, H / 2 + 46); c.fillText(h, W / 2, H / 2 + 46);
    }
    const fall = p.vz < 0 ? Math.max(0, (p.peak - p.z) / SKY.block) : 0;
    if (fall >= 1) {                     // live smash damage: teaches how height turns into damage
      const dmg = 12 + smashBonus(fall);
      c.font = '900 26px system-ui, sans-serif'; c.fillStyle = dmg >= 80 ? '#f0abfc' : '#c4b5fd';
      const s = `SMASH ${dmg}  (fell ${fall.toFixed(1)} blocks)`;
      c.strokeText(s, W / 2, H / 2 + 76); c.fillText(s, W / 2, H / 2 + 76);
      if (p.vz < -650) {                 // speed lines while diving
        c.strokeStyle = 'rgba(255,255,255,.25)'; c.lineWidth = 2;
        for (let i = 0; i < 14; i++) {
          const a = (i / 14) * Math.PI * 2 + S.clock * 3, r1 = 260 + (i % 3) * 30;
          c.beginPath(); c.moveTo(W / 2 + Math.cos(a) * r1, H / 2 + Math.sin(a) * r1 * 0.6); c.lineTo(W / 2 + Math.cos(a) * (r1 + 90), H / 2 + Math.sin(a) * (r1 + 90) * 0.6); c.stroke();
        }
      }
    }
    if (p.glide) {
      c.font = '800 16px system-ui, sans-serif'; c.fillStyle = '#a7f3d0';
      c.strokeText('GLIDING · look down to dive · Space to close', W / 2, 130); c.fillText('GLIDING · look down to dive · Space to close', W / 2, 130);
    }
    // the rival is diving at you
    if (r.z - p.z > 90 && r.vz < -150 && Math.hypot(r.x - p.x, r.y - p.y) < 220) {
      vignette(c, `rgba(167,139,250,${0.3 + 0.2 * Math.sin(S.clock * 20)})`);
      c.font = '900 26px system-ui, sans-serif'; c.fillStyle = '#ddd6fe';
      c.strokeText('⚠ SMASH INCOMING: dodge (Q) or gust them!', W / 2, H / 2 - 90); c.fillText('⚠ SMASH INCOMING: dodge (Q) or gust them!', W / 2, H / 2 - 90);
    }
  }

  function draw() {
    const F = S.f;
    const fightView = !!F && ['fight', 'clash', 'paused', 'frozen-test'].includes(S.mode);
    const inFight = fightView && S.mode !== 'clash' && S.mode !== 'paused';
    if (document.body.classList.contains('in-fight') !== inFight) document.body.classList.toggle('in-fight', inFight);   // hides the corner toggles over the minimap
    const rv = S.match ? S.match.rival : rivalById(save.rival);
    if (has3d) {
      const m = S.match;
      window.ArenaView.render({ F: fightView ? F : null, yaw: input.yaw, pitch: input.pitch, clock: S.clock,
        board: fightView && m ? { round: m.round, time: F.time, pName: save.name || 'You', rName: m.rival.name, wp: m.wins.p, wr: m.wins.r } : null,
        lobby: { pLook: skinById(save.skin), rLook: rv.look, rWeapon: rv.startWeapon || 'staff', rTotem: !!rv.totem } });
    }
    const c = ctx;
    c.setTransform(dpr, 0, 0, dpr, 0, 0);
    c.clearRect(0, 0, W, H);
    if (!has3d) {
      c.fillStyle = '#0b1020'; c.fillRect(0, 0, W, H);
      c.fillStyle = '#fca5a5'; c.font = '700 20px system-ui, sans-serif'; c.textAlign = 'center';
      c.fillText('3D graphics (WebGL) are not available in this browser, so the arena cannot be shown.', W / 2, H / 2);
    }
    if (!fightView) return;
    drawWorldFx(c, F);
    if (!F.over) { warnings(c, F); crosshair(c, F); rivalArrow(c, F); weaponPanel(c, F); if (isSky()) skyHud(c, F); }
    drawHud(c);
    minimap(c, F);
    if (F.intro > 0) banner(c, F.intro > 0.55 ? `ROUND ${S.match.round}` : 'FIGHT!', F.intro > 0.55 ? `${F.p.weapon.name} vs ${F.r.weapon.name}` : '', '#fff');
    if (F.over) {
      const w = F.over.winner, how = F.over.how === 'ko' ? 'K.O.' : 'Time up';
      if (w === 'p') banner(c, 'YOU WIN THE ROUND', how, '#4ade80');
      else if (w === 'r') banner(c, `${S.match.rival.name.toUpperCase()} WINS THE ROUND`, how, '#fb7185');
      else banner(c, 'DRAW', `${how} · nobody gets the point`, '#e2e8f0');
    }
    if (F.unis.length) drawUnicorns(c, F);
    if (S.mode === 'fight' && !locked() && !F.over && F.intro <= 0) {
      c.font = '700 16px system-ui, sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle';
      c.fillStyle = 'rgba(255,255,255,.85)'; c.strokeStyle = 'rgba(0,0,0,.6)'; c.lineWidth = 3;
      const t = 'Click the arena to aim with your mouse (or turn with ← →)';
      c.strokeText(t, W / 2, H / 2 + 120); c.fillText(t, W / 2, H / 2 + 120);
    }
  }

  // ------------------------------------------------------------------ loop
  function tick(dt) {
    S.clock += dt;
    if (S.mode === 'fight') updateFight(dt);
    else if (S.mode === 'clash') updateClash(dt);
    else if (S.mode === 'armory') updateArmory(dt);
  }
  let last = performance.now();
  let lastError = 0;
  function frame(now) {
    const dt = Math.min(0.05, (now - last) / 1000);
    last = now;
    // never let one bad frame freeze the whole game: report it and keep going
    try { tick(dt); draw(); } catch (e) { if (now - lastError > 2000) { console.error(e); lastError = now; } }
    requestAnimationFrame(frame);
  }

  // what the History & prizes screen (profile.js) needs to draw a player's collection
  window.DivisGame = { SKINS, RIVALS, WEAPONS, DIFFS, SECTIONS, drawPortrait, isUnlocked: unlocked, mode: () => S.mode };

  // test hooks (the Browser pane throttles requestAnimationFrame when hidden)
  window.__arena = {
    S, input, WEAPONS, RIVALS,
    advance(sec) { for (let t = 0; t < sec; t += 1 / 60) tick(1 / 60); draw(); },
    tick,                                                         // one game step without drawing (scripted test players)
    answer(k) { if (S.mode === 'armory') answerArmory(k); else if (S.mode === 'clash') answerClash(k); },
    unlock() { finishArmoryReading(); finishClashReading(); },   // skip the reading time
    act: armoryAct,                                               // press a feedback button: 'practice', 'practice-next', 'after-practice', 'after-wrong'
    flush, newMatch, openShop, startRound, shopAction, endClash, startClash: side => startClash(S.f[side]),
  };

  if (!SECTIONS.length) {
    document.body.innerHTML = '<p style="padding:20px">questions.js did not load.</p>';
    return;
  }
  applyToggles();
  drawTotem($('secret-icon').getContext('2d'), 30, 36, 0.7);
  drawPoo($('secret2-icon').getContext('2d'), 18, 20, 0.72);
  renderLobby();
  requestAnimationFrame(frame);
})();
