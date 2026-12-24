import type { Skill } from './ai';

/** Starting grid, two by two. The player is index 0 and starts sixth. */
export function gridSlot(index: number): { s: number; lat: number } {
  const slot = index === 0 ? 5 : index - 1;
  return { s: -9 - slot * 7.5, lat: slot % 2 ? 3.4 : -3.4 };
}

export const RIVAL_SKILLS: Skill[] = [
  { pace: 0.985, grip: 0.97, bold: 0.8, seed: 1 },
  { pace: 0.975, grip: 0.99, bold: 0.6, seed: 2 },
  { pace: 0.950, grip: 0.94, bold: 0.3, seed: 3 },
  { pace: 0.995, grip: 0.92, bold: 0.9, seed: 4 },
  { pace: 0.935, grip: 0.92, bold: 0.4, seed: 5 },
];
/** Used when the car drives itself: demo mode, menu background and after the finish. */
export const PLAYER_AUTO: Skill = { pace: 1, grip: 1, bold: 0.8, seed: 9 };

/** Engine strength for a rival: base pace, nudged by the gap to the player so the pack stays in reach. */
export function rivalPower(pace: number, gapAhead: number): number {
  const g = Math.max(-1, Math.min(1, gapAhead / 130));
  return pace * (1 - (g > 0 ? 0.08 : 0.11) * g);
}
