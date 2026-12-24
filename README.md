# Divisland (prototype)

A first-person 1-vs-1 fighting game where math pays for your gear. It is for **preparing** for the AMC 8, not for practising the exam itself: by default every round practises one basic rule or formula from an AMC 8 book chapter with short, quick questions (`basics.js`). Real contest problems are an option in the lobby. The 3D view uses three.js (copied to `vendor/three.min.js`, MIT license in `vendor/three-LICENSE.txt`), so it works offline. There is no build step.

Run it: serve the folder (`python -m http.server 4182 --directory amc8-math-arena`, the `math-arena` entry in `.claude/launch.json`) and open http://localhost:4182.

## Match loop

1. **Lobby:** type a name, pick a **math section** (1.1, 1.2, 4.1, 4.2, 4.3), a **rival** (10 of them, ★ to ★★★★, see [Rivals](#rivals)), a **difficulty** and a skin.
2. **Difficulty**
   - **Easy:** rivals hit softer, react slower, aim worse and take 1.5× longer in clashes. Basic-skill questions use small numbers (levels easy × 3, medium × 2).
   - **Normal:** levels easy × 2, medium × 2, harder.
   - **Hard:** rivals hit 25% harder, dodge and aim better and answer faster. Levels medium × 2, harder × 3.
   - With **real AMC problems** switched on, Easy uses only short ones (≤ 95 characters), Normal ≤ 130, Hard all. They come shortest first.
3. **Armory** (before every round), by default a **basic-skill round**: the skill's name, a rule card (the formula), then 5 quick A/B/C questions on it, getting a bit harder. Numbers are random every time and kept small enough to work out in your head (times-table sized; squares only up to 12 × 12 = 144, primes under 100, 3-digit divisibility checks). Every wrong option is a common mistake with a hint, and each answer shows a one-line worked solution. Rounds go through the chapter's skills in order and carry on in the next match.
   - 1.1: order of operations, making 100/1000, the distributive law, numbers near 100, 1 + 2 + … + n, plus-minus pairs.
   - 1.2: adding/subtracting, multiplying and dividing fractions, a fraction of a number, decimals/fractions/percents, comparing fractions.
   - 4.1: divisibility by 3 and 9, by 4 and 8, by 6 and 12, spotting primes, prime factorization, remainders from digit sums.
   - 4.2: GCF, LCM, GCF × LCM = a × b, "together again" (LCM), "equal groups" (GCF), counting multiples.
   - 4.3: counting factors in pairs, the number-of-factors formula, perfect squares and cubes, making a perfect square, powers, square roots, odd number of factors.
   - With real AMC problems switched on, a round is one contest problem split into steps instead.
   - **Reading time:** 10 s for a new question and 3 s for each later step. The answers are blurred and the clock waits during it. "I'm ready" ends it early.
   - Right on the first try earns 100 credits, plus up to 50 for speed: the full bonus within 15 s of the answers appearing on step 1, or 10 s on later steps.
   - **No guessing.** A wrong answer locks the question: it shows why that choice is wrong and what the right answer is (no second pick by elimination).
   - **Practice after a wrong answer** (once per armory round): 3 of the easiest questions of that skill, one at a time, with the rule card still on screen. Only right answers count toward the 3, so guessing makes it longer. No clock and no credits. With real AMC problems on, the practice mixes easy questions from the chapter's skills.
   - Then a **new question like the one you missed** (same skill and level, 3 s of reading time), worth 20 credits. Missing that one too shows the answer and moves on with 0. A real AMC step can't be remade, so it moves on after the practice.
   - Each first-try step also pre-charges your finisher (+12%).
4. **Shop:** weapons stay yours for the match and go on your **hotbar** (switch with 1–9, then 0, - and = and `[ ] \ ;` for slots 10–16, or the mouse wheel).
   - Starter Staff (free), Fraction Blades 200, Ratio Bow 250 (hold to pull, 6–28 damage), Prime Spear 300, Pi Blaster 350, Dice Cannon 400 (roll × 3), Factor Shotgun 450, Square Hammer 450, Ratio Railgun 550.
   - Top tier: Golden Ratio Sword 700, Prime Minigun 750, Exponent Rocket Launcher 800 (38 blast damage).
   - Legendary guns: Infinity Laser 1000 (4 damage every 0.08 s, no spread), Zero Freeze Ray 1200 (18 damage, half speed for 1.6 s), Factorial Fireworks 1500 (3 rockets, 26 blast each), Black Hole Cannon 2000 (pulls the rival in from 260 away, 75 blast; a dash breaks the pull). Rivals don't buy these, but Polly can copy them.
   - **Tiki Tiki Totem** 1000 (both game modes, one at a time): when you are knocked out you come back with half health and can't be hit for 1.2 s. Kept until it saves you. It is used before any prize extra lives, and doesn't count as health when time runs out.
   - Shield 80 (one round). **Golden Pie** 120 (max 3): press R to eat (1.1 s); heals 40 and adds 20 gold health.
5. **Fight (first person):** click the arena to capture the mouse. 200 health (10 hearts), 60 s, first to 4 round wins (at most 9 rounds).
   - Controls: mouse look · WASD · Space jump · Shift or double-tap W sprint · Q dash (you can't be hit while dashing) · click attack · F or right-click finisher · ←/→ also turn · Esc pause.
   - **Critical hits:** a melee hit while you're falling from a jump does 1.5× damage. A fully pulled bow shot is also a crit.
   - **Sprint hits:** a melee hit while sprinting knocks the rival 2.2× further. Sprint then breaks, so tap again.
   - Every hit pops the target up a little. A combo counter shows 3+ hits in a row.
   - The HUD shows a crosshair (red when your hit would land), a minimap, an arrow pointing to an off-screen rival, and warnings when the Dude aims at you or a finisher is charging near you.
6. **Clash:** firing a finisher while the other side's is charged freezes the fight. Both get step 1 of the shortest unused question in the pool, with 10 s of reading time first. Then it's a race: the first right answer wins, and a wrong answer loses. The loser takes 45 damage.
7. **Summary:** math score (credits from steps + 100 per clash won), first-try accuracy, average time per step, the steps to review, and a leaderboard (with difficulty). Coins unlock skins.

**Rivals:** they don't really solve problems. Their credits and clash speed are rolled from their profile, scaled by difficulty. They shop from their own wish lists (one weapon per round, maybe a shield and pies). In a fight they switch to their best ranged weapon when far and their best melee weapon up close. They also jump in for crits, sprint to close the gap, and eat pies when low and safe. Before each fight the shop shows a 💡 tip for the six new rivals and both bosses (in both game modes).

## Rivals

Each rival has one trick (added 2026-12-16 for the six new ones). The lobby lists them by stars; Pip stays first.

| Rival | Stars | Trick |
|---|---|---|
| Pip · Rookie | ★ | Slow, and misses a lot. |
| Brick · Tank | ★ | 300 health and only 35% of the normal knockback (gusts push him less too). Slow, with a hammer or spear. |
| Nova · Sharpshooter | ★★ | Keeps away and shoots. |
| Zip · Speedster | ★★ | The fastest runner (300), sprints whenever he closes in, and dashes straight at you from mid range. Only 160 health. |
| Polly · Copycat | ★★ | Gets a free copy of the weapon you last used (if it isn't the Starter Staff) and keeps it out. In Sky Smash she copies how many extra gust charges you bought last round. |
| Blitz · Brawler | ★★★ | Rushes in fast. |
| Boom · Bomber | ★★★ | Aims where you are going (he tracks how you move). Keeps a ranged weapon out: the Dice Cannon as soon as he can afford it (usually round 1; until then a bow), later the Rocket Launcher. If you get within 130 he drops a bomb at his feet and dashes away: it blinks for 1.1 s, shows its blast ring, then blows up (30 damage to you if your middle is within 122 of it, which is where the ring is drawn; his own bombs never hurt him; dashing dodges it). The HUD shows "💣 BOMB! GET AWAY!" with a countdown, and the minimap shows bombs as orange dots. In Sky Smash his dives aim where you are going. |
| Shade · Ninja | ★★★ | Twin blades, then the Golden Ratio Sword once she can afford it (usually from round 3). Her attack dash goes to a spot behind your back, and she vanishes in a puff of smoke for it (no model, no name tag; the minimap still shows her). Because she is invisible on the way, she comes out right behind you (64 units behind wherever you are looking when the dash ends), so turn around: for 0.6 s after she comes out she can't strike or start a finisher. Her dodge dashes are ordinary dashes (no smoke, still visible), so a puff of smoke always means she is going behind you. |
| Sigma · Champion | ★★★★ | Fast at fighting and at math. |
| Mint · Medic | ★★★★ | Heals 4 health a second once nobody has hit her for 2 s (shield hits count as hits). Always buys a shield when she can, fills up on Golden Pies (up to 3) and eats one below 60% health. |

**Balance (scripted careful player, Normal, Classic Arena: perfect math, sidesteps and dashes away from shots; half the matches with Sword/Spear, half with Railgun/Bow):** rounds won against Pip 24/26, Brick 24/33, Nova 24/30, Zip 24/28, Polly 22/30, Blitz 35/45, Boom 23/29, Shade 24/29, Mint 13/32, Sigma 13/36. That player wins almost every match against the 1–3 star rivals, 3 of 8 against Mint and 1 of 8 against Sigma. Bombs mostly push melee players away: the test player escaped 47 of 49. That player turns instantly, so Shade's trick can't fool it. A second scripted player that turns like a person (0.25 s to notice, about half a second for a full turn) wins about 4 rounds in 10 against Shade, 5 to 6 against Blitz and Boom, and about 2 against Mint and Sigma.

## Sky Smash mode

Pick **Sky Smash** under "Game mode" in the lobby. Same armory, clash and rivals, but an aerial mace fight (our own names for the mace / wind charge / glider style of block-game PvP):

- **Gravity Mace** (everyone's only weapon): 12 damage, plus a smash bonus for every block (50 units) you fell before the hit: +16 per block for the first 3, +8 per block for the next 5, +4 per block after that. So 3 blocks = 60 and 8 blocks = 100. **Hold the attack button while falling** and it smashes the moment you reach your rival. A smash bounces you up and uses up your fall, so there's no fall damage.
- **Gust Charges**: right-click or `G` throws one where you look. It bursts on contact, throwing everyone nearby up and away (3 damage). Look straight down, or press `V`, to burst it at your feet and launch yourself about 6.5 blocks up. Throw a second one at the top of the jump to go higher. Cooldown 0.5 s. You get 2 per round, +1 for every armory step right on the first try, and up to 4 more from the shop (60 credits each), with a maximum of 8.
- **Glider**: press `Space` in the air to open or close it. You fall slowly and fly where you look; look down to dive faster.
- **Falls** of more than 5 blocks cost 6 per extra block, unless you're gliding or you smash. **Pillar tops are platforms** (3.4 blocks up).
- Movement in the air is slower (except when gliding), so moving sideways or dashing dodges a smash. A warning shows when someone dives at you.
- **Rivals** launch with gusts, steer above you, and dive to smash. They aim at where they last saw you, with a delay and an error that depend on the rival and difficulty. Blitz and Sigma also chain two gusts. They dodge or gust you away when you dive at them.
- **Balance (scripted test player that launches, smashes and dodges):** it beats Pip 7 of 7, Nova on Easy 3 of 3, Blitz 2 of 5, Sigma 1 of 5 on Normal and 0 of 4 on Hard. Rounds are fast: 5–10 s.

## Secret boss: The Dude

- **How to unlock:** win a match against each of Pip, Nova, Blitz and Sigma (any difficulty). Then click the glowing tiki totem at the bottom-right corner of the lobby.
- **Yara Yara Cannons:** twin cannonballs, and one hit knocks you out, even through a shield. Before every shot there is a 1.1 s glow with red aim beams, and a "DODGE!" warning when it's aimed at you. The aim locks 0.45 s before firing, and the balls are slow (340), so sidestepping or dashing dodges it. Pillars block it.
- **Tiki Totem:** once per round, when he is knocked out, he comes back with half his health and can't be hit for 1.2 s.
- **Kill effect:** when he knocks you out, the camera pulls back, a 3D rainbow appears and rainbow unicorns fly out.

## Ultimate secret boss: Poo Poo Head

- **How to unlock:** win a match **on Hard** against every rival (all 10) and the Dude. Then click the tiny poo button at the **bottom-left** corner of the lobby. It is almost invisible (7% opacity, a bit more on hover) and never glows. Clicking it early says how many of the 11 you have beaten on Hard. Hard wins are saved from 2026-12-16 on; older ones are read back once from the leaderboard, which only kept the best 30 matches. The summary screen hints when the last one is done ("something stinky is hiding in the lobby").
- **Poo-Poo Minigun:** a 0.9 s spin-up (green glow, one aim beam, a "SPINNING UP AT YOU: MOVE!" warning), then a burst of 16 poo balls, one every 0.075 s, with a little spread. **One hit knocks you out**, even through a shield. During the burst he turns slowly (0.55 rad/s), so running sideways or dashing gets you out of it; the warning changes to "POO STORM: RUN SIDEWAYS OR DASH!". He moves at a third of his speed while spinning up or firing. Pillars block the balls.
- **5 revives per match:** each time he is knocked out he gets back up with half his health and can't be hit for 1.5 s ("POO REVIVE! N left"). The HUD shows how many are left. Once they are used up, he stays down.
- **Time-outs:** when a round's clock runs out, unused revives count as extra health (half a bar each), and so do your prize extra lives: a full bar each against normal rivals, but only half a bar each against him, the same as his revives. So you can't beat him by hitting him once and running out the clock: while he has 2 or more revives more than you have lives, only a knockout can win the round; after that, a big enough health lead can.
- **Sky Smash:** everyone has the mace, so his **dive SMASH** (a hit after falling at least a block) knocks you out in one hit instead. In Sky Smash he also has 230 health, dodges your dives more and launches more often.
- **Kill effect:** a green ring, a fountain of bouncing 💩 that leave green stink puffs, brown and green sparks, and a falling "plop plop plop" sound.
- **Prize:** beat him and your next match (with any rival) has **3 extra lives** (you come back with full health and 1.6 s of safety each time) and **infinite credits** (everything in the shop is free; your math score is unchanged). The lobby shows "Prize ready" until then. It is used up when that match ends; quitting a match keeps it. Beating him again (even with the prize) wins it again.
- **Balance (scripted players, prize used up between test matches):** in Classic Arena on Normal, with the Ratio Railgun a careful player wins about half the matches (4 of 8), and so does a slower, less accurate one (4 of 8). With anything else they almost never win: Rocket Launcher 0 of 6, Ratio Bow 0 of 6, Prime Minigun 0 of 6, Sword/Spear 0 of 4. On Hard, 0 of 6 even with the Railgun. So he is a weapon puzzle: stay far away, dodge the storms and shoot. In Sky Smash, a player that runs from his dives wins 3 of 8 on Normal and 1 of 6 on Hard. For comparison, the slower player beats Sigma 1 of 4 and Mint 0 of 4 with the Railgun on Normal.

## Players, history and prizes

Everything is saved in this browser on this device (localStorage) and, with online accounts on (see below), also online.

- **Who's playing?** Click the player chip in the lobby header. Each player has their own name, coins, skins, rivals beaten (also on Hard), secret bosses, prizes, chosen section/rival/difficulty and skill progress. "+ Add another player" opens the account screen, because every player needs an account (with accounts switched off it is "+ New player", which only asks for a name). A new player starts at 0 coins with the Cobalt skin. When a device has 2 or more players, the picker opens when the game loads (once per browser tab). Switching reloads the page. Players who are logged in on the device can be opened without a password; log out on a shared computer.
- **History & prizes** (lobby header and match summary):
  - **Points:** coins to spend, coins collected all time (coins + what skins cost), matches, win rate, best and total math score, average right-first-try and time per step, and a "math by section" table.
  - **Prize collection:** skins (with the date unlocked), rivals and bosses (wins against each, ✓ Beaten with the date of the first win, ★ Beaten on Hard; a secret boss stays a "???" card until unlocked), and the Poo Poo Head prize.
  - **Match history:** newest first, with filters (All, Wins, Losses, Sky Smash). Each match shows the rival, difficulty, mode and section, the math numbers, clashes, weapons bought, coins earned, any prizes won, and the steps missed with their worked answers. Up to 300 matches per player are kept.
  - **Save file:** export a player as a `.json` file, and import it on another computer or browser (Who's playing? → Import). Importing a player who is already on the device replaces them, after you confirm. Delete a player there too, also after a confirm; you can't delete the last one.
- **Shared by the device:** the leaderboard (it compares every player), 中文辅助, sound and graphics.
- **Upgrading:** the first time `db.js` runs, the save already in the browser becomes player 1, and that name's entries on the old leaderboard become their first history entries. The old leaderboard kept only the best 30 matches, so earlier games are missing. The old `amc8arena.*` keys are left in place as a backup.

## Online accounts

Required to play (since 2026-12-23, the parent's decision): a username and password. A player's coins, skins, prizes and history follow them to any computer, and there is an online leaderboard. It uses a free Supabase project. While `online-config.js` is empty, accounts are off and anyone can play without one.

- **No account, no game:** while nobody is logged in, the login screen covers the lobby and can't be closed, and `newMatch()` refuses to start. A login that runs out never interrupts a match: the login screen comes at the next match or in the lobby. Someone already logged in can keep playing without internet. This is a rule of the game page, not a lock: someone who knows the browser's developer tools could get around it.
- **Games from before accounts:** the login screen lists players already on the computer. Choosing one without an account offers to put that game into a new account. It can't be added to an account that already has a save.

- **Sign up:** anyone can. 3–16 letters, numbers or `_`, and a password of 8 or more characters. No email. The form warns kids not to use their real name.
- **Playing:** always from the local copy, so it works offline. Changes are sent about 1.5 s after they happen, never during a fight. The lobby button shows "saved", "saving…" or "not online".
- **Two computers:** if both changed the save, they are combined: coins earned and spent on both sides are added up, and matches, skins and beaten rivals are joined. This happens in the lobby.
- **Log out** goes back to the login screen, and that player stays locked on the device until the password is typed. This keeps siblings apart; it does not hide the data from someone who knows the browser's developer tools.
- **Set up:**
  1. Create a project at supabase.com.
  2. Run `online/schema.sql` in the SQL Editor.
  3. Turn off Authentication → Sign In / Providers → Email → "Confirm email".
  4. Put the project URL and the **publishable** key in `online-config.js`. Never the secret key.
- **Forgotten password:** in the SQL Editor, `select divis_admin_set_password('username', 'new password');`
- **Remove a player:** `select divis_admin_remove('username');`
- **Free plan:** Supabase pauses a project after a week without use. Restore it from the dashboard. While it is paused, nobody can log in or sign up; players who are already logged in keep playing, and their games catch up afterwards.
- **Limits:** the database only lets players reach their own save, but the game runs in the browser, so a player can still fake their own score.
- **Checking the database:** run `online/schema-test.sql` in the SQL Editor after any change to `schema.sql`. It makes test players, tries to break each rule, and ends with an error on purpose, which undoes everything. Look for "ALL OK".
- **Testing without Supabase:** `node online/test-server.mjs 4187` serves the game with a stand-in for the login and database.

## Files

- `index.html`: page, overlays and styles.
- `game.js`: game rules, rival AI and the HUD. The world is a flat arena map in (x, y).
- `view3d.js`: draws that map in 3D and projects points to the screen for the HUD. The look (2026-12): a stadium at golden hour inside a city skyline, with a low sun and soft shadows, sky reflections on metal, generated textures (court, concrete, stone tiles, windows), an animated crowd, light towers, ad boards and a score screen showing the round, time and wins. Fighters are people-shaped (faces, hair, clothes, shoes) with joints, a walk cycle, and arms that hold the weapon. Everything is made in code; there are no model files.
  - **Graphics: High / Low** (button in the bottom-right corner, saved; switching reloads the page from the lobby). Low turns off shadows, edge smoothing, the moving crowd and some city detail, for slow school laptops.
  - Speed: still scenery is merged into one mesh per material (about 70–110 draw calls). On High the screen sharpness drops by itself (to 1×) if frames keep taking longer than about 26 ms. On an Intel UHD laptop chip a frame takes about 4–5 ms of graphics time at the normal window size.
- `db.js`: the player database (loads before `game.js`). Its keys:
  - `amc8arena.db`: the player list and the current player.
  - `amc8arena.p.<id>.<key>`: each player's save (the same keys as before), plus `db.history` (matches) and `db.events` (skin unlocks).
  - `amc8arena.<zh|mute|gfx|board>`: shared by the device.
  - `game.js` reads and writes through `DivisDB.key()`, records each match in `endMatch()`, and shares its lists as `window.DivisGame`.
- `cloud.js`: online accounts (login screen, saving online, combining saves, online leaderboard). `online-config.js` holds the project's address, and `online/schema.sql` is the whole database.
- `profile.js`: the "Who's playing?" picker and the History & prizes screen (loads after `game.js`; it injects its own markup and styles).
- `basics.js`: the basic-skill question makers (31 skills over 5 chapters, English + Chinese). Checked by generating 41,850 questions and re-solving each one independently: every marked answer is right, the three choices always differ, and fractions in questions are in lowest terms.
- `short-stems.js`: (real AMC problems only) short, plain-word versions (English + Chinese) of the 47 long questions. The game shows these, with the original AMC wording under "Original AMC wording". Lengths for the difficulty pools are measured on these.
- `questions.js`: generated from the site's Monster Challenge data (`amc8-web` `origin/main`, `src/data/monster-challenge-*.ts`), 64 problems. Don't edit it by hand.
- `img/`: three problem figures.
- **Testing:** `window.__arena` exposes `advance(seconds)`, `tick(dt)` (one step without drawing, for scripted players), `answer(key)`, `unlock()` (skips the reading time), `act(name)` (presses a feedback button: `practice`, `practice-next`, `after-practice`, `after-wrong`), `flush()` and the state `S`; `ArenaView.stats()` gives draw calls and resolution, because the hidden Browser pane throttles `requestAnimationFrame`.

## Not in the prototype yet

- Playing against real friends online (needs a game server). Accounts share saves and scores, not live matches.
- Touch controls for phones and tablets.
- Balance (scripted player that sidesteps when aimed at and dashes when a ball is close): it beats the Dude in 5 of 8 rounds on Normal and 2 of 4 on Hard. On Easy it wins most rounds. A minigun slows you while firing, so it is a bad pick against him.
