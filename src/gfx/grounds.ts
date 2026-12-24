/** Ground colour and relief for the snow, jungle and circuit maps. The desert lives with its techniques in 01 and 02. */

/** Without noise the land still has to show where the road is. */
export const GROUND_FLAT = /* glsl */ `
  #if BIOME == 0
    base = mix(vec3(0.80, 0.42, 0.20), vec3(0.92, 0.58, 0.31), step(abs(vTrack.x), 8.0));
    if (vWPos.y < 0.12) base = vec3(0.62, 0.32, 0.17);
  #elif BIOME == 1
    base = mix(vec3(0.86, 0.91, 0.97), vec3(0.42, 0.47, 0.55), step(abs(vTrack.x), 6.5));
  #elif BIOME == 2
    base = mix(vec3(0.20, 0.44, 0.13), vec3(0.52, 0.31, 0.16), step(abs(vTrack.x), 6.5));
    if (vWPos.y < 0.12) base = vec3(0.30, 0.20, 0.11);
  #else
    float fl = abs(vTrack.x);
    base = mix(vec3(0.26, 0.52, 0.17), vec3(0.24, 0.25, 0.27), step(fl, 7.5));
    base = mix(base, vec3(0.9), step(7.1, fl) * step(fl, 7.5));
    base = mix(base, mix(vec3(0.85, 0.10, 0.08), vec3(0.95), step(0.5, fract(vTrack.z * 0.25))), step(7.5, fl) * step(fl, 8.9) * step(0.0035, abs(vTrack.w)));
  #endif`;

export const GROUND_NOISE = /* glsl */ `
  #if BIOME != 0
    vec2 q = vWPos.xz;
    vec4 a = texture2D(uNoise, q * 0.0043), b = texture2D(uNoise, q * 0.037 + 0.3), c = texture2D(uNoise, q * 0.31);
    float lat = abs(vTrack.x);
  #endif
  #if BIOME == 1
    // Old asphalt under drifting snow: bare where wheels run, buried at the edges.
    vec3 white = mix(vec3(0.60, 0.68, 0.80), vec3(0.90, 0.93, 0.97), smoothstep(0.3, 0.7, a.r * 0.5 + b.r * 0.5));
    white *= 0.93 + 0.14 * c.g;
    float lane = min(abs(abs(vTrack.y + (a.a - 0.5) * 4.0) - 0.95), abs(abs(vTrack.y - 3.0 + (a.r - 0.5) * 5.0) - 0.95));
    float bare = smoothstep(0.9, 0.2, lane) * 0.75 + smoothstep(0.50, 0.66, b.a) * 0.55;
    bare *= smoothstep(6.6, 4.4, lat + (b.r - 0.5) * 4.0);
    bare = smoothstep(0.30, 0.62, bare + (c.r - 0.5) * 0.35);
    vec3 tar = vec3(0.085, 0.092, 0.105) * (0.7 + 0.6 * c.g);
    // Grey slush between the two.
    base = mix(white, vec3(0.36, 0.40, 0.46), smoothstep(6.8, 4.6, lat + (b.r - 0.5) * 3.0) * 0.55);
    base = mix(base, tar, bare);
    rutMask = bare; wetness = bare * 0.5;
  #elif BIOME == 2
    float road = smoothstep(7.6, 4.8, lat + (b.r - 0.5) * 5.0);
    vec3 moss = mix(vec3(0.055, 0.105, 0.022), vec3(0.15, 0.215, 0.05), smoothstep(0.3, 0.7, b.r * 0.6 + c.r * 0.4));
    moss = mix(moss, vec3(0.13, 0.085, 0.04), smoothstep(0.55, 0.7, b.a) * 0.6); // fallen leaves
    vec3 dirt2 = mix(vec3(0.115, 0.066, 0.034), vec3(0.235, 0.140, 0.075), b.a * 0.6 + c.r * 0.4);
    float w = vTrack.y + (a.a - 0.5) * 5.0, ruts = smoothstep(0.42, 0.18, abs(abs(w) - 0.98)) * smoothstep(0.30, 0.50, b.a + 0.1);
    base = mix(moss, dirt2, road) * (0.72 + 0.56 * c.g);
    // A strip of grass survives between the wheels.
    base = mix(base, moss * 1.1, smoothstep(0.55, 0.2, abs(w)) * smoothstep(0.50, 0.62, b.r) * 0.8);
    base *= 1.0 - ruts * road * 0.42;
    rutMask = ruts * road;
    // Rain stands in the ruts and hollows.
    float puddle = road * smoothstep(0.53, 0.60, b.r * 0.55 + a.r * 0.25 + c.a * 0.10 + rutMask * 0.16);
    wetness = max(smoothstep(0.55, 0.06, vWPos.y + (b.r - 0.5) * 0.4), puddle);
    base = mix(base, base * vec3(0.42, 0.38, 0.34), wetness);
  #elif BIOME == 3
    float px = max(fwidth(vTrack.x), 0.02);
    // Mown grass in bands, gravel outside the bends, asphalt with a dark racing line.
    float band = step(0.5, fract(vTrack.z / 28.0));
    vec3 grass = mix(vec3(0.075, 0.150, 0.030), vec3(0.120, 0.205, 0.048), band * 0.5 + b.r * 0.5) * (0.75 + 0.5 * c.g);
    grass = mix(grass, vec3(0.20, 0.20, 0.075), smoothstep(0.58, 0.74, a.a) * 0.4);
    float outer = -vTrack.x * sign(vTrack.w), trap = step(0.0060, abs(vTrack.w)) * smoothstep(13.0, 14.0, outer + (b.r - 0.5) * 3.0) * smoothstep(27.0, 25.0, outer + (b.a - 0.5) * 3.0);
    vec3 land = mix(grass, vec3(0.50, 0.41, 0.28) * (0.7 + 0.6 * c.g), trap);
    vec3 tar = mix(vec3(0.078, 0.080, 0.086), vec3(0.120, 0.120, 0.122), a.r * 0.6 + b.r * 0.4) * (0.74 + 0.52 * c.g);
    tar *= 1.0 - 0.34 * smoothstep(3.2, 0.4, abs(vTrack.y));
    tar *= 1.0 - 0.30 * smoothstep(0.62, 0.70, b.b); // sealed cracks
    float kerb = step(0.0035, abs(vTrack.w)), stripe = step(0.5, fract(vTrack.z * 0.25));
    vec3 edge = mix(tar, mix(vec3(0.62, 0.045, 0.035), vec3(0.80), stripe) * (0.8 + 0.4 * c.g), kerb);
    base = mix(land, edge, smoothstep(8.9 + px, 8.9 - px, lat) * max(kerb, smoothstep(8.3, 8.1, lat)));
    base = mix(base, tar, smoothstep(7.5 + px, 7.5 - px, lat));
    float line = smoothstep(7.08 - px, 7.08 + px, lat) * smoothstep(7.42 + px, 7.42 - px, lat);
    // Start line and grid boxes.
    float s = vTrack.z > uLap * 0.5 ? vTrack.z - uLap : vTrack.z;
    float grid = step(abs(s), 1.0) * step(0.5, fract((vTrack.x + floor(s + 1.0) * 0.6) / 1.2));
    line = max(line, step(lat, 7.4) * grid);
    float slot = floor((-s - 5.6) / 7.5), into = fract((-s - 5.6) / 7.5) * 7.5, side = mod(slot, 2.0) < 0.5 ? -3.4 : 3.4;
    if (slot >= 0.0 && slot < 8.0) line = max(line, step(into, 0.22) * step(abs(vTrack.x - side), 1.4));
    base = mix(base, vec3(0.74) * (0.8 + 0.4 * c.g), line * (0.72 + 0.28 * b.r));
    float onRoad = step(lat, 8.9);
    rutMask = onRoad;
  #endif`;

