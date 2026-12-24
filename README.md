# Rustline

A 3D desert racing game for the browser, built with Three.js, Vite and TypeScript. Three laps of a closed red rock canyon in a rusty teal buggy, against five other machines, starting from sixth place. Every model, texture and sound is generated in code; there are no asset files.

![The start straight, all effects on](docs/race.jpg)

## Start

Needs Node 20.19 or newer.

```bash
npm install
npm run dev
```

Then open the address Vite prints (normally http://localhost:5173).

`npm run build` writes a static site to `dist/`; `npm run preview` serves it.

## Controls

| | Keyboard | Gamepad | Touch |
|---|---|---|---|
| Accelerate | W / Up | Right trigger | Push the stick up |
| Brake, reverse | S / Down | Left trigger | Pull the stick down |
| Steer | A D / Left Right | Left stick or D-pad | Stick left or right; it appears under your thumb |
| Drift | Space | A or right bumper | Drift |
| Nitro | Shift | B or X | Nitro |
| Put the car back on the track | R | Y | R |
| Pause | Esc or P | Start | II |
| Graphics Lab | G | Back | Button in the menu |
| Demo mode | V | | Button in the menu |
| Mute | M | | Button in the menu |

Drifting and passing close to other cars fill the nitro meter.

For touch there is a second kind of steering, chosen in the menu or on the pause screen: a sideways slider with automatic gas and a Brake button.

You can leave the road. Loose ground beside it is about half as fast, and where there are no cliffs the desert is open. Cutting off a whole section of the lap does not count: press R to go back. 135 m from the road the car is put back by itself.

On a phone held upright the game lies on its side, so turn the phone. Where the browser allows it, Start race also goes fullscreen.

## Graphics

**G** opens the Graphics Lab, with a switch for each technique plus All off and All on. **V** starts demo mode: the car drives itself and the techniques come on one by one, every three seconds, behind a vertical wipe.

![All off and All on](docs/off-on.jpg)

Each technique is its own file in `src/gfx/`:

| File | What it does |
|---|---|
| `01-noise.ts` | Layered cliffs, sand, rust and clouds from noise baked at start |
| `02-normal.ts` | Cracked mud, wind ripples, rock and metal relief, tire ruts |
| `03-roughness.ts` | Sharp chrome, matte rust, sand and rubber; environment map made from the sky |
| `04-gtao.ts` | Ground-truth ambient occlusion at half resolution |
| `05-shadows.ts` | Soft sun shadows in steps of whole texels, so they don't shimmer; one baked map for the cliffs |
| `06-sss.ts` | Sunlight through the flag cloth |
| `07-planar.ts` | Mirrored scene in the water, bent by ripples and wheel wakes |
| `08-rim.ts` | Warm Fresnel edge on the vehicles |
| `09-fog.ts` | Height fog marched at half resolution against the sun map, which makes the shafts |
| `10-bloom.ts` | Bloom from HDR sources only: sun, flames, lamps |
| `11-aces.ts` | ACES tone mapping and sRGB, once, in the last pass |

## Quality presets

| | Low | Medium | High |
|---|---|---|---|
| Render size at 1080p | 1536 x 864 | 1920 x 1080 | 1920 x 1080 |
| Antialiasing | FXAA | 2x MSAA | 4x MSAA |
| Shadow map | 768 | 1536 | 2048 |
| Ambient occlusion | off | 2 x 3 samples | 3 x 4 samples |
| Water | sky colour only | mirror at 35% size | mirror at 50% size |
| Fog | height fog, no shafts | 14 steps | 24 steps |
| Peak draw calls | 192 | 401 | 403 |
| Peak triangles | 0.4 M | 1.1 M | 1.2 M |

High renders up to 1.5x on high-density screens. Low is built for phones: it draws the scene and effects into one target, uses shorter shaders and lighter models, and adds fog in the surface shaders.

**Auto** (the default) uses Low on touch devices and adjusts the resolution. Phones that still cannot keep up get a lighter step below Low, without bloom and rim light. Elsewhere it starts on Medium or High, then changes resolution and preset until the game holds 60 fps. It measures only while driving, and gives the resolution back if a battery saver holds the page at 30 fps.

### Frame rate

The target is 60 fps at 1080p on a mid-range PC. **This has not been measured on a real graphics card yet.** The game was developed on a machine without one, where Chromium draws in software. The game logic takes about 0.2 ms per frame there. To measure your own machine:

```bash
npm run build
```

```bash
node tools/fps.cjs
```

The Graphics Lab also shows the live frame rate.

## Tools

These need [Playwright](https://playwright.dev), which is not a dependency of the game.

| Command | |
|---|---|
| `node tools/sim.mjs` | Races six computer drivers without a browser and prints the lap times (no Playwright needed) |
| `node tools/play.cjs <dir>` | Plays a full race with real key events, from the menu to the results and restart |
| `node tools/shot.cjs <dir> <scenes> <techniques> <preset>` | Repeatable screenshots |
| `PORT=5173 node tools/ui.cjs <dir>` | Checks the Lab, demo mode, gamepad, touch and presets against a running dev server |
| `node tools/fps.cjs` | Frame rate of each preset |
| `PORT=5173 node tools/cost.cjs <preset>` | Drawing cost on a phone-sized screen, to compare two versions of the code |
