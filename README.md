# Scrapdash

A 3D racing game for the browser, built with Three.js, Vite and TypeScript. Race a rusty off-road buggy on four tracks, alone against computer drivers or with friends through a link. Every model, texture and sound is generated in code; there are no asset files.

![The start straight, all effects on](docs/race.jpg)

## Start

Needs Node 20.19 or newer.

```bash
npm install
npm run dev
```

Then open the address Vite prints (normally http://localhost:5173).

`npm run build` writes a static site to `dist/`; `npm run preview` serves it.

## Put it online

The finished game is in `docs/`, ready for GitHub Pages: in the repository open **Settings, Pages**, choose **Deploy from a branch**, then this branch and the folder **/docs**, and save. A minute later it runs at `https://<user>.github.io/<repository>/`.

After changing the code, `npm run site` refreshes `docs/`.

`npm run pack` builds upload packages for game sites into `store/`. Each package carries at most one site's ad script (`src/portal/ads.ts`); the normal build has none.

## Controls

| | Keyboard | Gamepad | Touch |
|---|---|---|---|
| Accelerate | W / Up | Right trigger | Push the stick up |
| Brake, reverse | S / Down | Left trigger | Pull the stick down |
| Steer | A D / Left Right | Left stick or D-pad | Stick left or right |
| Drift | Space | A or right bumper | Drift |
| Nitro | Shift | B or X | Nitro |
| Use the item | E or Enter | Left bumper | The coloured box |
| Put the car back on the track | R | Y | R |
| Pause | Esc or P | Start | II |
| Mute | M | | In the settings |

Drifting and passing close to other cars fill the nitro meter.

For touch there is a second kind of steering, chosen in the settings: a sideways slider with automatic gas and a Brake button.

You can leave the road. Loose ground beside it is about half as fast, and where there are no cliffs the desert is open. Cutting off a whole section of the lap does not count: press R to go back. 135 m from the road the car is put back by itself.

On a phone held upright the game lies on its side, so turn the phone. Where the browser allows it, Start also goes fullscreen.

## Item cubes

Three to five rows of rainbow cubes stand on every lap. Drive through one and a wheel picks an item:

| | |
|---|---|
| Rocket | A short push |
| The one that stays | Lies on the road behind you. Whoever hits it spins |
| The one that rolls | Runs ahead along the road and spins the first car it meets |
| Star | Six seconds faster and untouchable; touching others spins them |

Two of them belong to the map:

| | Stays | Rolls |
|---|---|---|
| Rust Canyon | Cactus | Tumbleweed |
| Frost Pass | Snowman | Snowball |
| Mudvine | Rotten stump | Log |
| Kestrel Ring | Traffic cone | Runaway wheel |

The leader mostly gets the ones that stay, the back of the field rockets and now and then a star. After a spin a car is safe for two seconds. **Item cubes: Off** under **Play** gives a plain race; best laps are kept separately. In a group everyone sees the same items.

## Tracks

![Frost Pass, Mudvine and Kestrel Ring](docs/maps.jpg)

| Track | |
|---|---|
| Rust Canyon | Red rock, cracked mud, cacti, bones and tumbleweed |
| Frost Pass | A snowed-in mountain road. The frozen lakes have hardly any grip |
| Mudvine | A mud track through a jungle swamp, in the rain: fog on the pools, reeds, moss, frogs |
| Kestrel Ring | A race circuit in green country, with stands, pits and barriers |

The start page has two buttons, **Play** and **Play with friends**, and a gear wheel for the settings. Under Play you pick the track, laps, top speed, computer rivals and item cubes. In the settings, next to graphics, sound and steering, you choose the main paint (the rust stays) and the colour of your flag. Every car in a race flies another colour.

## Playing with friends

**Play with friends** opens a group. Send the link, or read out the five-letter code. The player who has been in the group longest leads it: they pick the track, laps, top speed and rivals, and start the race. If they leave, the next one takes over, also in the middle of a race. Up to eight cars start.

Nobody needs an account. The browsers connect directly to each other over WebRTC. Public Nostr relays only introduce them, encrypted with the group code; the game's own messages do not pass through them. As with every direct connection, the players in a group can see each other's IP addresses. Groups are not listed anywhere: only the link or the code leads to one. If two players cannot reach each other, a third one passes their messages on. Two players alone on very strict networks may not connect; switching between Wi-Fi and mobile data usually helps.

The game picks another way where one is available:

- **Inside a Claude artifact** it uses the page's `room` capability. Players must be signed in and invited there.
- **From your own server:** `npm run build`, then `npm run play`, and open `http://<address>:8080` on every device. `server/serve.mjs` serves the game and passes messages on, so direct connections are not needed.

Players only meet if they open the game at the same address.

Each machine drives its own car and keeps its own time; the leader's machine also drives the computer cars. Nobody checks the times that others report, so this is for playing with people you trust. The code is in `src/net/`.

## On a phone

Hold it sideways. The stick stays in its place at the lower left; a thumb anywhere on the left half steers it, so sliding up the screen still means gas and only below its middle does the car brake. In Safari, **Share, Add to Home Screen** opens the game without the browser's bars, which gives it much more room.

## Graphics

Add `?lab` to the address to look under the bonnet. **G** (or a button in the settings) then opens the Graphics Lab, with a switch for each technique plus All off and All on. **V** starts demo mode: the car drives itself and the techniques come on one by one, every three seconds, behind a vertical wipe.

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
| Peak draw calls, Rust Canyon | 192 | 401 | 403 |
| Peak triangles, Rust Canyon | 0.4 M | 1.1 M | 1.2 M |

High renders up to 1.5x on high-density screens. Low draws the scene and effects into one target, uses shorter shaders and lighter models, and adds fog in the surface shaders.

Phones have their own versions of all levels, built on that short path. What slows a phone down is less the number of pixels than the number of vertices, because its graphics chip stores all of them for every frame. So meshes share their corners, carry little per vertex, and plants, stones and fences are picked out one by one: only those in view are sent, all of a kind in one or two draw calls. Distant ground is drawn in larger squares, and shadows use simpler models. The time saved goes into resolution:

| Phone | Low | Medium | High |
|---|---|---|---|
| Rendered on an iPhone 16 Pro (874 x 402 points) | 1311 x 603 | 1639 x 754 | 2043 x 940 |
| Antialiasing | 4x MSAA | 4x MSAA | 4x MSAA |
| Shadow map | 1024 | 1024 | 1536 |

The last pass sharpens while it scales up to the screen. Soft contact shadows and darker undersides stand in for ambient occlusion.

**Auto** (the default) starts on Medium on phones and on Medium or High elsewhere and aims for 60 fps. When the game is too slow it trims the resolution once and checks whether that helped. If not, it gives the resolution back and draws less instead, down to a step below Low without bloom and rim light. A level picked by hand on a phone only ever gives up resolution, and only if that helps. Auto measures only while driving.

### Frame rate

The target is 60 fps at 1080p on a mid-range PC. **This has not been measured on a real graphics card yet.** The game was developed on a machine without one, where Chromium draws in software. The game logic takes about 0.2 ms per frame there. To measure your own machine:

```bash
npm run build
```

```bash
node tools/fps.cjs
```

The Graphics Lab (`?lab`) also shows the live frame rate, and its **Speed test** switches off one thing at a time for 25 seconds. The line that gets faster names what holds the device back.

## Tools

These need [Playwright](https://playwright.dev), which is not a dependency of the game.

| Command | |
|---|---|
| `node tools/sim.mjs` | Races six computer drivers without a browser and on every track and prints the lap times (no Playwright needed) |
| `PORT=5173 node tools/bots.cjs [races] [first] [pages]` | Lets bots with ten driving styles race through the real game, 500 races by default, and reports stuck cars, wrong lap counts, broken menus and the like. Each race can be repeated by its number |
| `node tools/play.cjs <dir>` | Plays a full race with real key events, from the menu to the results and restart |
| `node tools/shot.cjs <dir> <scenes> <techniques> <preset>` | Repeatable screenshots |
| `PORT=5173 node tools/ui.cjs <dir>` | Checks the Lab, demo mode, gamepad, touch and presets against a running dev server |
| `node tools/multi.cjs <dir> <relay, p2p or p2p-blocked>` | A group race between three browsers over the relay, directly, or with two of them cut off from each other |
| `node tools/fps.cjs` | Frame rate of each preset |
| `PORT=5173 node tools/phone.cjs <dir> <preset> <map:lap fraction>` | What a phone shows, at full pixel density |
| `PORT=5173 node tools/items.cjs [map]` | Item cubes with real driving, keys and taps |
| `PORT=5173 node tools/bench.cjs <map> [presets] [profile]` | Code time, draw calls and vertices of a frame on a phone-sized page |
| `PORT=5173 node tools/cost.cjs <preset>` | Drawing cost on a phone-sized screen, to compare two versions of the code |
