/** What a player can choose for the car. The rust stays whatever the paint. */
export interface Swatch { name: string; color: number }
export const PAINTS: readonly Swatch[] = [
  { name: 'Teal', color: 0x1b8f8a }, { name: 'Red', color: 0xb02a1e }, { name: 'Orange', color: 0xd2691a }, { name: 'Yellow', color: 0xd6a616 }, { name: 'Green', color: 0x3f7d2c },
  { name: 'Blue', color: 0x2157a8 }, { name: 'Purple', color: 0x6a3a9a }, { name: 'Pink', color: 0xc94f86 }, { name: 'White', color: 0xcfc9ba }, { name: 'Black', color: 0x26272b },
];
export const FLAGS: readonly Swatch[] = [
  { name: 'Red', color: 0xd9230f }, { name: 'Orange', color: 0xf07a12 }, { name: 'Yellow', color: 0xf2c414 }, { name: 'Green', color: 0x2f9e3a }, { name: 'Mint', color: 0x35c9a8 },
  { name: 'Blue', color: 0x1f63d6 }, { name: 'Purple', color: 0x8a3fd1 }, { name: 'Pink', color: 0xee5aa0 }, { name: 'White', color: 0xf1ece0 }, { name: 'Black', color: 0x1d1d22 },
];
export const css = (c: number) => '#' + c.toString(16).padStart(6, '0');
export const pick = (n: unknown, list: readonly Swatch[]) => (typeof n === 'number' && Number.isInteger(n) && n >= 0 && n < list.length ? n : 0);

/** Flags nobody has taken yet, for the computer drivers. */
export function freeFlags(taken: readonly number[], count: number): number[] {
  const order = [5, 2, 3, 6, 1, 8, 7, 4, 9, 0], free = order.filter((f) => !taken.includes(f));
  return Array.from({ length: count }, (_, i) => free[i % free.length]);
}
