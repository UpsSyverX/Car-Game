import type { MapDef } from '../world/maps';
import { Color, Matrix4, Vector2, Vector3, type IUniform, type Texture } from 'three';

/** The eleven techniques, in the order they were built and are shown in demo mode. */
export const TECHS = [
  { id: 'noise', name: 'Procedural noise' },
  { id: 'normal', name: 'Normal mapping' },
  { id: 'rough', name: 'Roughness maps' },
  { id: 'ao', name: 'Ambient occlusion' },
  { id: 'shadow', name: 'Soft shadows' },
  { id: 'sss', name: 'Subsurface scattering' },
  { id: 'planar', name: 'Planar reflection' },
  { id: 'rim', name: 'Fresnel rim light' },
  { id: 'fog', name: 'Volumetric fog' },
  { id: 'bloom', name: 'Emissive bloom' },
  { id: 'aces', name: 'ACES tone mapping' },
] as const;
export type TechId = (typeof TECHS)[number]['id'];
export type TechState = Record<TechId, boolean>;
export const techState = (on: boolean) => Object.fromEntries(TECHS.map((t) => [t.id, on])) as TechState;

/** Direction towards the sun. Changed in place when a map is loaded, so everyone may keep a reference. */
export const SUN_DIR = new Vector3(0, 0.3, 1).normalize();
export const SUN_COLOR = new Color(1, 0.7, 0.4);

const u = <T>(value: T): IUniform<T> => ({ value });

/** Uniform objects shared by reference between every material and pass. */
export const U = {
  uTime: u(0),
  uSunDir: u(SUN_DIR),
  uSunColor: u(new Color()),
  uRes: u(new Vector2(1, 1)),
  uDepth: u<Texture | null>(null),
  uInvViewProj: u(new Matrix4()),
  uNear: u(0.2),
  uFar: u(4000),
  /** 1 while rendering the mirrored view. */
  uMirror: u(0),
  /** 1 when the preset draws straight into one target: surfaces add their own fog, particles use the depth buffer. */
  uDirect: u(0),
  /** Lap length, for markings that repeat along the road. */
  uLap: u(1),
  // Set by the map's theme.
  uZenith: u(new Vector3()), uMid: u(new Vector3()), uLow: u(new Vector3()), uGlow: u(new Vector3()),
  uFog: u(new Vector3()), uFogLight: u(new Vector3()), uFogTint: u(new Vector3()),
  uWall: u(new Vector3()), uWallShade: u(new Vector3()), uFloor: u(new Vector3()),
  uDust: u([new Vector3(), new Vector3()]), uRut: u(new Vector3()), uCloud: u(0.6), uExposure: u(1.7),
  // Technique switches.
  uTNoise: u(0), uTNormal: u(0), uTRough: u(0), uTShadow: u(0), uTSss: u(0),
  uTPlanar: u(0), uTRim: u(0), uTFog: u(0), uTBloom: u(0), uTAces: u(0),
};
/** 0 desert, 1 snow, 2 jungle, 3 circuit: compiled into the shaders of the map being built. */
export let BIOME = 0;
export function applyTheme(m: MapDef) {
  const t = m.theme, el = (t.sunElevation * Math.PI) / 180, az = (t.sunAzimuth * Math.PI) / 180;
  BIOME = m.biome;
  SUN_DIR.set(Math.sin(az) * Math.cos(el), Math.sin(el), Math.cos(az) * Math.cos(el));
  SUN_COLOR.setRGB(...t.sun);
  U.uSunColor.value.copy(SUN_COLOR).multiplyScalar(t.sunIntensity);
  U.uZenith.value.set(...t.zenith); U.uMid.value.set(...t.mid); U.uLow.value.set(...t.low); U.uGlow.value.set(...t.glow);
  U.uFog.value.set(...t.fog); U.uFogLight.value.set(...t.fogLight); U.uFogTint.value.set(...t.fogTint);
  U.uWall.value.set(...t.wall); U.uWallShade.value.set(...t.wallShade); U.uFloor.value.set(...t.floor);
  U.uDust.value[0].set(...t.dust[0]); U.uDust.value[1].set(...t.dust[1]); U.uRut.value.set(...t.rut);
  U.uCloud.value = t.cloud; U.uExposure.value = t.exposure;
}
export type Uniforms = Record<string, IUniform>;

export function applyTech(t: TechState) {
  U.uTNoise.value = +t.noise; U.uTNormal.value = +t.normal; U.uTRough.value = +t.rough;
  U.uTShadow.value = +t.shadow; U.uTSss.value = +t.sss; U.uTPlanar.value = +t.planar;
  U.uTRim.value = +t.rim; U.uTFog.value = +t.fog; U.uTBloom.value = +t.bloom; U.uTAces.value = +t.aces;
}

export const COMMON_GLSL = /* glsl */ `
uniform float uTime, uMirror, uDirect;
uniform float uTNoise, uTNormal, uTRough, uTShadow, uTSss, uTPlanar, uTRim, uTFog, uTBloom, uTAces;
uniform vec3 uSunDir, uSunColor, uZenith, uMid, uLow, uGlow, uFog, uFogLight, uFogTint, uWall, uWallShade, uFloor, uDust[2], uRut;
uniform float uCloud, uExposure, uLap;
`;
export const commonUniforms = (): Uniforms => ({
  uTime: U.uTime, uMirror: U.uMirror, uDirect: U.uDirect, uSunDir: U.uSunDir, uSunColor: U.uSunColor,
  uTNoise: U.uTNoise, uTNormal: U.uTNormal, uTRough: U.uTRough, uTShadow: U.uTShadow, uTSss: U.uTSss,
  uZenith: U.uZenith, uMid: U.uMid, uLow: U.uLow, uGlow: U.uGlow, uFog: U.uFog, uFogLight: U.uFogLight, uFogTint: U.uFogTint,
  uWall: U.uWall, uWallShade: U.uWallShade, uFloor: U.uFloor, uDust: U.uDust, uRut: U.uRut, uCloud: U.uCloud, uExposure: U.uExposure, uLap: U.uLap,
  uTPlanar: U.uTPlanar, uTRim: U.uTRim, uTFog: U.uTFog, uTBloom: U.uTBloom, uTAces: U.uTAces,
});
