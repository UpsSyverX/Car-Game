import { DirectionalLight, ExtrudeGeometry, HemisphereLight, Mesh, MeshStandardMaterial, PerspectiveCamera, Scene, Shape, Vector3, WebGLRenderTarget, type BufferGeometry, type WebGLRenderer } from 'three';
import type { Item } from '../game/items';
import { Builder, finish } from '../vehicles/kit';
import { SETS } from './toys';

const SIZE = 192;

/** Home-made rocket: patched tin, rusty fins, burning. Stands upright. */
function rocket(): BufferGeometry {
  const b = new Builder(), tin = finish(0xc9c2b4, 0, 0.4, 0), red = finish(0xb5391c, 0, 0.5, 0), dark = finish(0x3a332e, 0, 0.6, 0), rust = finish(0x7d4526, 0, 0.9, 0);
  b.cyl(tin, 0.36, 1.1, [0, 0, 0], [0, 0, 0], 28).cyl(red, [0.25, 0.36], 0.34, [0, 0.72, 0], [0, 0, 0], 28).cyl(red, [0.09, 0.25], 0.32, [0, 1.05, 0], [0, 0, 0], 28).sphere(red, 0.09, [0, 1.21, 0]);
  for (const y of [-0.42, 0.5]) b.cyl(rust, 0.375, 0.07, [0, y, 0], [0, 0, 0], 28);
  b.cyl(dark, [0.24, 0.32], 0.2, [0, -0.65, 0], [0, 0, 0], 22);
  for (let i = 0; i < 4; i++) { const a = i * 1.571 + 0.6; b.wedge(red, [0.07, 0.62, 0.42], [0.8, 0.35], [0, -0.13], [Math.sin(a) * 0.52, -0.42, Math.cos(a) * 0.52], [0, a, 0]); }
  b.cyl(dark, 0.16, 0.05, [0, 0.2, 0.345], [Math.PI / 2, 0, 0], 18).cyl(finish(0x7fb4c8, 0, 0.1, 0), 0.115, 0.07, [0, 0.2, 0.35], [Math.PI / 2, 0, 0], 18);
  for (let i = 0; i < 9; i++) b.sphere(dark, 0.022, [Math.sin(i * 0.7) * 0.365, 0.38, Math.cos(i * 0.7) * 0.365]);
  b.cone(finish(0xff7a1a, 0, 1, 0, 1), 0.23, 0.8, [0, -1.13, 0], [Math.PI, 0, 0], 16).cone(finish(0xffd98a, 0, 1, 0, 1), 0.13, 0.5, [0, -0.99, 0.1], [Math.PI, 0, 0], 12);
  return b.build();
}
/** Cast in brass, with a facet on every arm. */
function star(): BufferGeometry {
  const gold = finish(0xe0a02c, 0, 0.35, 0), s = new Shape();
  for (let i = 0; i < 10; i++) { const a = (i * Math.PI) / 5, r = i % 2 ? 0.5 : 1.02; s[i ? 'lineTo' : 'moveTo'](Math.sin(a) * r, Math.cos(a) * r); }
  s.closePath();
  return new Builder().add(new ExtrudeGeometry(s, { depth: 0.1, bevelEnabled: true, bevelThickness: 0.24, bevelSize: 0.2, bevelOffset: -0.14, bevelSegments: 1 }).translate(0, 0, -0.05), gold).build();
}

