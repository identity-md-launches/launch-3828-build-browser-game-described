# Capybara Springs: design notes

This file describes what the game in `src/game` actually draws and how it uses the platform
kit's screens. The kit (`src/platform`, protected) owns the title, pause, settings, controls and
end screens, the HUD read-outs and the touch controls. Its CSS lives in
`src/platform/shell.css` and is not changed by this game. The game styles those screens only
through `gameDefinition.theme`.

## Overview

The game is a cosy third-person 3D game for players of any age. You look after a three-pool hot
spring in an autumn mountain valley from late morning to dusk. The look is soft and handmade:
flat-shaded maples, rounded capybaras built from primitives, steam and warm light. The HUD stays
small. The kit's objective, meters and counters carry the numbers. The game itself draws a
small tag above each pool, a tag over each snow monkey after the fruit, a frost edge while a
cold wind blows, and at the end the frame, flash and caption of the dusk photo. In the world, a
soft column of light marks the next job during the opening, and while that place is out of
sight an arrow chip at the edge of the free area names it with the action for the device
("Yuzu tree: press E", "Hearth: tap Carry"). Every run ends with that picture: at dusk, early
once twelve guests are in, or early and lost when every pool has gone cold.

The page shell (`index.html`) sets the title "Capybara Springs", a description, `theme-color`
`#1f2a2e`, `og:title`, `og:description`, `og:image` and a favicon. The favicon and og image are
inline SVG data URIs drawn in the theme colours, so the export has no image files.

## Colors

The kit screens use these theme tokens, from `src/game/index.ts`, `gameDefinition.theme`. The kit
maps them to `--accent`, `--ink` and `--surface`.

| Token | Value | Job |
| --- | --- | --- |
| accent | `#f29a4a` | Primary button fill, meter fills, tagline, focus outline (persimmon orange) |
| ink | `#fbf3e4` | Text on kit screens and the HUD (warm cream) |
| surface | `#1f2a2e` | Screen and panel backdrop (mountain slate) |

Overlay colours (`src/game/overlay.ts`), drawn on `kit.hud.canvas`:

| Use | Value |
| --- | --- |
| Pool tag background | `rgba(30,36,44,0.72)` |
| Warmth bar track | `rgba(255,255,255,0.18)` |
| Warmth bar, warm | `#ffab5c` |
| Warmth bar, cold (below 0.3), with the word "Cold" | `#8cc4ff`, label `#d8ecff` |
| Floating yuzu dot, filled / empty | `#ffd23f` / `rgba(255,255,255,0.2)` |
| Leaf count text ("3 leaves"; on an upright phone a leaf shape and the number) | `#ffb08f` |
| Photo frame | `rgba(250,244,228,a)` |
| Photo caption plate / text | `rgba(250,244,228,0.94)` / `#2a2622` |
| Monkey tag, approaching | plate `rgba(30,36,44,0.8)`, outline `#ff9a8a`, text `#fff4ec` |
| Monkey tag, stealing | plate `rgba(150,40,36,0.9)`, outline `#ff9a8a`, text `#fff4ec` |
| Frost edge (cold wind) | radial `rgba(200,230,255,0)` to `rgba(200,230,255,0.4*frost)` |

World effect colours (`fx.ts`, `fire.ts`, `index.ts`):

| Use | Value |
| --- | --- |
| Lesson beacon (additive) | `#ffe9a8`, opacity 0.09 to 0.23, pulsing |
| Flash: yuzu picked / floated | `#ffd870` / `#ffe08a` |
| Flash: stone, stoke, rake | `#ff7a2a`, `#ff9a3a`, `#ffb060` |
| Flash: cold wind / shoo / arrival | `#9cd0ff` / `#fff0d0` / `#ffe0a0` |
| Hearth flames (additive cones) | `#ff5a1a`, `#ff8a2a`, `#ffc04a`, `#ff6a2a`, `#ffd870` |
| Snow on the wind | `#eef6ff` |
| Fireflies at dusk (additive points) | `#ffe98a` |
| Distant peaks (vertex colours, Lambert, flat) | rock `#5d6676` to `#7b7468`, snow `#f4f7fb` |
| Clouds (Lambert, emissive tinted by fog and sun) | `#ffffff` towards the sun colour at dusk |
| Snow monkey | coat `#9a8a7a`, face `#e0707a` |

