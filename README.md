# Tokies game template

A Vite + Three.js starting point for the browser games that launch on Tokies.
A game built on it runs in a sandboxed frame with no network, generates everything
it shows and plays in the browser, and works on keyboard and mouse, touch and controller.

One kit serves every kind of game. The brief of each job says which kind it is building
(an adventure, an arcade game, a joke game, a puzzle, a calm place, or whatever its
creator described) and with that how long a run is, how it ends and what it is scored on.

The sample game is Lamplight: a lamplighter crossing a fogbound ruin at night.

## Run it

```bash
npm install
```

```bash
npm run dev
```

```bash
npm run build
```

`npm run build` first reads `src/game` the way the publisher will (`scan/check.mjs`) and
stops, naming the file, the line and the reason, if the publisher would refuse the source.
`npm run check` runs that reading alone. It takes a few seconds and uses no network.

## How it is split

- `src/platform/kit` is the platform kit. It owns the renderer, the frame loop, all
  input, the title, pause, settings, controls and end screens, the audio output and
  saved settings. It is read-only.
- `src/game` is the game: the world, the play, the look and the sound, plus
  `items.json`, the list of its items (empty for a new game). It is the only folder
  a build may change.
- `src/platform/kit/types.ts` is the contract between the two.
- `scan` is the publisher's reading of the source, for the build to run first. It is
  read-only, and the publisher runs its own copy whatever is here.
- `examples/items/src/game` is not part of any build. It holds the three files of the
  sample game that differ once it has items (`index.ts`, `robot.ts`, `items.json`),
  with every place items touch marked `ITEMS`, for a later items job to read. To run
  it, copy the three over `src/game`.

## Rules for anyone building on this

Read [TEMPLATE_RULES.md](TEMPLATE_RULES.md) first. In short:

- Change only `src/game/**`. Everything else is replaced with the original before
  the game is built and published, so edits elsewhere are thrown away.
- No asset files. Geometry, textures and sound are generated in code.
- No wallet access, no network requests, no links out, no storage, no new
  dependencies, no engine plumbing of its own. Games that try are rejected.
- The job's brief sets the shape of a run: how long it lasts, how it ends, and what
  happens to a player who does nothing. Where a brief says nothing, the shape is the
  sample's: 3D, a goal that can be won and lost, 3 to 8 minutes, and a player who does
  nothing loses within two minutes.
- A new game has no items: `src/game/items.json` is an empty list and nothing in
  the game is sold, locked or held back. Items (skins, perks, one paid continue)
  come only from a later items job, which is given the list. The host page sells
  them; the game only asks `kit.owns(id)` and handles `resume()`. The game is always
  fully playable with no item owned, and items never pay anything back.
- The source is read by machine before a game is shown: no page globals, no member
  looked up by a computed name, no `any`, no shader uniform set through
  `pass.uniforms` or `material.uniforms`, plain ASCII outside comments.
  TEMPLATE_RULES.md has the list, and `npm run build` runs the same reading.
- The game is scored for quality on the lines its brief names (for an adventure:
  world, play, feel, sound, presentation, fit) and must reach the bar on every one.

## Capybara Springs (the game in `src/game`)

You look after a mountain hot spring for capybaras through one autumn day. The warmer, fruitier
and tidier the spring, the more capybaras wander in. Welcome twelve and the day hurries to dusk,
where the run ends on a picture of the spring.

**Actions** (each one is used):

- **Carry** (E, controller X, touch "Carry") picks yuzu from the four trees and takes stones
  from the hearth. At a pool it tips the basket in. At the hearth it also feeds your leaf sack
  to the fire. The basket holds four things.
- **Rake** (F or left mouse, right trigger, touch "Rake") sweeps up leaves on the ground and on
  the pools into a leaf sack (up to 24). It also shoos snow monkeys.
- **Hurry** (Shift, controller B) is a short burst of speed that recharges. Rushing into a
  monkey shoos it.

**How the mechanics fit together:**

1. **Warmth.** The pools cool all the time, and faster as the day goes on and more guests
   soak. A warm stone adds 0.4 warmth to a pool. A pool at 0.8 warmth or more loses only half
   to a cold wind.
2. **Fruit.** Floating yuzu make a pool comfier. Guests eat them, and monkeys steal them.
3. **Leaves into fire.** Raked leaves fill the sack. Feeding them to the hearth fire makes it
   burn higher: each leaf adds 0.045. The fire burns down through the day and is knocked back
   by cold winds. A higher fire reheats the stones faster (0.4x to 1.2x speed). At 60% or more
   it is *roaring*, and stones taken from it are *hot*: they add 1.5 times the warmth. Leaves
   left in a pool also make it less comfy.
