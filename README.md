# Tokies game template

A Vite + Three.js starting point for the browser games that launch on Tokies.
A game built on it runs in a sandboxed frame with no network, generates everything
it shows and plays in the browser, and works on keyboard and mouse, touch and controller.

One kit serves every kind of game. The brief of each job says which kind it is building
(an adventure, an arcade game, a joke game, a puzzle, a calm place, or whatever its
creator described) and with that how long a run is, how it ends and what it is scored on.

The game in this repository is Capybara Springs (described below).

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
and tidier the spring, the more capybaras wander in. Nothing can go wrong: there is no way to
lose. The day always ends at dusk with a picture of the spring. Welcome twelve and the day
hurries on to that picture early.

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
- **End.** With twelve guests the day rushes to dusk and the picture is taken. If dusk comes
  first, it also ends on the picture. Either way the end screen counts it as finished
  (`won: true`) and is titled by how full the spring was: full (12), lively (8+), cozy (3+) or
  quiet. Cold pools only make guests wait. They never end the run.

**Options on the title screen:**

| Pace | Day length | Cooling | Monkey steals every | Monkeys at once | Wind chill | Wind every | Warning |
| --- | --- | --- | --- | --- | --- | --- | --- |
| Calm (default, id `steady`) | 380 s | x1.0 | 3.8 s | up to 2 | 0.16 | ~70 s | 11 s |
| Slow (id `gentle`) | 420 s | x0.88 | 5.5 s | up to 2 | 0.10 | ~85 s | 14 s |
| Quick (id `brisk`) | 340 s | x1.18 | 2.7 s | up to 3 | 0.22 | ~58 s | 8 s |

The Season option is separate. First snow cools the pools 1.3 times as fast and brings more
leaves.

**HUD:**
- Objective: the next lesson during the opening ("Next: pick a yuzu from a tree"), then
  "Fill the spring before dusk: n of 12 guests".
- Meters: Spring warmth (this is `health`), Hearth fire, Coziness, Daylight.
- Counters: Guests, Basket, Leaf sack, and Cold wind while one is coming.
- Overlay (`overlay.ts`): a tag over each pool, monkey tags, the frost edge, and the photo frame
  with its caption.

**Sound** (`audio.ts`, all generated, all into `kit.audio.out`):
- The bed never stops. A soft pad on D and A breathes, opens up as the spring fills and drops
  a tone at dusk. Under it run the stream, the wind, birdsong, a plucked pentatonic melody that
  grows fuller with more guests, and crickets at dusk.
- The hearth crackles when the keeper is near it, louder when the fire burns high.
- Every event has its own sound: pick, stone, plop, hiss, rake, guest squeak, arrival chord,
  shoo, monkey chatter, stoke, wind warning, chill, lesson chime, camera shutter and the closing
  phrase.

**Look** (stage 3): a shadowing sun that moves from late morning to dusk, sky and fog that
follow it, snow-capped peaks, drifting clouds that colour at sunset, steam, flames, falling
maple leaves, snow on cold winds, swaying tree crowns, lanterns and fireflies at dusk.
`kit.quality` scales shadow maps, terrain, trees, grass, particles, clouds and lantern lights.
`kit.reducedMotion` dims the light bursts, skips the photo flash, slows the fireflies and stops
them blinking, and calms the tree sway. The scene has about 169,000 triangles on high quality.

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

### Validation (stage 3, what was actually run)

| Check | Command | Result |
| --- | --- | --- |
| Publisher source check | `npm run check` (also the first step of `npm run build`) | `src/game is clean (13 files)` |
| Typecheck | `npx tsc --noEmit -p .` | passed, no errors |
| Production build | `npm run build` | passed: `dist/index.html`, one CSS file (10.6 kB) and one JS file (781 kB, 216 kB gzip), all with relative `./assets/` URLs |
| Rules simulation | `src/game` bundled with esbuild and run in Node against a mock kit, 30 steps a second (scratch harness, not committed) | see below |
| Design probe | `node .imd/reads/skills/design-critic/scripts/taste.mjs --out test/scratch/taste`, with Playwright 1.x and headless Chromium installed under `$TMPDIR` | 14 of 16 checks pass (see below) |
| Browser playtest | Playwright script against `npx vite preview`: click or tap Play, then walk, Carry and Rake by keyboard on wide, and tap Carry on the phone sizes | see below |

Rules simulation (final source):

| Run | Result |
| --- | --- |
| Idle keeper, Calm | ended at dusk (6:22): "A cozy spring at dusk", 5 guests, `won: true` |
| Scripted keeper, Calm | full spring at 3:02 and 3:16 in two runs, and 11 guests at dusk ("A lively spring at dusk") in a third |
| Scripted keeper, Slow | full spring at 3:02 and 3:36 |
| Scripted keeper, Quick, First snow | full spring at 3:12 to 4:06 in some runs, and 11 guests at dusk in others |

- In every run, `progress` never went down, and every run ended at dusk or with a full spring.
  There is no loss.
- Every frame, the harness recorded each text, rounded-rect and dot position the overlay drew
  while it cycled the wide (1280 by 720), upright (390 by 844) and short (844 by 390) layouts.
  None fell outside `layout().free`. (Right-aligned text is anchored at its right edge. The
  first run counted these as outside until the check was corrected.)