World palette (`src/game/world.ts`, `DAY` keyframes): the sky runs from `#4f8fd8` and `#cfe5f2`
in late morning to `#34417e` and `#ff9c7c` at dusk. The maples are `#d9502e`, `#e8782f`,
`#c23a2a` and `#f0a03a`. Pool water moves from `#6f9fb2` when cold to `#8fe0cf` when warm
(`src/game/spring.ts`). No contrast ratio was measured (see Validation in README.md).

## Typography

- The kit screens use the kit's own type, from `shell.css`. The game sets no font.
- Overlay text has two styles, both `system-ui, -apple-system, Segoe UI, sans-serif` at weight
  600: 12 px (`FONT` in `overlay.ts`) for the "Cold" label, the leaf count and the monkey tags,
  and 16 px (`CAPTION`) for the one caption under the dusk photo.
- The game's words appear through the kit: the title "Capybara Springs", the tagline "Warm
  pools, floating yuzu and sleepy capybaras.", a two-sentence briefing (35 words of prose on the
  first screen), the objective ("Next: pick a yuzu from a tree" during the opening, then "Fill
  the spring before dusk: n of 12 guests"),
  meter labels (Spring warmth, Hearth fire, Coziness, Daylight), counter labels (Guests,
  Basket, Leaf sack, and Cold wind while one is coming), and short `hud.say` lines.

## Layout

- The pool tags are projected from 3D into screen space. Each is clamped inside
  `kit.hud.layout().free`, minus a margin of 8 px on an upright phone and 12 px elsewhere,
  which is read every frame. They are clipped to that box, so they never cover the kit's
  objective, meters, counters, notice line, pause button or action buttons in the wide,
  upright or short layouts.
- If the free box is smaller than 60 by 40 px, the overlay draws nothing.
- Pool tags keep 16 px below the top of the free box, so their "Cold" label always fits above.
- Tags never cover one another: each pool and monkey tag is nudged up or down (in steps of its
  height plus 6 px, up to eight tries) until it clears the tags already drawn that frame
  (`settle` in `overlay.ts`).
- Monkey tags (24 px tall, radius 12, as wide as the text plus 20 px) are clamped and
  clipped to the same box. A monkey behind the camera is pinned to the bottom edge.
- The frost edge fills the free box only.
- The photo frame and flash fill the same free box.
- Tag size: 120 by 30 px (96 by 30 on an upright phone), radius 8.
- The photo caption sits centred on the frame's lower edge in a 32 px tall plate. If
  "Capybara Springs at dusk: n guests" is wider than the free box, it drops to "n guests". The warmth bar is 5 px tall. The six fruit dots have
  radius 3 and are spaced 9 px apart.

## Elevation & Depth

On screen the design is flat: there are no shadows on overlay pieces, only a translucent dark
plate behind each tag. The depth lives in the 3D scene:
- the sun casts shadows, with a map of 1024 to 2048 px depending on `kit.quality`;
- distance fog follows the time of day;
- steam drifts over each pool, thicker when the pool is warm;
- the hearth light and flames grow with the fire level and flare when it is fed;
- three pooled point lights give brief coloured flashes for actions and hits;
- snow blows across the valley during a cold wind;
- the stone lanterns light up from about 70% of the day;
- fireflies drift and blink over the valley from about 62% of the day (they glow without
  blinking and drift at 30% speed with reduced motion);
- eleven craggy, snow-capped peaks ring the valley, lit by the same sun and hazed by the fog;
- ten cloud banks (six on low quality) drift round the sky and turn peach and rose at dusk;
- every tree crown sways a little in the breeze (a third as much with reduced motion).

## Shapes

- Overlay: rounded rectangles (radius 8) and round dots.
- World: icosahedron crowns and dodecahedron rocks (flat-shaded), capsule-like bodies, round
  pools ringed with stones, and a red gate made of cylinders and beams.

## Components

- **Pool tag** (`drawOverlay`, `overlay.ts`): a warmth bar, up to six fruit dots, a leaf count
  and a "Cold" label. It is fully opaque when the keeper is close enough to tip the basket in,
  and 82% opaque otherwise. State is never shown by colour alone: cold also shows the word, and
  leaves show a number with a noun.
- **Photo frame** (`drawOverlay` with `photo`, `flash`, `showCaption`): the kit's read-outs and
  notices are put away, the camera settles for 1.6 s on a view fitted to the three pool rims
  inside the frame's window for the current layout (from the south-east when wide, from the
  east and higher with a 66 degree lens when upright), then the shutter fires: a white flash
  fades over about 0.4 s (none with `kit.reducedMotion`), the scene stops moving, and the
  caption "Capybara Springs at dusk: n soaking" (or "...: the pools went cold") is held for
  4.6 s. The same still scene stays behind the kit's result screen; no game overlay is drawn
  once the run is over.
