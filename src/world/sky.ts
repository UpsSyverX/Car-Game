import { BackSide, Mesh, ShaderMaterial, SphereGeometry, type IUniform } from 'three';
import { COMMON_GLSL, commonUniforms } from '../gfx/tech';

/** Sky colour as a function of direction. Fog, water and the environment map all reuse it. */
export const SKY_GLSL = /* glsl */ `
vec3 skyGradient(vec3 d) {
  float h = clamp(d.y, 0.0, 1.0), s = max(dot(d, uSunDir), 0.0);
  float flat2 = max(dot(normalize(d.xz + 1e-5), normalize(uSunDir.xz)), 0.0);
  vec3 zenith = vec3(0.13, 0.235, 0.43), mid = vec3(0.46, 0.45, 0.47), low = vec3(0.98, 0.60, 0.34);
  vec3 c = mix(low, mid, smoothstep(0.0, 0.26, h));
  c = mix(c, zenith, smoothstep(0.12, 0.8, h));
  c += vec3(1.0, 0.45, 0.14) * pow(flat2, 5.0) * exp(-h * 5.5) * 0.75;
  c += vec3(1.0, 0.62, 0.3) * (pow(s, 24.0) * 0.55 + pow(s, 180.0) * 1.1);
  return c;
}
vec3 skyFlat(vec3 d) {
  // Hard bands, like cut paper.
  float h = d.y;
  vec3 c = vec3(0.98, 0.68, 0.40);
  c = mix(c, vec3(0.93, 0.76, 0.56), step(0.09, h));
  c = mix(c, vec3(0.70, 0.76, 0.72), step(0.2, h));
  c = mix(c, vec3(0.42, 0.66, 0.76), step(0.36, h));
  return c;
}
`;

export const SKY_HOOK: { pars: string; clouds: string; final: string; uniforms: Record<string, IUniform> } = { pars: '', clouds: '', final: '', uniforms: {} };

export function createSky(): Mesh {
  const mat = new ShaderMaterial({
    side: BackSide, depthWrite: false, depthTest: true,
    uniforms: { ...commonUniforms(), ...SKY_HOOK.uniforms },
    vertexShader: /* glsl */ `
      varying vec3 vDir;
      void main() {
        vDir = position;
        gl_Position = projectionMatrix * vec4(mat3(viewMatrix) * position, 1.0);
        gl_Position.z = gl_Position.w * 0.999999;
      }`,
    fragmentShader: /* glsl */ `
      ${COMMON_GLSL} ${SKY_GLSL} ${SKY_HOOK.pars}
      varying vec3 vDir;
      void main() {
        vec3 d = normalize(vDir);
        float s = dot(d, uSunDir);
        vec3 c = skyFlat(d);
        if (uTNoise > 0.5) { c = skyGradient(d); ${SKY_HOOK.clouds} }
        float disc = smoothstep(0.99925, 0.99945, s);
        // Without bloom the sun is a plain disc; with it, it is far brighter than white.
        c = mix(c, uTBloom > 0.5 ? vec3(190.0, 92.0, 30.0) : uTNoise > 0.5 ? vec3(1.8, 1.6, 1.25) : vec3(1.0, 0.93, 0.7), disc);
        ${SKY_HOOK.final}
        gl_FragColor = vec4(c, 1.0);
      }`,
  });
  const m = new Mesh(new SphereGeometry(100, 48, 24), mat);
  m.frustumCulled = false;
  m.renderOrder = 10;
  return m;
}
