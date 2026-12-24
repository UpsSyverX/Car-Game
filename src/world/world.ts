import { DirectionalLight, Group, InstancedMesh, LOD, Mesh, Scene, Sphere, type BufferGeometry, type Camera, type Material, type Object3D } from 'three';
import type { Preset } from '../core/quality';
import { setLite, surface } from '../gfx/materials';
import { SunShadows } from '../gfx/05-shadows';
import { Tumbleweeds } from '../fx/tumbleweed';
import { applyTheme, SUN_COLOR, U } from '../gfx/tech';
import { PlanarReflection } from '../gfx/07-planar';
import { buildMesas, Cliffs } from './cliffs';
import type { MapDef } from './maps';
import { buildProps, type Props } from './props';
import { buildHills, buildPeaks, buildScenery, type Scenery } from './scenery';
import { Solid } from './solid';
import { createSky } from './sky';
import { CROWD_DEPTH, Herd, type Source } from './herd';
import { Terrain } from './terrain';
import { placeRocks, Track, type Rock } from './track';
import { buildWater } from './water';

/** One loaded map. Building a World also switches the shared light, sky and fog to its theme. */
export class World {
  readonly scene = new Scene();
  readonly track: Track;
  readonly terrain: Terrain;
  readonly rocks: Rock[];
  readonly sun: DirectionalLight;
  readonly shadows: SunShadows;
  /** What shades the land at a distance: baked once into the sun map. */
  readonly casters: Object3D[] = [];
  /** Rock as the cars feel it. */
  readonly solid: Solid;
  readonly metal: Material;
  /** The same for things drawn in many copies. One material for both kinds would be set up again at every change. */
  readonly metalMany: Material;
  readonly rockMat: Material;
  readonly water;
  readonly planar: PlanarReflection;
  readonly props: Props;
  readonly scenery: Scenery;
  /** Desert only. */
  readonly tumbleweeds: Tumbleweeds | null = null;
  private cliffs: Group | null = null;
  private readonly lods: { lod: LOD; base: number[] }[] = [];

  constructor(readonly def: MapDef) {
    applyTheme(def);
    const { scene } = this, track = (this.track = new Track(def)), terrain = (this.terrain = new Terrain(track));
    U.uLap.value = track.length;
    this.rocks = placeRocks(track);
    this.sun = new DirectionalLight(SUN_COLOR, def.theme.sunIntensity);
    this.shadows = new SunShadows(this.sun);
    this.metal = surface('car'); this.metalMany = surface('car'); this.rockMat = surface('rock');
    const rockMany = surface('rock');
    scene.add(createSky(), terrain.build(surface('ground')));
    const solids = [];
    if (def.cliffL || def.cliffR) {
      const cliffs = new Cliffs(track, terrain);
      this.cliffs = cliffs.build(this.rockMat);
      this.casters.push(this.cliffs);
      solids.push(...cliffs.solids);
    }
    if (def.biome === 0 || def.biome === 1) {
      const hills = def.biome ? buildPeaks(track, this.rockMat) : buildMesas(track, this.rockMat);
      this.casters.push(hills);
      for (const h of hills.children) solids.push({ geometry: (h as Mesh).geometry, x: 0, z: 0 });
    }
    this.solid = new Solid(terrain, solids);
    const leaves = surface('leaf', { vertPos: SWAY });
    this.scenery = buildScenery(track, terrain, solids.length ? this.solid : null, leaves, this.metal, this.metalMany);
    if (def.biome >= 2) scene.add(buildHills(track, surface('leaf', { vertPos: SWAY })));
    if (this.scenery.casters.length) this.casters.push(this.scenery.group);
    else scene.add(this.scenery.group);
    if (this.casters.length) scene.add(...this.casters);
    this.props = buildProps(track, terrain, this.rocks, rockMany, this.metal, this.metalMany, leaves);
    if (def.biome === 0) { this.tumbleweeds = new Tumbleweeds(this.metalMany, terrain); scene.add(this.tumbleweeds.mesh); }
    this.water = buildWater(track, terrain);
    scene.add(this.props.group, this.water);
    this.planar = new PlanarReflection(track.water.map((w) => new Sphere(track.at(w.s, w.lat).setY(0), w.halfLen * 1.3)));
    this.planar.skip.push(this.water, ...this.props.debris);
    scene.add(this.sun, this.sun.target);
    scene.traverse((o) => {
      if (o instanceof LOD) { o.autoUpdate = false; this.lods.push({ lod: o, base: o.levels.map((l) => l.distance) }); }
    });
    scene.traverse((o) => { if (o instanceof InstancedMesh) o.customDepthMaterial = CROWD_DEPTH; });
    scene.updateMatrixWorld();
    // Nearly everything stands still: only cars and the sun update their own matrices.
    scene.matrixWorldAutoUpdate = false;
  }

  /** Things cars bump into, besides cliffs. */
  get obstacles() { return [...this.rocks, ...this.props.posts, ...this.scenery.posts]; }