/** Puddles mirror the grey sky, stronger the flatter one looks at them. */
export const GROUND_SHINE = /* glsl */ `
  #if BIOME == 2
    if (uTRough > 0.5 && uTNoise > 0.5) {
      float film = wetness * smoothstep(0.7, 0.98, vWNor.y), F = 0.05 + 0.75 * pow(1.0 - clamp(wView.y, 0.0, 1.0), 4.0);
      float ring = 0.0;
      #ifndef LITE
        vec2 rp = vWPos.xz * 2.2, cell = floor(rp); float seed = fract(sin(dot(cell, vec2(12.9, 78.2))) * 43758.5), age = fract(uTime * 1.4 + seed), rd = length(fract(rp) - 0.5);
        ring = smoothstep(0.05, 0.0, abs(rd - age * 0.45)) * (1.0 - age) * smoothstep(40.0, 10.0, viewDist);
      #endif
      outgoingLight = mix(outgoingLight, mix(uLow, uMid, 0.5) * 0.62 + ring * 0.25, film * (F + ring * 0.3));
    }
  #endif`;

export const GROUND_NORMAL = /* glsl */ `
  #if BIOME != 0
    vec2 q = vWPos.xz;
    vec4 g = texture2D(uGroundMap, q * 0.21) * 2.0 - 1.0;
    float lat = abs(vTrack.x);
    #if BIOME == 1
      vec2 s = mix(g.zw * 0.34, g.xy * 0.10, rutMask);
      cavity = 1.0;
    #elif BIOME == 2
      // Trampled earth: ripples crossed at two scales, deeper beside the wheel tracks.
      vec2 r = (texture2D(uGroundMap, q.yx * 0.47 + 0.2).ba * 2.0 - 1.0).yx;
      vec2 s = (r * 0.75 + g.zw * 0.45) * (1.0 - 0.85 * wetness);
      cavity = 1.0 - 0.25 * smoothstep(0.3, 0.9, length(r));
      base *= cavity; diffuseColor.rgb = base;
    #else
      vec2 s = (texture2D(uGroundMap, q.yx * 0.6).ba * 2.0 - 1.0) * mix(0.6, 0.06, rutMask);
      cavity = 1.0;
    #endif
    bent = normalize(sNor + vec3(s.x, 0.0, s.y));
  #endif`;

export const GROUND_ROUGH = /* glsl */ `
  #if BIOME == 1
    rough = mix(0.62, 0.42, rutMask);
  #elif BIOME == 2
    rough = mix(0.95, 0.22, wetness * smoothstep(0.75, 0.3, texture2D(uNoise, vWPos.xz * 0.09).r + 0.1));
  #elif BIOME == 3
    rough = mix(0.95, 0.72, rutMask);
  #endif`;