- Triangle count of the visible scene: 168,892 on high quality.

Browser playtest (headless Chromium, SwiftShader software WebGL, no GPU):

| View | Result |
| --- | --- |
| 1280 by 720, keyboard | Played. HUD, pool tags and notice line are all clear of each other. No page scroll. |
| 390 by 844, touch | Played. Pool tags sit between the objective and the notice line. The touch buttons, meters and counters are clear. |
| 844 by 390, touch | Played. Counters are in the top row, buttons bottom right, pool tags in the middle band. |

- Console: only the browser's warning that audio waits for a user gesture (the kit resumes it
  on Play). No script errors, no failed local files, and no request to any other origin.
- Frame rate: 10 to 16 fps under CPU software rendering. This says nothing about a GPU laptop.
  **30 fps at 1280 by 720 on a mid-range laptop was not measured.** The kit caps the pixel
  budget by quality, and the scene keeps to one shadowing light, instanced trees, grass, rocks
  and leaves, and a fixed pool of three flash lights.
- One observed defect was fixed: on the upright phone the objective ran to four lines. It is now
  "Next: ..." during the opening and one short line afterwards.

Design probe results (after fixes):
- Pass: render, layout (no horizontal scroll at 320, 390 or 1440, no overlap, nothing cut off),
  targets, contrast (measured text), eyebrows, type-sizes, type-faces, glyphs, slogans,
  repetition, copy-budget (35 words of prose on the first screen), chrome, motion, share
  (title, favicon, og:title, og:image, description).
- Fail, not fixable from the game: **casing** and **tracking**. The kit's `shell.css`
  (protected platform code) sets uppercase and wide letter-spacing on the title, tagline,
  option labels and buttons.
- The 390 screenshot shows the title, tagline, briefing, both options and Play on the first
  screen over the live 3D spring.

### Better Interface review (stage 3)

Scope: what `src/game` and the page shell control. That covers the theme, all text handed to the
kit, the HUD canvas overlay, prompts, reduced motion, the end text and `index.html` metadata.
The kit's screens and CSS are protected.

| Domain | Coverage | Notes |
| --- | --- | --- |
| Accessibility | Source and browser | State is never shown by colour alone: "Cold", the leaf counts and "Monkey stealing yuzu" are words or numbers. Reduced motion dims the light bursts, skips the photo flash, slows the fireflies and stops them blinking, and calms the tree sway (`src/game/fx.ts`, `src/game/world.ts`). There is no camera shake. The probe measured contrast on kit text: passed. Text over the 3D scene was not measured. |
| Layout | Source, harness and browser | Every overlay piece stays inside `layout().free` (harness, three shapes), and tags no longer overlap one another (`src/game/overlay.ts`, `settle`). Screenshots at three sizes show no overlap with kit pieces. |
| Writing | Checked | The objective now names the next action. The briefing states the theme and how the day ends, in 28 words. Pace labels are plain words. No abbreviations: the upright leaf count uses an icon, not "lf". |
| Typography | Source and probe | Overlay: 12 px and 16 px, weight 600, one family. The probe counts 2 recurring sizes. |
| Colors | Source and probe | Caption: dark `#2a2622` on cream. Leaf count lightened to `#ffb08f` on the slate plate. |
| UI | Browser | The first screen at 390 shows the product and Play. Share metadata is complete. |

Findings fixed in this stage (`file:line` at the time of the fix):
1. HIGH, fit with the brief. The creator says "Nothing can go wrong", but the run could be lost
   when every pool went cold (`src/game/index.ts`, the `warmth() <= 0.001` branch). It was
   removed. Dusk now always ends on the picture, with `won: true`.
2. HIGH, layout. At 320 wide the third Difficulty segment ("Brisk") was cut off by 59 px
   (probe). The option is now Pace (Calm, Slow, Quick) (`src/game/index.ts`, `options`).
3. MEDIUM, writing. There were 72 words of prose on the first screen (bar 60). The tagline and
   briefing are rewritten: 35 words.
4. MEDIUM, layout. Pool tags and monkey tags could overlap on a small screen. They are now
   nudged clear (`src/game/overlay.ts`, `settle`).
5. MEDIUM, layout. The objective wrapped to four lines on an upright phone (playtest
   screenshot). It was shortened.
6. MEDIUM, share. `index.html` had the default title "Game" and no description, favicon,
   og:title or og:image. All were added.
7. LOW, atmosphere. The distant peaks were flat, single-colour cut-outs. They are now lit, craggy
   and snow-capped (`src/game/world.ts`).

Remaining limitations:
- Casing and tracking come from the kit's protected CSS.
- The og:image is an inline SVG data URI. Some link unfurlers fetch only absolute http(s) image
  URLs, which a static export pinned to an unknown address cannot provide.
- The frame rate on real GPU hardware and audio by ear were not checked. The sound was checked
  from source and by running it against the mock and real (headless) AudioContext without
  errors.
- Controller input was not driven in the browser. It reaches the game through the same
  `InputState` as keyboard and touch.
- The publisher rebuilds from `src/game` with its own platform files, so its build of the game
  uses its own `index.html`.