const taken = new Map<string, string>();
/** Photographs of the real models for the item box, each taken once. */
export function portraits(renderer: WebGLRenderer, biome: number): Record<Item, string> {
  const shots: [Item, string, () => BufferGeometry, number, number, number][] = [
    ['turbo', 'turbo', rocket, 0.35, -0.62, 0.05], ['star', 'star', star, -0.42, 0, 0.12],
    ['trap', 'trap' + biome, SETS[biome][0], biome === 1 ? 0.35 : 0.5, 0, biome === 2 ? 0.5 : 0.26], ['ball', 'ball' + biome, SETS[biome][1], 0.95, 0, 0.3],
  ];
  const out = {} as Record<Item, string>, todo = shots.filter(([, key]) => !taken.has(key));
  if (todo.length) {
    const scene = new Scene(), cam = new PerspectiveCamera(24, 1, 0.1, 50), rt = new WebGLRenderTarget(SIZE, SIZE, { samples: 4 }), mat = new MeshStandardMaterial({ vertexColors: true, roughness: 0.62 });
    // Lamps and flames shine by themselves.
    mat.onBeforeCompile = (sh) => {
      sh.vertexShader = 'attribute vec4 aMat; varying float vGlow;\n' + sh.vertexShader.replace('#include <begin_vertex>', '#include <begin_vertex>\nvGlow = aMat.w;');
      sh.fragmentShader = 'varying float vGlow;\n' + sh.fragmentShader.replace('#include <emissivemap_fragment>', 'totalEmissiveRadiance += vColor.rgb * vGlow * 0.9;');
    };
    const light = (c: number, k: number, x: number, y: number, z: number) => { const l = new DirectionalLight(c, k); l.position.set(x, y, z); scene.add(l); };
    scene.add(new HemisphereLight(0xdfe8f2, 0x57402c, 1.5));
    light(0xfff0d8, 3.6, -3, 5, 5); light(0xffb878, 3.2, 5, 2.5, -4); light(0x9cc4ff, 1.4, -5, 1, -3);
    const mesh = new Mesh(undefined, mat), px = new Uint8Array(SIZE * SIZE * 4), canvas = document.createElement('canvas'), ctx = canvas.getContext('2d')!;
    canvas.width = canvas.height = SIZE; scene.add(mesh);
    const alpha = renderer.getClearAlpha();
    for (const [, key, make, yaw, roll, tilt] of todo) {
      // Snow is bright already, twigs swallow light, and the stump's roots may run out of the picture.
      mat.color.setScalar(/^(trap|ball)1$/.test(key) ? 0.58 : key === 'ball0' || key === 'trap2' ? 1.5 : 1);
      const frame = key === 'trap2' ? 0.8 : 1.06;
      const g = make(); g.center(); g.computeBoundingBox();
      mesh.geometry = g; mesh.rotation.set(0, yaw, roll, 'ZYX');
      const p = g.attributes.position, v = new Vector3(); let reach = 0;
      mesh.updateMatrixWorld(); cam.position.set(0, Math.sin(tilt), Math.cos(tilt)).multiplyScalar(12); cam.lookAt(0, 0, 0); cam.updateMatrixWorld();
      // As large as the frame allows, measured on the model itself.
      let x0 = 9, x1 = -9, y0 = 9, y1 = -9;
      for (let i = 0; i < p.count; i++) { v.fromBufferAttribute(p, i).applyMatrix4(mesh.matrixWorld).applyMatrix4(cam.matrixWorldInverse); x0 = Math.min(x0, v.x); x1 = Math.max(x1, v.x); y0 = Math.min(y0, v.y); y1 = Math.max(y1, v.y); }
      reach = Math.max(x1 - x0, y1 - y0) / 2;
      cam.fov = (Math.atan((reach * frame) / 11.2) * 360) / Math.PI; cam.updateProjectionMatrix();
      cam.setViewOffset(SIZE, SIZE, ((x0 + x1) / 2 / (reach * frame)) * (SIZE / 2), (-(y0 + y1) / 2 / (reach * frame)) * (SIZE / 2), SIZE, SIZE);
      renderer.setRenderTarget(rt); renderer.setClearAlpha(0); renderer.clear(); renderer.render(scene, cam);
      renderer.readRenderTargetPixels(rt, 0, 0, SIZE, SIZE, px);
      const img = ctx.createImageData(SIZE, SIZE);
      for (let y = 0; y < SIZE; y++) for (let x = 0; x < SIZE; x++) {
        const a = ((SIZE - 1 - y) * SIZE + x) * 4, o = (y * SIZE + x) * 4, al = px[a + 3] / 255;
        for (let k = 0; k < 3; k++) img.data[o + k] = al ? 255 * Math.min(1, px[a + k] / 255 / al) ** (1 / 2.2) : 0;
        img.data[o + 3] = px[a + 3];
      }
      ctx.putImageData(img, 0, 0);
      taken.set(key, canvas.toDataURL());
      g.dispose(); cam.clearViewOffset();
    }
    renderer.setRenderTarget(null); renderer.setClearAlpha(alpha);
    rt.dispose(); mat.dispose();
  }
  for (const [item, key] of shots) out[item] = taken.get(key)!;
  return out;
}
