import { BackSide, Color, DoubleSide, FrontSide, MeshStandardMaterial, type IUniform } from 'three';
import { COMMON_GLSL, commonUniforms } from './tech';

/**
 * Surface materials. The flat, toon-lit base lives here; every technique module adds GLSL at a named
 * slot and guards it with its own switch uniform, so toggles never recompile a shader.
 */
export type Kind = 'ground' | 'rock' | 'car' | 'flag';
type Slot = 'albedo' | 'normal' | 'rough' | 'light' | 'final';
export interface SurfaceModule {
  uniforms?: Record<string, IUniform>;
  /** Functions and declarations. */
  pars?: string;
  slots?: Partial<Record<Slot, string | Partial<Record<Kind, string>>>>;
  /** Raw chunk replacement in the three.js fragment shader. */
  patch?: (fragment: string) => string;
}
export const MODULES: SurfaceModule[] = [];

const slot = (s: Slot, k: Kind) =>
  MODULES.map((m) => {
    const v = m.slots?.[s];
    return typeof v === 'string' ? v : (v?.[k] ?? '');
  }).join('\n');

const FLAT: Record<Kind, string> = {
  // The flat look still has to show where the road is.
  ground: `base = mix(vec3(0.80, 0.42, 0.20), vec3(0.92, 0.58, 0.31), step(abs(vTrack.x), 8.0));
    if (vWPos.y < 0.12) base = vec3(0.62, 0.32, 0.17);`,
  rock: `base = vec3(0.70, 0.235, 0.115);`,
  car: `base = vColor.rgb; metal = vMat.x; rough = vMat.y; rust = vMat.z; glow = vMat.w;`,
  flag: `base = vec3(0.72, 0.035, 0.02);`,
};

const ALL: MeshStandardMaterial[] = [];
/** Short shader variants for phones. This is the one switch that recompiles, and only the quality preset uses it. */
export function setLite(on: boolean) {
  for (const m of ALL) {
    if ('LITE' in m.defines! === on) continue;
    if (on) m.defines!.LITE = ''; else delete m.defines!.LITE;
    m.needsUpdate = true;
  }
}
export interface SurfaceOptions { vertPars?: string; vertPos?: string; vertNormal?: string; fragPars?: string; discardIf?: string; uniforms?: Record<string, IUniform> }

