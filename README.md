# Divisland (prototype)

A first-person 1-vs-1 fighting game where math pays for your gear. It is for **preparing** for the AMC 8, not for practising the exam itself: by default every round practises one basic rule or formula from an AMC 8 book chapter with short, quick questions (`basics.js`). Real contest problems are an option in the lobby. The 3D view uses three.js (copied to `vendor/three.min.js`, MIT license in `vendor/three-LICENSE.txt`), so it works offline. There is no build step.

Run it: serve the folder (`python -m http.server 4182 --directory amc8-math-arena`, the `math-arena` entry in `.claude/launch.json`) and open http://localhost:4182.

## Match loop

1. **Lobby:** type a name, pick a **math section** (1.1, 1.2, 4.1, 4.2, 4.3), a **rival** (Pip ★, Nova ★★, Blitz ★★★, Sigma ★★★★), a **difficulty** and a skin.
2. **Difficulty**
   - **Easy:** rivals hit softer, react slower, aim worse and take 1.5× longer in clashes. Basic-skill questions use small numbers (levels easy, easy, medium).
   - **Normal:** levels easy, medium, harder.
   - **Hard:** rivals hit 25% harder, dodge and aim better and answer faster. Levels medium, harder, harder.
   - With **real AMC problems** switched on, Easy uses only short ones (≤ 95 characters), Normal ≤ 130, Hard all. They come shortest first.
3. **Armory** (before every round), by default a **basic-skill round**: the skill's name, a rule card (the formula), then 3 quick A/B/C questions on it, getting a bit harder. Numbers are random every time and kept small enough to work out in your head (times-table sized; squares only up to 12 × 12 = 144, primes under 100, 3-digit divisibility checks). Every wrong option is a common mistake with a hint, and each answer shows a one-line worked solution. Rounds go through the chapter's skills in order and carry on in the next match.
   - 1.1: order of operations, making 100/1000, the distributive law, numbers near 100, 1 + 2 + … + n, plus-minus pairs.
   - 1.2: adding/subtracting, multiplying and dividing fractions, a fraction of a number, decimals/fractions/percents, comparing fractions.
   - 4.1: divisibility by 3 and 9, by 4 and 8, by 6 and 12, spotting primes, prime factorization, remainders from digit sums.
   - 4.2: GCF, LCM, GCF × LCM = a × b, "together again" (LCM), "equal groups" (GCF), counting multiples.
   - 4.3: counting factors in pairs, the number-of-factors formula, perfect squares and cubes, making a perfect square, powers, square roots, odd number of factors.
   - With real AMC problems switched on, a round is one contest problem split into steps instead.
   - **Reading time:** 10 s for a new question and 3 s for each later step. The answers are blurred and the clock waits during it. "I'm ready" ends it early.
   - Right on the first try earns 100 credits, plus up to 50 for speed: the full bonus within 15 s of the answers appearing on step 1, or 10 s on later steps.
   - **No guessing.** A wrong answer locks the question: it shows why that choice is wrong and what the right answer is (no second pick by elimination).
   - **Practice after a wrong answer** (once per armory round): 10 of the easiest questions of that skill, one at a time, with the rule card still on screen. Only right answers count toward the 10, so guessing makes it longer. No clock and no credits. With real AMC problems on, the practice mixes easy questions from the chapter's skills.
   - Then a **new question like the one you missed** (same skill and level, 3 s of reading time), worth 20 credits. Missing that one too shows the answer and moves on with 0. A real AMC step can't be remade, so it moves on after the practice.
   - Each first-try step also pre-charges your finisher (+12%).
4. **Shop:** weapons stay yours for the match and go on your **hotbar** (switch with 1–9 or the mouse wheel).
   - Starter Staff (free), Fraction Blades 200, Ratio Bow 250 (hold to pull, 6–28 damage), Prime Spear 300, Pi Blaster 350, Dice Cannon 400 (roll × 3), Factor Shotgun 450, Square Hammer 450, Ratio Railgun 550.
   - Top tier: Golden Ratio Sword 700, Prime Minigun 750, Exponent Rocket Launcher 800 (38 blast damage).
   - Shield 80 (one round). **Golden Pie** 120 (max 3): press R to eat (1.1 s); heals 40 and adds 20 gold health.