  configure(p: Preset) {
    setLite(p.lite);
    this.lite = p.lite;
    for (const b of this.props.boulders) b.mesh.geometry = p.lite ? b.light : b.full;
    this.props.debris.forEach((m, i) => { m.count = Math.round(this.props.debrisCounts[i] * p.debris); });
    // The baked sun map already holds the shadows of cliffs and trees; phones skip drawing them twice.
    this.cliffs?.traverse((o) => { o.castShadow = !p.lite; });
    for (const t of this.scenery.patches) { t.mesh.castShadow = !p.lite; if (t.far) t.mesh.count = Math.ceil(t.count * (p.lite ? 0.35 + p.debris * 0.5 : p.debris * 0.4 + 0.6)); }
    // Phones: only cars and boulders cast moving-camera shadows.
    for (const o of this.props.group.children) if (!this.props.boulders.some((b) => b.mesh === o) && !this.props.debris.includes(o as InstancedMesh)) o.castShadow = !p.lite;
    for (const c of this.scenery.crowd) c.visible = !p.lite || p.lod >= 0.7;
    for (const f of this.scenery.furniture) f.castShadow = !p.lite;
    this.reach = p.lite ? 130 + 170 * p.lod : Infinity;
    this.near = p.lite ? (p.lod < 0.7 ? -1 : 38 * p.lod) : 70 * p.lod;
    this.herd?.dispose(); this.herd = null;
    const { props, scenery } = this, many = [...scenery.patches.map((t) => t.mesh), ...scenery.furniture, ...props.group.children.filter((o) => o instanceof InstancedMesh)];
    for (const m of many) m.visible = !p.lite;
    if (p.lite) {
      const list: Source[] = [], plants = Math.min(this.reach + 60, this.def.biome === 2 ? 190 : 1e3), same = (mesh: InstancedMesh, near: number, reach: number) => list.push({ mesh, full: mesh.geometry, light: mesh.geometry, near, reach });
      for (const t of scenery.patches) list.push({ mesh: t.mesh, full: t.full, light: t.light, near: t.far ? -1 : this.near, reach: plants });
      for (const f of scenery.furniture) same(f, -1, this.reach);
      for (const o of props.group.children) if (o instanceof InstancedMesh && o.count) { const small = props.debris.includes(o), thin = o.userData.light as BufferGeometry | undefined; if (thin) list.push({ mesh: o, full: o.geometry, light: thin, near: 26, reach: this.reach * 0.35 }); else same(o, o.castShadow ? 60 : -1, small ? this.reach * 0.35 : this.reach); }
      this.herd = new Herd(list);
      this.scene.add(this.herd.group);
    }
    this.scale = p.lod;
    for (const { lod, base } of this.lods) lod.levels.forEach((l, i) => { l.distance = base[i] * p.lod; });
    this.tick = 0;
  }

  /** LODs follow the main camera only, so shadows and reflections use the same meshes. */
  updateLods(camera: Camera) {
    this.herd?.update(camera);
    // At 60 m/s this is a step of a few metres: far too little to see.
    if (this.tick++ % 5) return;
    const eye = camera.position;
    this.terrain.arrange(eye.x, eye.z, this.scale);
    for (const { lod } of this.lods) if (lod.visible) lod.update(camera);
    if (this.lite) { for (const c of this.scenery.crowd) c.visible = this.scale >= 0.7 && c.position.distanceTo(eye) < this.reach + 40; return; }
    for (const o of this.props.group.children) {
      const s = o instanceof InstancedMesh ? o.boundingSphere : null;
      if (s) o.visible = s.center.distanceTo(camera.position) - s.radius < (this.props.debris.includes(o as InstancedMesh) ? this.reach * 0.35 : this.reach);
    }
    for (const f of this.scenery.furniture) f.visible = f.boundingSphere!.center.distanceTo(camera.position) - f.boundingSphere!.radius < this.reach;
    for (const { mesh, full, light } of this.scenery.patches) {
      const s = mesh.boundingSphere!, d = s.center.distanceTo(camera.position) - s.radius;
      mesh.geometry = d < this.near ? full : light;
      mesh.visible = d < 1200;
    }
  }
  herd: Herd | null = null;
  private scale = 1;
  private lite = false;
  private near = 70;
  private tick = 0;
  private reach = Infinity;

  dispose() {
    this.herd?.dispose(); this.herd = null;
    const mats = new Set<Material>();
    this.scene.traverse((o) => {
      if (o instanceof LOD) for (const l of o.levels) (l.object as Mesh).geometry.dispose();
      if (o instanceof InstancedMesh) o.dispose();
      if (o instanceof Mesh) { o.geometry.dispose(); for (const m of [o.material].flat() as Material[]) mats.add(m); }
    });
    for (const p of this.scenery.patches) { p.full.dispose(); p.light.dispose(); }
    for (const b of this.props.boulders) { b.full.dispose(); b.light.dispose(); }
    for (const m of this.props.debris) (m.userData.light as BufferGeometry | undefined)?.dispose();
    for (const m of mats) m.dispose();
    this.sun.dispose(); this.planar.dispose(); this.scene.clear();
  }
}

/** Leaves move with the wind, each plant in its own time. */
const SWAY = /* glsl */ `
  float swA = uTime * 1.5;
  #ifdef USE_INSTANCING
    swA += instanceMatrix[3].x * 0.31 + instanceMatrix[3].z * 0.17;
  #endif
  transformed.xz += vec2(sin(swA + position.y * 0.5), cos(swA * 0.83 + position.x)) * aMat.x * 0.045 * max(position.y, 0.0) * 0.35;`;