- **Pool tag**: a cold pool's tag is 44 px tall instead of 30, with "Cold" as its first row
  inside the plate. Every tag, monkey tag and guide chip reserves its whole box; a tag with no
  clear place in the free area is left out for that frame instead of being drawn over another.
- **Guide chip**: 30 px tall, dark plate with a pale gold outline, an arrow turned toward the
  place and its name with the action. Placed first, so other tags keep clear of it.
- **Monkey tag** (`drawOverlay`, `monkeys`): on the slate plate "Monkey coming", "Monkey at the
  pool" (fruit to take) or "Monkey looking for yuzu" (nothing to take); on a red plate "Monkey
  stealing yuzu" only for 2.5 s after it really takes one.
- **Frost edge** (`drawOverlay`, `frost`): a quarter strength during a wind warning, full
  strength when the wind hits, then fading over about 4 s. It is not a flash.
- **Lesson beacon** (`fx.beacon`): an open cylinder of additive light and a widening ring at
  the next lesson's tree, pool, rim or hearth. Hidden once the lessons are done.
- **Kit read-outs** (`index.ts`): objective; meters Spring warmth (also `snapshot().health`),
  Hearth fire, Coziness and Daylight; counters Guests, Basket, Leaf sack and Cold wind.
- **Title options**: Pace (Slow, Usual, Fast; ids `gentle`, `steady`, `brisk`, easiest
  first and Slow the default) and Season
  (Autumn, First snow). The short labels keep the segmented control inside a 320 px screen.
- **End screen** (`kit.end`): "A full spring at dusk" (twelve guests, `won: true`), "A lively
  spring at dusk" (9 to 11) or "A cozy spring at dusk" (6 to 8), both `won: true`; "A quiet
  spring at dusk" (under 6, `won: false`); "The spring went cold" (every pool cold for 15 s,
  `won: false`). The reason counts guests welcomed and, separately, how many are soaking in
  the picture. Seven result lines, including "Soaking in the picture".
- **Prompts**: `hud.say` names the key for the device in use (E, controller X, or "Carry" on
  touch) and the action, for example "E: take a warm stone".
- **Actions** (`gameDefinition.actions`): use is Carry, primary is Rake and dash is Hurry.
  The kit shows these on the controls screen and the touch buttons.

## Responsive behavior

- All placement comes from `kit.hud.layout()` and its `shape` (wide, upright, short) and
  `free` values. The game copies no sizes from `shell.css`.
- Render targets: the game has no post-processing pipeline. It uses the kit's default render,
  so it never sizes a target or sets the pixel ratio.
- Quality scaling, applied at start and again whenever `kit.quality` changes (checked every
  frame, on the title and in play, without touching the run): low quality cuts the fireflies
  from 90 to 36, the snow from 700 flakes to 300, terrain segments (150 instead of 220), pines
  (140, 240 or 340), grass tufts (300, 700 or 1200), steam per pool (24 instead of 48),
  sparkles (50 instead of 90) and lantern lights (2 instead of 4); the sun's shadow map is
  1024, 1536 or 2048 px. The leaf simulation (260) and the cloud banks (10) are the same on
  every tier.
- Upright phone: smaller pool tags (96 px), and a leaf shape with the number instead of the word.
- Seen in headless Chromium at 1280 by 720, 390 by 844 (touch) and 844 by 390 (touch) during
  play, and on the title screen at 320, 390 and 1440 wide (see README.md, Validation). Nothing the
  game draws overlapped the kit's pieces or left the screen.
