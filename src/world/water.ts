import { BufferAttribute, BufferGeometry, Group, Mesh, ShaderMaterial, type IUniform } from 'three';
import { BIOME, COMMON_GLSL, commonUniforms } from '../gfx/tech';
import { SKY_GLSL } from './sky';
import type { Terrain } from './terrain';
import type { Track } from './track';

export const WATER_HOOK: { pars: string; body: string; uniforms: Record<string, IUniform> } = { pars: '', body: '', uniforms: {} };

/** All patches lie on y = 0, so one mirrored camera serves every one of them. */
export function buildWater(track: Track, terrain: Terrain): Group {
  const all = new Group(), sheets: BufferGeometry[] = [], step = 1, p = { i: 0, s: 0, lat: 0 };
  // One mesh per pool, so those out of view cost nothing.
  for (const w of track.water) {
    const pos: number[] = [], depth: number[] = [], idx: number[] = [];
    const c = track.at(w.s, w.lat), R = Math.ceil(w.halfLen * 1.7), ids = new Map<string, number>();
    const vert = (x: number, z: number) => {
      const k = x + ',' + z;
      let id = ids.get(k);
      if (id === undefined) {
        ids.set(k, (id = pos.length / 3));
        pos.push(x, 0, z);
        depth.push(-terrain.ground(x, z));
      }
      return id;
    };
    const x0 = Math.round(c.x), z0 = Math.round(c.z);
    for (let a = -R; a < R; a += step) for (let b = -R; b < R; b += step) {
      const x = x0 + a, z = z0 + b;
      if (Math.min(terrain.ground(x, z), terrain.ground(x + step, z), terrain.ground(x, z + step), terrain.ground(x + step, z + step)) > 0.02) continue;
      track.project(x, z, -1, p);
      if (Math.abs(p.lat) > track.wall(p.i, p.lat) + (track.def.biome === 2 ? 34 : 6)) continue;
      const v = [vert(x, z), vert(x + step, z), vert(x, z + step), vert(x + step, z + step)];
      idx.push(v[0], v[2], v[1], v[1], v[2], v[3]);
    }
    if (!idx.length) continue;
    const g = new BufferGeometry();
    g.setAttribute('position', new BufferAttribute(new Float32Array(pos), 3));
    g.setAttribute('aDepth', new BufferAttribute(new Float32Array(depth), 1));
    g.setIndex(idx);
    sheets.push(g);
  }
  const mat = new ShaderMaterial({
    transparent: true, depthWrite: true,
    uniforms: { ...commonUniforms(), ...WATER_HOOK.uniforms },
    vertexShader: /* glsl */ `
      attribute float aDepth; varying float vDepth; varying vec3 vWPos; varying vec4 vClip;
      void main() {
        vDepth = aDepth; vWPos = position;
        vClip = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
        gl_Position = vClip;
      }`,
    fragmentShader: /* glsl */ `
      #define BIOME ${BIOME}
      ${COMMON_GLSL} ${SKY_GLSL}
      varying float vDepth; varying vec3 vWPos; varying vec4 vClip;
      ${WATER_HOOK.pars}
      void main() {
        if (vDepth < 0.0) discard;
        #if BIOME == 1
          vec3 col = vec3(0.66, 0.84, 0.95);
        #else
          vec3 col = vec3(0.30, 0.62, 0.66);
        #endif
        float alpha = 0.9;
        if (vDepth < 0.05) col = vec3(0.86, 0.93, 0.88);
        ${WATER_HOOK.body}
        gl_FragColor = vec4(col, alpha);
      }`,
  });
  for (const g of sheets) { const m = new Mesh(g, mat); m.renderOrder = 20; all.add(m); }
  return all;
}
