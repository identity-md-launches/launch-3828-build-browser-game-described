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

Look after a mountain hot spring for capybaras through one autumn day. Pick yuzu from the
four trees and tip them into the pools (Carry: E, controller X, touch "Carry"). Carry warm
stones from the hearth to the pool rims to keep the water warm. Rake the maple leaves that
blow in (Rake: F or left mouse, right trigger, touch "Rake"). Hurry (Shift, B) gives a short
burst of speed. The warmer, fruitier and tidier the spring, the more capybaras wander in.

- **Win:** welcome 12 guests. The day then rushes to dusk and ends with a picture of the
  spring.
- **Lose:** every pool goes cold (a keeper who does nothing loses in about 65 to 85 s), or dusk
  comes first (about 5.5 minutes), which also ends on the picture.
- **Season:** chosen on the title screen. First snow cools the pools faster and brings more
  leaves.

Files: `index.ts` (rules), `world.ts` (valley, sky, day light), `spring.ts` (pools, hearth,
trees), `capybaras.ts`, `leaves.ts`, `keeper.ts`, `fx.ts`, `audio.ts`, `overlay.ts` and
`textures.ts`. The design notes are in [DESIGN.md](DESIGN.md).

### Install, preview, rebuild

```bash
npm ci                 # install the locked dependencies
npm run dev            # play it with hot reload
npm run build          # publisher source check, then the production build into dist/
npx vite preview       # serve the built dist/ locally (default http://localhost:4173)
```

`dist/` is committed: `index.html` plus `assets/`, with relative URLs (`base: './'`), so
it works from any static host or subpath. Rebuild it with `npm run build` after any change in
`src/game`.

### Validation (what was actually run)

| Check | Command | Result |
| --- | --- | --- |
| Publisher source check | `npm run build` (runs `node scan/check.mjs`) | `src/game is clean (11 files)` |
| Typecheck | `npx tsc --noEmit -p .` | passed, no errors |
| Production build | `npm run build` | passed; `dist/index.html`, one CSS file (10.6 kB), one JS file (755 kB, 208 kB gzip) |
| Non-ASCII in source | `LC_ALL=C grep -nP '[^\x00-\x7F]' src/game/*.ts` | none |
| Rules simulation | esbuild bundle of `src/game/index.ts` run in Node against a mock kit (scratch harness, not committed) | see below |

The simulation drove `update(dt, input)` at 30 steps a second with a real `InputState`
(move, use, primary, dash) and read `snapshot()` and the HUD calls:

- **Idle keeper:** `kit.end({ won: false, title: 'The pools went cold' })` at 81 s in
  Autumn and at 64 s in First snow, inside the 120 s limit.
- **Scripted keeper** (walks hearth, tree, pool, rim, rakes on the way): won in 5 of 5 Autumn
  runs, at 2:58 to 3:12 of play plus about 4 s of dusk and photo. In First snow it reached 10
  of 12 by dusk and lost with "Dusk on the spring".
- `progress` never went down in any run. `health` stayed between 0 and 1. `stats` held only
  numbers.
- Tuning changes made from these runs:
  - floating leaves drift out to the rim, where the rake can reach them (`src/game/leaves.ts:159`);
  - leaves on the moss blow away after 45 to 75 s;
  - guests eat less often;
  - arrivals are spaced at 10 s plus 1 s per guest, so a good run lasts more than 3 minutes.

**Not performed:** every check that needs a browser. Playwright is installed, but Chromium
cannot start on this machine (`libglib-2.0.so.0: cannot open shared object file`), and
there is no root access to install it. That means:
- no rendered screenshots at 320, 390 or 1440 wide;
- no frame-rate measurement and no console check in a browser;
- the design probe `node .imd/reads/skills/design-critic/scripts/taste.mjs --out test/scratch/taste`
  ended at its `render` check with the same launch error.

The game's visual quality, the HUD overlay's placement in the three kit layouts, and the
30 fps target are therefore verified from source only.

### Better Interface review (game-owned surfaces)

Scope: what `src/game` controls. That is the theme colours, all text handed to the kit, the
HUD canvas overlay, prompts, reduced motion, and the end-of-run text. The kit's screens and CSS
are protected and outside this change.

| Domain | Coverage | Notes |
| --- | --- | --- |
| Accessibility | Checked (source) | `kit.reducedMotion` skips the photo flash (`src/game/overlay.ts:103`); there is no camera shake; cold state is text plus colour; all input goes through the kit's keyboard, touch and controller paths. Focus and keyboard on the menus belong to the kit and were not reviewed. |
| Layout | Checked (source) | The overlay is clamped and clipped to `kit.hud.layout().free` every frame. It was not rendered. |
| Writing | Checked | One verb per action (Carry, Rake, Hurry) used the same way in prompts and on the controls screen; hints say what to do next (`src/game/index.ts:141`); end reasons are one sentence. |
| Typography | Checked (source) | The overlay has one size and weight (12 px, 600). |
| Colors | Checked (source), no measured contrast | Cream ink on a slate surface, a persimmon accent. Contrast was not measured: no browser. |
| UI | Checked (source) | Pool tag states: near (opaque) and far (82%), warm and cold. |

Findings fixed:
1. MEDIUM. The leaf count was a bare orange number, so its meaning rested on colour. It now
   reads "3 leaves" (`src/game/overlay.ts:86`).
2. LOW. The "Cold" label could be clipped when a tag was clamped to the top of the free area.
   It now moves below the tag (`src/game/overlay.ts:92`).
3. MEDIUM. The player had no warning before losing to cold. A spoken warning now plays when
   average warmth falls below 0.3 (`src/game/index.ts:407`), and a hint names the weakest
   pool when guests stop arriving.

Remaining limitations:
- Root `index.html` is protected platform code, so the meta tags, favicon and og:image are
  unchanged. The kit sets `document.title` to "Capybara Springs" at run time.
- The kit's own uppercase, tracked styles in `shell.css` would be flagged by the house checks
  (casing, tracking), but the game cannot change them.
- Status: **Incomplete for browser verification**, complete for build, typecheck, source check
  and rules simulation.
