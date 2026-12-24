# SCRAPDASH - build plan

A six-car, three-lap desert canyon race. Three.js + Vite + TypeScript, zero external assets.

## Principles
- **Game before graphics.** Physics, AI, laps and UI run on a fixed 120 Hz step and know nothing about rendering.
- **One uniform per technique.** Every technique is switched by a uniform or a skipped pass, never by a shader
  recompile. That gives instant toggles, and lets demo mode draw two states in one frame for the wipe.
- **One tone map.** Everything is linear HDR (half float) until the last pass, which does ACES and sRGB once.
- **Physics and mesh share one height grid**, so wheels touch what you see.

## Frame
    shadow map -> planar reflection -> scene (HDR + depth) -> GTAO (half res)
      -> fog march + sun shafts (half res) -> composite -> particles / flames -> bloom -> ACES + sRGB

## Files
    src/main.ts              boot, frame loop
    src/core/                math + noise, input (keys, pad, touch), quality presets
    src/world/               track, terrain, cliffs (LOD), props (instanced), water, sky, mesas, world
    src/vehicles/            geometry kit, player buggy, five opponents, car view, flag
    src/game/                car physics, collisions, AI driver, race rules, chase camera, game state
    src/fx/                  pooled particles, nitro flames, skid marks
    src/audio/               Web Audio synthesis
    src/ui/                  HUD, menus, Graphics Lab, touch controls
    src/gfx/tech.ts          technique list + shared uniforms
    src/gfx/materials.ts     surface materials that splice in the technique modules
    src/gfx/pipeline.ts      pass order, wipe
    src/gfx/01-noise.ts ... 11-aces.ts   one module per technique
    tools/                   headless races, screenshots, interface and frame rate checks

## Order of work
1. Flat game: track, driving, AI, laps, HUD, menus, sound.
2. Techniques 1-11 one at a time. After each: run, screenshot, check console, compare, commit.
3. Graphics Lab, demo mode, presets.
4. Full race, fps per preset, README.