4. **Snow monkeys** (opponent). From the third guest on, macaques come over the back fence.
   Each one heads for the pool with the most fruit, sits on the rim and takes a yuzu every few
   seconds, up to two, then leaves. Shoo one with the rake or Hurry and it runs off. Any fruit it
   was holding drops back into the pool (+15 score). The HUD tags every monkey and says
   "Monkey stealing yuzu" while one is stealing.
5. **Cold winds** (hazard). From the fifth guest on, a wind off the peak is announced with a
   countdown (counter "Cold wind: in N s", frost at the screen edges, the wind sound rising).
   When it hits, every pool loses warmth (half for very warm pools) and the fire is knocked
   back. Snow blows across the valley and more leaves come down.
6. **Leaf gusts** (hazard). Every 30 to 50 s, more maple leaves come down.

**Shape of a run:**

- **Opening (taught by play).** The objective line names the next job, and a column of light
  stands over where to do it. The jobs are: pick a yuzu, tip it into a pool, take a warm stone,
  set it on a rim, rake leaves, feed the fire. Each step plays a chime and names the next.
- **Rising pressure.** Monkeys come from guest 3. From guest 6 two can be in at once. Cold winds
  come from guest 5, and leaves fall faster as the day goes on.
- **Peak.** The ninth guest brings the *evening chill*: the strongest wind of the day
  (1.25 times as strong, with a longer warning) and an extra monkey at once.
- **End.** With twelve guests the day rushes to dusk and the picture is taken (won). If dusk
  comes first, it also ends on the picture (not won). If every pool goes cold, the guests go
  home (lost).

**Options on the title screen:**

| Difficulty | Day length | Cooling | Monkey steals every | Monkeys at once | Wind chill | Wind every | Warning |
| --- | --- | --- | --- | --- | --- | --- | --- |
| Steady (default) | 380 s | x1.0 | 3.8 s | up to 2 | 0.16 | ~70 s | 11 s |
| Gentle | 420 s | x0.88 | 5.5 s | up to 2 | 0.10 | ~85 s | 14 s |
| Brisk | 340 s | x1.18 | 2.7 s | up to 3 | 0.22 | ~58 s | 8 s |

The Season option is separate. First snow cools the pools 1.3 times as fast and brings more
leaves.

**HUD:**
- Objective: the goal and the guest count, plus the next lesson during the opening.
- Meters: Spring warmth (this is `health`), Hearth fire, Coziness, Daylight.
- Counters: Guests, Basket, Leaf sack, and Cold wind while one is coming.
- Overlay (`overlay.ts`): a tag over each pool, monkey tags, the frost edge and the photo frame.

Every action answers right away in motion and light:
- Picking, taking a stone, tipping, raking, stoking the fire, shooing and a guest arriving each
  give a short burst of coloured point light (`fx.flash`) and particles. The keeper also
  squashes and stretches.
- Feeding the fire makes the flames and the hearth light flare.
- A cold wind flashes blue light over each pool, and snow blows across the valley.

Files: `index.ts` (rules and pacing), `world.ts`, `spring.ts` (pools, hearth stones, trees),
`fire.ts` (hearth fire), `macaques.ts` (snow monkeys), `capybaras.ts`, `leaves.ts`, `keeper.ts`,
`fx.ts` (particles, light flashes, beacon, snow), `audio.ts`, `overlay.ts`, `textures.ts`.
Design notes: [DESIGN.md](DESIGN.md).

### Install, preview, rebuild

```bash
npm ci                 # install the locked dependencies
npm run dev            # play it with hot reload
npm run build          # publisher source check, then the production build into dist/
npx vite preview       # serve the built dist/ locally (default http://localhost:4173)
```

`dist/` is committed (`index.html` plus `assets/`). It uses relative URLs (`base: './'`), so it
works from any static host or subpath. `dist/` is in `.gitignore`, so add it with
`git add -f dist` after `npm run build`.

### Validation (stage 2, what was actually run)

| Check | Command | Result |
| --- | --- | --- |
| Publisher source check | `npm run check` / first step of `npm run build` | `src/game is clean (13 files)` |
| Typecheck | `npx tsc --noEmit -p .` | passed, no errors |
| Production build | `npm run build` | passed. Wrote `dist/index.html`, one CSS file (10.6 kB) and one JS file (770 kB, 213 kB gzip) |
| Non-ASCII outside comments | `LC_ALL=C grep -nP '[^\x00-\x7F]' src/game/*.ts` | none |
| Rules simulation | esbuild bundle of `src/game/index.ts` run in Node against a mock kit, with a scripted keeper (scratch harness, not committed) | see below |

