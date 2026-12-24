import type { SurfaceModule } from './materials';

/**
 * 6. Subsurface scattering, the cheap way: thin cloth lets the sun through. Light that arrives on the far
 * side is added again on the near side, tinted by the dye and strongest when looking towards the sun.
 * (The cloth simulation itself lives with the flag in vehicles/view.ts, because it is always on.)
 */
export const sssModule: SurfaceModule = {
  slots: {
    final: {
      flag: /* glsl */ `
        if (uTSss > 0.5) {
          vec3 V = wView, L = uSunDir;
          float behind = max(-dot(wNor, L), 0.0);
          // Bend the light a little around the weave, so glow does not stop at grazing angles.
          float through = pow(clamp(dot(V, -normalize(L + wNor * 0.35)), 0.0, 1.0), 3.0);
          float folds = 0.62 + 0.38 * smoothstep(-0.2, 0.6, sin(vCloth.x * 23.0 + vCloth.y * 5.0 - uTime * 11.0));
          float weave = 0.86 + 0.14 * cos(vCloth.x * 330.0) * cos(vCloth.y * 200.0) * smoothstep(9.0, 3.0, viewDist);
          // How much sun reaches the cloth at all: cliffs and other cars still shade it.
          float open = 1.0;
          if (uTShadow > 0.5) open = farShadow(vWPos);
          vec3 dye = pow(max(base, vec3(0.0)), vec3(0.72)) * vec3(1.55, 0.72, 0.42);
          outgoingLight += dye * uSunColor * open * folds * weave * (behind * 0.10 + through * 0.24);
        }`,
    },
  },
};
