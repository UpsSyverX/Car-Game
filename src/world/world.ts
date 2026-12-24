import { DirectionalLight, InstancedMesh, LOD, Scene, Sphere, type Camera, type Object3D } from 'three';
import type { Preset } from '../core/quality';
import { setLite, surface } from '../gfx/materials';
import { SunShadows } from '../gfx/05-shadows';
import { SUN_COLOR, SUN_INTENSITY } from '../gfx/tech';
import { PlanarReflection } from '../gfx/07-planar';
import { buildMesas, Cliffs } from './cliffs';
import { buildProps, type Props } from './props';
import { Solid } from './solid';
import { createSky } from './sky';
import { Terrain } from './terrain';
import { placeRocks, Track, type Rock } from './track';
import { buildWater } from './water';

export class World {
  readonly scene = new Scene();
  readonly track = new Track();
  readonly terrain = new Terrain(this.track);
  readonly rocks: Rock[] = placeRocks(this.track);
  readonly sun = new DirectionalLight(SUN_COLOR, SUN_INTENSITY);
  readonly shadows = new SunShadows(this.sun);
  /** Rock masses that shade the canyon. */
  readonly casters: Object3D[] = [];
  /** Rock as the cars feel it. */
  readonly solid: Solid;
  readonly metal = surface('car');
  readonly rockMat = surface('rock');
  readonly water;
  readonly planar: PlanarReflection;
  readonly props: Props;
  private readonly lods: { lod: LOD; base: number[] }[] = [];

  constructor() {
    const { scene, track, terrain } = this;
    const ground = surface('ground');
    scene.add(createSky(), terrain.build(ground));
    const cliffs = new Cliffs(track, terrain), mesas = buildMesas(track, this.rockMat);
    this.casters.push(cliffs.build(this.rockMat), mesas);
    this.solid = new Solid(terrain, [...cliffs.solids, { geometry: mesas.geometry, x: 0, z: 0 }]);
    scene.add(...this.casters);
    this.props = buildProps(track, terrain, this.rocks, this.rockMat, this.metal);
    this.water = buildWater(track, terrain);
    scene.add(this.props.group, this.water);
    this.planar = new PlanarReflection(track.water.map((w) => new Sphere(track.at(w.s, w.lat).setY(0), w.halfLen * 1.3)));
    this.planar.skip.push(this.water, ...this.props.debris);
    scene.add(this.sun, this.sun.target);
    scene.traverse((o) => {
      if (o instanceof LOD) { o.autoUpdate = false; this.lods.push({ lod: o, base: o.levels.map((l) => l.distance) }); }
    });
    scene.updateMatrixWorld();
    // Nearly everything stands still: only cars and the sun update their own matrices.
    scene.matrixWorldAutoUpdate = false;
  }

  configure(p: Preset) {
    setLite(p.lite);
    for (const b of this.props.boulders) b.mesh.geometry = p.lite ? b.light : b.full;
    this.props.debris.forEach((m, i) => { m.count = Math.round(this.props.debrisCounts[i] * p.debris); });
    // The baked sun map already holds the cliffs' shadows; phones skip drawing them twice.
    for (const c of this.casters) c.traverse((o) => { o.castShadow = !p.lite && !(o === this.casters[1]); });
    this.reach = p.lite ? 190 : Infinity;
    for (const { lod, base } of this.lods) lod.levels.forEach((l, i) => { l.distance = base[i] * p.lod; });
  }

  /** LODs follow the main camera only, so shadows and reflections use the same meshes. */
  updateLods(camera: Camera) {
    // At 60 m/s this is a step of a few metres: far too little to see.
    if (this.tick++ % 5) return;
    for (const { lod } of this.lods) lod.update(camera);
    for (const o of this.props.group.children) {
      const s = o instanceof InstancedMesh ? o.boundingSphere : null;
      if (s) o.visible = s.center.distanceTo(camera.position) - s.radius < (this.props.debris.includes(o as InstancedMesh) ? this.reach * 0.35 : this.reach);
    }
  }
  private tick = 0;
  private reach = Infinity;
}