The harness ran `update(dt, input)` at 30 steps a second with a real `InputState` (move,
use, primary, dash). It checked `snapshot()` every step and failed the run if `progress` ever
went down. None did. The scripted keeper is crude: no camera, straight-line walking, and fixed
priorities (shoo nearby monkeys, carry up to four stones to the coldest pool, keep fruit up, rake
leafy pools, feed the fire).

Final source:

| Run | Result |
| --- | --- |
| Idle keeper, Gentle / Steady / Brisk (Autumn) | cold loss at 99 s / 82 s / 65 s |
| Idle keeper, Steady, First snow | cold loss at 68 s |
| Gentle, Autumn | won at 3:02; one run reached dusk (7:02) one guest short |
| Steady, Autumn | won at 3:36. Three runs reached dusk (6:22) with 11 or fewer guests. An earlier batch on the same tuning won 2 of 4 (3:02, 3:18) |
| Brisk, Autumn | cold loss at 4:32 with 10 of 12 (the bot has not won Brisk) |
| Steady, First snow | cold loss at 6:04 |

- The opening lessons all completed in about 75 s.
- Monkeys began at guest 3, cold winds at guest 5, and the evening chill at guest 9 in every run.
- The bot's losses come from slow trips. It carries one load at a time and walks into rocks.
  A player who fills the basket and feeds the fire before each wind should win Steady. Brisk is
  meant as a challenge.

Tuning changed during these runs:
- cold-wind strength lowered (0.27 to 0.16 on Steady);
- the peak brings one extra monkey, not two;
- each guest asks for a little less coziness;
- a stone adds 0.4 warmth (0.6 when hot);
- the day is longer (380 s on Steady).

**Not performed:** every check that needs a browser.
- Playwright cannot load here. The design probe
  `node .imd/reads/skills/design-critic/scripts/taste.mjs --out test/scratch/taste` stopped at
  its `render` check ("Playwright is not installed where this script can find it"). The home
  directory is outside this sandbox, and the stage 1 run found that Chromium cannot start on
  this machine (missing `libglib-2.0`).
- So there are no screenshots at 320, 390 or 1440 wide, and no frame-rate or console check.
- The new lights, flames, snow, beacon and overlay tags were checked from source only.

### Better Interface review (game-owned surfaces, stage 2)

Scope: what `src/game` controls. That is the theme, all text handed to the kit, the HUD canvas
overlay, prompts, reduced motion and the end text. The kit's screens, CSS and root
`index.html` are protected.

| Domain | Coverage | Notes |
| --- | --- | --- |
| Accessibility | Checked (source) | Monkey tags say "Monkey" / "Monkey stealing yuzu", so colour is not the only cue (`src/game/overlay.ts:105`). The cold wind has text, a counter and sound as well as frost. With reduced motion, light flashes drop to 40% (`src/game/fx.ts`) and the photo flash is skipped. There is no camera shake. |
| Layout | Checked (source) | Monkey tags and frost are clamped and clipped to `layout().free` like the pool tags. A tag for a monkey behind the camera is pinned to the bottom edge of the free box. |
| Writing | Checked | One verb per action, used the same way in prompts and lessons. Lessons say what to do next ("Next: tip the yuzu into a pool"). The cold wind gives a time and a remedy. |
| Typography | Checked (source) | The overlay still has one style (12 px, 600). Kit text sizes are the kit's. |
| Colors | Checked (source), no measured contrast | A stealing monkey is a deep red plate with cream text. Others use the slate plate. Contrast was not measured. |
| UI | Checked (source) | Beacon states: shown for the current lesson, hidden once the lessons are done. The Cold wind counter appears only while a wind is coming. |

Findings fixed in this stage:
1. MEDIUM. The difficulty option was labelled "Pace", which hid what it was. It is now
   "Difficulty" (`src/game/index.ts`, `options`).
2. MEDIUM. The light bursts on every action ignored reduced motion. They are now dimmed to 40%
   (`src/game/fx.ts`, `flash`).
3. LOW. The Score counter competed with four counters on a phone. It was removed: the score
   still shows on the end screen through `snapshot().score`.

Remaining limitations:
- On a small upright phone, monkey tags can overlap pool tags.
- Root `index.html` is protected platform code, so its title, favicon, description and og tags
  are the template's. The kit sets the document title at run time.
- The kit's own uppercase, tracked styles in `shell.css` cannot be changed by the game.
- Status: **incomplete for browser verification**. Build, typecheck, source check and rules
  simulation are complete.
