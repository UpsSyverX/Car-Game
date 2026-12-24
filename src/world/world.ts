import { DirectionalLight, LOD, Scene, type Camera } from 'three';
import type { Preset } from '../core/quality';
import { surface } from '../gfx/materials';
import { SUN_COLOR, SUN_DIR, SUN_INTENSITY } from '../gfx/tech';
import { buildMesas, Cliffs } from './cliffs';
import { buildProps, type Props } from './props';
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
  readonly solid = surface('car');
  readonly rockMat = surface('rock');
  readonly water;
  private readonly props: Props;
  private readonly lods: { lod: LOD; base: number[] }[] = [];

  constructor() {
    const { scene, track, terrain } = this;
    const ground = surface('ground');
    scene.add(createSky(), terrain.build(ground));
    scene.add(new Cliffs(track, terrain).build(this.rockMat), buildMesas(track, this.rockMat));
    this.props = buildProps(track, terrain, this.rocks, this.rockMat, this.solid);
    this.water = buildWater(track, terrain);
    scene.add(this.props.group, this.water);
    this.sun.position.copy(SUN_DIR).multiplyScalar(100);
    scene.add(this.sun, this.sun.target);
    scene.traverse((o) => {
      if (o instanceof LOD) { o.autoUpdate = false; this.lods.push({ lod: o, base: o.levels.map((l) => l.distance) }); }
    });
    scene.updateMatrixWorld();
  }

  configure(p: Preset) {
    this.props.debris.forEach((m, i) => { m.count = Math.round(this.props.debrisCounts[i] * p.debris); });
    for (const { lod, base } of this.lods) lod.levels.forEach((l, i) => { l.distance = base[i] * p.lod; });
  }

  /** LODs follow the main camera only, so shadows and reflections use the same meshes. */
  updateLods(camera: Camera) { for (const { lod } of this.lods) lod.update(camera); }
}