export function surface(kind: Kind, opt: SurfaceOptions = {}): MeshStandardMaterial {
  const mat = new MeshStandardMaterial({ color: new Color(1, 1, 1), vertexColors: kind === 'car', side: kind === 'flag' || kind === 'rock' ? DoubleSide : FrontSide });
  // Cliff faces fold over themselves in places; drawing both sides closes the slits. Shadows still use one side.
  if (kind === 'rock') mat.shadowSide = BackSide;
  const attrs = kind === 'ground' ? 'attribute vec2 aTrack; varying vec2 vTrack;' : kind === 'car' ? 'attribute vec4 aMat; varying vec4 vMat;' : kind === 'rock' ? 'attribute vec2 aFace; varying vec2 vFace;' : '';
  // Cars map their detail in their own space so it does not swim; the world maps in world space.
  const plain = kind === 'ground' || kind === 'rock';
  const local = kind === 'car' || kind === 'flag';
  mat.onBeforeCompile = (sh) => {
    Object.assign(sh.uniforms, commonUniforms(), ...MODULES.map((m) => m.uniforms ?? {}), opt.uniforms ?? {});
    sh.vertexShader = sh.vertexShader
      .replace('#include <common>', `#include <common>
        ${COMMON_GLSL}
        varying vec3 vWPos, vWNor, vSPos, vSNor; varying mat3 vToView;
        ${attrs} ${opt.vertPars ?? ''}`)
      .replace('#include <beginnormal_vertex>', `#include <beginnormal_vertex>\n${opt.vertNormal ?? ''}`)
      .replace('#include <begin_vertex>', `#include <begin_vertex>\n${opt.vertPos ?? ''}`)
      .replace('#include <shadowmap_vertex>', `
        mat4 sfModel = modelMatrix;
        #ifdef USE_INSTANCING
          sfModel = modelMatrix * instanceMatrix;
        #endif
        vWPos = (sfModel * vec4(transformed, 1.0)).xyz;
        vWNor = normalize(mat3(sfModel) * objectNormal);
        vSPos = ${local ? 'transformed' : 'vWPos'};
        vSNor = ${local ? 'objectNormal' : 'vWNor'};
        vToView = ${local ? 'mat3(viewMatrix) * mat3(sfModel)' : 'mat3(viewMatrix)'};
        ${kind === 'ground' ? 'vTrack = aTrack;' : kind === 'car' ? 'vMat = aMat;' : kind === 'rock' ? 'vFace = aFace * length(sfModel[0].xyz);' : ''}
        #include <shadowmap_vertex>`);

    let f = sh.fragmentShader;
    f = f.replace('#include <common>', `#include <common>
        ${COMMON_GLSL}
        varying vec3 vWPos, vWNor, vSPos, vSNor; varying mat3 vToView;
        ${kind === 'ground' ? 'varying vec2 vTrack;' : kind === 'car' ? 'varying vec4 vMat;' : kind === 'rock' ? 'varying vec2 vFace;' : ''}
        uniform vec3 uAmbient[6];
        ${opt.fragPars ?? ''}
        ${MODULES.map((m) => m.pars ?? '').join('\n')}
        // Three hard bands. Direct light is divided by its own maximum, so shadows land in the dark band.
        vec3 toonLight(vec3 alb, vec3 direct, vec3 n) {
          float k = dot(direct, vec3(1.0)) / max(dot(alb * uSunColor, vec3(0.31831)), 1e-4);
          float band = 0.34 * step(0.1, k) + 0.26 * step(0.45, k);
          vec3 sky = mix(vec3(0.46, 0.33, 0.34), vec3(0.50, 0.50, 0.62), step(0.2, n.y));
          return alb * (sky + band * vec3(1.55, 1.18, 0.82));
        }`)
      .replace('#include <map_fragment>', `
        vec3 sPos = vSPos, sNor = normalize(vSNor), base = vec3(1.0);
        float metal = 0.0, rough = 0.9, rust = 0.0, glow = 0.0, cavity = 1.0;
        float rustMask = 0.0, dirt = 0.0, wetness = 0.0, rutMask = 0.0, sandTop = 0.0, broad = 0.5; // written by noise, read by later slots
        float viewDist = length(vViewPosition);
        #ifdef LITE
          gDx = dFdx(sPos); gDy = dFdy(sPos);
        #endif
        ${opt.discardIf ? `if (${opt.discardIf}) discard;` : ''}
        ${FLAT[kind]}
        ${slot('albedo', kind)}
        diffuseColor.rgb = base;`)
      .replace('#include <color_fragment>', '')
      .replace('#include <roughnessmap_fragment>', `
        ${slot('rough', kind)}
        float roughnessFactor = uTRough > 0.5 ? clamp(rough, 0.04, 1.0) : 1.0;`)
      .replace('#include <metalnessmap_fragment>', 'float metalnessFactor = uTRough > 0.5 ? metal : 0.0;')
      .replace('#include <normal_fragment_maps>', `
        vec3 bent = sNor;
        ${slot('normal', kind)}
        normal = normalize(vToView * bent) * faceDirection;`)
      .replace('#include <lights_fragment_begin>', plain ? `
        #ifdef LITE
          // Matt surfaces: sun, shadow and sky light, without the highlight maths nobody would see on sand.
          float sunShadow = 1.0;
          // Rock keeps only the baked cliff shadows.
          #if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0 && ${kind === 'ground' ? 1 : 0}
            DirectionalLightShadow sunS = directionalLightShadows[0];
            sunShadow = receiveShadow ? getShadow(directionalShadowMap[0], sunS.shadowMapSize, sunS.shadowIntensity, sunS.shadowBias, sunS.shadowRadius, vDirectionalShadowCoord[0]) : 1.0;
          #endif
          vec3 aN = (vec4(normal, 0.0) * viewMatrix).xyz, aW = aN * aN;
          reflectedLight.directDiffuse = diffuseColor.rgb * RECIPROCAL_PI * uSunColor * max(dot(aN, uSunDir), 0.0) * sunShadow;
          reflectedLight.indirectDiffuse = diffuseColor.rgb * (uAmbient[aN.x > 0.0 ? 0 : 1] * aW.x + uAmbient[aN.y > 0.0 ? 2 : 3] * aW.y + uAmbient[aN.z > 0.0 ? 4 : 5] * aW.z);
        #else
          #include <lights_fragment_begin>
          #include <lights_fragment_maps>
          #include <lights_fragment_end>
        #endif` : '#include <lights_fragment_begin>')
      .replace('#include <lights_fragment_maps>\n\t#include <lights_fragment_end>', plain ? slot('light', kind) : `#include <lights_fragment_maps>\n#include <lights_fragment_end>\n${slot('light', kind)}`)
      .replace('#include <opaque_fragment>', `
        vec3 wNor = normalize((vec4(normal, 0.0) * viewMatrix).xyz);
        vec3 wView = normalize(cameraPosition - vWPos);
        if (uTRough < 0.5) outgoingLight = toonLight(base, reflectedLight.directDiffuse, wNor);
        if (glow > 0.0) outgoingLight = mix(outgoingLight, base * (uTBloom > 0.5 ? 10.0 : 1.0), clamp(glow, 0.0, 1.0));
        ${slot('final', kind)}
        #include <opaque_fragment>`)
      .replace('#include <tonemapping_fragment>', '')
      .replace('#include <colorspace_fragment>', '');
    for (const m of MODULES) if (m.patch) f = m.patch(f);
    sh.fragmentShader = f;
  };
  mat.customProgramCacheKey = () => kind + MODULES.length + (opt.vertPos ?? '');
  ALL.push(mat);
  return mat;
}
