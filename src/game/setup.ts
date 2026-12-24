import { MAPS, type MapId } from '../world/maps';
import type { CarSpec } from '../vehicles/cars';
import type { Skill } from './ai';

/** Starting grid, two by two. Slot 0 is the front. */
export const gridSlot = (slot: number): { s: number; lat: number } => ({ s: -9 - slot * 7.5, lat: slot % 2 ? 3.4 : -3.4 });
export const MAX_CARS = 8;

export interface Rules { map: MapId; laps: number; /** km/h without nitro */ top: number; rivals: number; /** Cubes with items on the road. */ items: boolean }
export const RULES: Rules = { map: 'canyon', laps: 3, top: 190, rivals: 5, items: true };
export const LAP_CHOICES = [1, 2, 3, 5, 8, 12], TOP_CHOICES = [120, 160, 190, 240, 300], RIVAL_CHOICES = [0, 2, 3, 5];
/** Rules can come from storage or another player: take only what is on offer. */
export function safeRules(r: unknown): Rules {
  const o = (r && typeof r === 'object' ? r : {}) as Partial<Record<keyof Rules, unknown>>, from = (v: unknown, list: number[], d: number) => (list.includes(v as number) ? (v as number) : d);
  return { map: MAPS.some((m) => m.id === o.map) ? (o.map as MapId) : RULES.map, laps: from(o.laps, LAP_CHOICES, RULES.laps), top: from(o.top, TOP_CHOICES, RULES.top), rivals: from(o.rivals, RIVAL_CHOICES, RULES.rivals), items: o.items !== false };
}

/** One car in a race, as this machine sees it. Index 0 is always the person at this machine. */
export interface Racer { id: string; kind: 'me' | 'ai' | 'net'; name: string; spec: CarSpec; paint?: number; flag: number; slot: number; skill?: number }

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
