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

const el = (14 * Math.PI) / 180, az = (-10 * Math.PI) / 180;
/** Direction towards the sun: low, just right of the start straight. */
export const SUN_DIR = new Vector3(Math.sin(az) * Math.cos(el), Math.sin(el), Math.cos(az) * Math.cos(el));
export const SUN_COLOR = new Color(1.0, 0.68, 0.38);
export const SUN_INTENSITY = 8.5;

const u = <T>(value: T): IUniform<T> => ({ value });

/** Uniform objects shared by reference between every material and pass. */
export const U = {
  uTime: u(0),
  uSunDir: u(SUN_DIR),
  uSunColor: u(new Color().copy(SUN_COLOR).multiplyScalar(SUN_INTENSITY)),
  uRes: u(new Vector2(1, 1)),
  uDepth: u<Texture | null>(null),
  uInvViewProj: u(new Matrix4()),
  uNear: u(0.2),
  uFar: u(4000),
  /** 1 while rendering the mirrored view. */
  uMirror: u(0),
  /** 1 when the preset draws straight into one target: surfaces add their own fog, particles use the depth buffer. */
  uDirect: u(0),
  // Technique switches.
  uTNoise: u(0), uTNormal: u(0), uTRough: u(0), uTShadow: u(0), uTSss: u(0),
  uTPlanar: u(0), uTRim: u(0), uTFog: u(0), uTBloom: u(0), uTAces: u(0),
};
export type Uniforms = Record<string, IUniform>;

export function applyTech(t: TechState) {
  U.uTNoise.value = +t.noise; U.uTNormal.value = +t.normal; U.uTRough.value = +t.rough;
  U.uTShadow.value = +t.shadow; U.uTSss.value = +t.sss; U.uTPlanar.value = +t.planar;
  U.uTRim.value = +t.rim; U.uTFog.value = +t.fog; U.uTBloom.value = +t.bloom; U.uTAces.value = +t.aces;
}

export const COMMON_GLSL = /* glsl */ `
uniform float uTime, uMirror, uDirect;
uniform float uTNoise, uTNormal, uTRough, uTShadow, uTSss, uTPlanar, uTRim, uTFog, uTBloom, uTAces;
uniform vec3 uSunDir, uSunColor;
`;
export const commonUniforms = (): Uniforms => ({
  uTime: U.uTime, uMirror: U.uMirror, uDirect: U.uDirect, uSunDir: U.uSunDir, uSunColor: U.uSunColor,
  uTNoise: U.uTNoise, uTNormal: U.uTNormal, uTRough: U.uTRough, uTShadow: U.uTShadow, uTSss: U.uTSss,
  uTPlanar: U.uTPlanar, uTRim: U.uTRim, uTFog: U.uTFog, uTBloom: U.uTBloom, uTAces: U.uTAces,
});
