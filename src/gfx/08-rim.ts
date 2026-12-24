import type { SurfaceModule } from './materials';

/**
 * 8. Fresnel rim light. Surfaces seen edge-on pick up a warm line of sunset light, which lifts the cars off
 * the red background. Strongest on the side facing the sun, faint in full shade.
 */
export const rimModule: SurfaceModule = {
  slots: {
    final: {
      car: /* glsl */ `
        if (uTRim > 0.5) {
          // Geometry normal plus a little of the bumped one: a clean line that still breaks up on dents.
          vec3 gN = normalize(mix(normalize(vWNor), wNor, 0.35));
          float edge = pow(1.0 - clamp(dot(gN, wView), 0.0, 1.0), 2.3);
          float sunSide = smoothstep(-0.35, 0.75, dot(gN, uSunDir)), up = 0.55 + 0.45 * gN.y;
          float open = 0.4;
          if (uTShadow < 0.5 || farShadow(vWPos) > 0.5) open = 1.0;
          float mass = smoothstep(0.1, 0.5, sNor.y * 0.5 + 0.6);
          outgoingLight += uSunColor * vec3(0.118, 0.097, 0.083) * edge * (0.42 + 2.1 * sunSide) * up * open * mass * (rough > 0.9 ? 0.45 : 1.0);
        }`,
    },
  },
};