5. **Fight (first person):** click the arena to capture the mouse. 200 health (10 hearts), 60 s, first to 3 round wins.
   - Controls: mouse look · WASD · Space jump · Shift or double-tap W sprint · Q dash (you can't be hit while dashing) · click attack · F or right-click finisher · ←/→ also turn · Esc pause.
   - **Critical hits:** a melee hit while you're falling from a jump does 1.5× damage. A fully pulled bow shot is also a crit.
   - **Sprint hits:** a melee hit while sprinting knocks the rival 2.2× further. Sprint then breaks, so tap again.
   - Every hit pops the target up a little. A combo counter shows 3+ hits in a row.
   - The HUD shows a crosshair (red when your hit would land), a minimap, an arrow pointing to an off-screen rival, and warnings when the Dude aims at you or a finisher is charging near you.
6. **Clash:** firing a finisher while the other side's is charged freezes the fight. Both get step 1 of the shortest unused question in the pool, with 10 s of reading time first. Then it's a race: the first right answer wins, and a wrong answer loses. The loser takes 45 damage.
7. **Summary:** math score (credits from steps + 100 per clash won), first-try accuracy, average time per step, the steps to review, and a leaderboard (with difficulty). Coins unlock skins.

**Rivals:** they don't really solve problems. Their credits and clash speed are rolled from their profile, scaled by difficulty. They shop from their own wish lists (one weapon per round, maybe a shield and pies). In a fight they switch to their best ranged weapon when far and their best melee weapon up close. They also jump in for crits, sprint to close the gap, and eat pies when low and safe.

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

## Files

- `index.html`: page, overlays and styles.
- `game.js`: game rules, rival AI and the HUD. The world is a flat arena map in (x, y).
- `view3d.js`: draws that map in 3D and projects points to the screen for the HUD. The look (2026-12): a stadium at golden hour inside a city skyline, with a low sun and soft shadows, sky reflections on metal, generated textures (court, concrete, stone tiles, windows), an animated crowd, light towers, ad boards and a score screen showing the round, time and wins. Fighters are people-shaped (faces, hair, clothes, shoes) with joints, a walk cycle, and arms that hold the weapon. Everything is made in code; there are no model files.
  - **Graphics: High / Low** (button in the bottom-right corner, saved; switching reloads the page from the lobby). Low turns off shadows, edge smoothing, the moving crowd and some city detail, for slow school laptops.
  - Speed: still scenery is merged into one mesh per material (about 70–110 draw calls). On High the screen sharpness drops by itself (to 1×) if frames keep taking longer than about 26 ms. On an Intel UHD laptop chip a frame takes about 4–5 ms of graphics time at the normal window size.
- `basics.js`: the basic-skill question makers (31 skills over 5 chapters, English + Chinese). Checked by generating 41,850 questions and re-solving each one independently: every marked answer is right, the three choices always differ, and fractions in questions are in lowest terms.
- `short-stems.js`: (real AMC problems only) short, plain-word versions (English + Chinese) of the 47 long questions. The game shows these, with the original AMC wording under "Original AMC wording". Lengths for the difficulty pools are measured on these.
- `questions.js`: generated from the site's Monster Challenge data (`amc8-web` `origin/main`, `src/data/monster-challenge-*.ts`), 64 problems. Don't edit it by hand.
- `img/`: three problem figures.
- **Testing:** `window.__arena` exposes `advance(seconds)`, `answer(key)`, `unlock()` (skips the reading time), `act(name)` (presses a feedback button: `practice`, `practice-next`, `after-practice`, `after-wrong`), `flush()` and the state `S`; `ArenaView.stats()` gives draw calls and resolution, because the hidden Browser pane throttles `requestAnimationFrame`.

## Not in the prototype yet

- Playing against real friends online (needs a game server). The leaderboard is only this device's `localStorage`.
- Touch controls for phones and tablets.
- Balance (scripted player that sidesteps when aimed at and dashes when a ball is close): it beats the Dude in 5 of 8 rounds on Normal and 2 of 4 on Hard. On Easy it wins most rounds. A minigun slows you while firing, so it is a bad pick against him.
