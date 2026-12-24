import { ITEMS, type Item } from '../game/items';
import { el } from './dom';

const INK = 'stroke="#14102e" stroke-width="3.2" stroke-linejoin="round" stroke-linecap="round"';
const ART: Record<'turbo' | 'star', string> = {
  turbo: `<g ${INK} transform="rotate(40 32 32)"><path d="M23 44l-9 9V39l9-8zM41 44l9 9V39l-9-8z" fill="#ff2d3d"/><path d="M26 49h12l-6 13z" fill="#ffc400"/><path d="M32 4c9 8 11 18 11 27v17H21V31c0-9 2-19 11-27z" fill="#fff"/><path d="M32 4c5 4 7.600 9 9.200 14H22.800C24.400 13 27 8 32 4z" fill="#ff2d3d"/><circle cx="32" cy="29" r="5.500" fill="#37b6ff"/></g>`,
  star: `<defs><linearGradient id="it-s" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#ff4d6d"/><stop offset=".3" stop-color="#ffd21f"/><stop offset=".6" stop-color="#4be08a"/><stop offset="1" stop-color="#4d8dff"/></linearGradient></defs><path d="M32 5l8.200 17.300 18.900 2.500-13.800 13.200 3.400 18.800L32 47.700l-16.700 9.100 3.400-18.800L4.900 24.800l18.900-2.500z" fill="url(#it-s)" ${INK}/>`,
};
const EYES = (y: number, gap: number, r = 4.6) => [-1, 1].map((k) => `<circle cx="${32 + k * gap}" cy="${y}" r="${r}" fill="#fff" stroke="#14102e" stroke-width="2"/><circle cx="${32 + k * gap}" cy="${y + 0.6}" r="${r * 0.48}" fill="#14102e"/>`).join('');
interface Toy { trap: [name: string, art: string, cry: string]; ball: [name: string, art: string, cry: string] }
/** Per map: desert, snow, swamp, circuit. */
export const TOYS: Toy[] = [
  { trap: ['Cactus', `<g ${INK}><path d="M22 47V20a10 10 0 0 1 20 0v27z" fill="#35b04a"/><path d="M22 40h-7a6 6 0 0 1-6-6v-6a4 4 0 0 1 8 0v4h5zM42 36h5v-9a4 4 0 0 1 8 0v11a6 6 0 0 1-6 6h-7z" fill="#35b04a"/><path d="M17 46h30l-4 14H21z" fill="#f07a3c"/></g><circle cx="32" cy="9" r="5" fill="#ff5fa2" stroke="#14102e" stroke-width="2.4"/>${EYES(24, 5)}<path d="M28 34q4 3 8 0" fill="none" stroke="#14102e" stroke-width="2.4" stroke-linecap="round"/>`, 'Ouch!'],
    ball: ['Hay ball', `<circle cx="32" cy="32" r="25" fill="#f0c04a" ${INK}/><g fill="none" stroke="#a8691a" stroke-width="3" stroke-linecap="round"><path d="M9 26c14-9 32-9 46 0M10 41c14 8 30 8 44 0M25 8c-8 15-8 33 1 48M42 9c8 15 7 32-2 46M14 15c12 6 28 21 35 35M50 15C38 21 22 36 15 49"/></g><path d="M8 14l5 5M56 12l-5 6M7 51l6-5M57 52l-6-5" ${INK}/>`, 'Hey, hay!'] },
  { trap: ['Snowman', `<g ${INK}><circle cx="32" cy="46" r="15" fill="#f4faff"/><circle cx="32" cy="26" r="11.500" fill="#f4faff"/><path d="M23 35c5 3 13 3 18 0l1 5c-6 3-14 3-20 0z" fill="#e8283c"/><path d="M19 15h26M24 15V4h16v11z" fill="#2b2b3a"/><path d="M32 26l14 3-14 3z" fill="#ff7a14"/></g>${EYES(22, 5, 3.4)}<circle cx="32" cy="46" r="1.900" fill="#14102e"/><circle cx="32" cy="53" r="1.900" fill="#14102e"/>`, 'Brrr!'],
    ball: ['Snowball', `<path d="M32 7c9-1 17 4 21 11 5 8 5 19 0 27-5 7-13 12-22 12-10 0-18-5-22-13-4-7-4-18 1-25C15 12 23 7 32 7z" fill="#f6fbff" ${INK}/><g fill="none" stroke="#9fc8ea" stroke-width="3.400" stroke-linecap="round"><path d="M19 22c3-5 8-7 13-7M44 38c-2 6-8 10-14 10M22 36c1 3 3 5 6 6M42 22c2 2 3 4 3 6"/></g>`, 'Splat!'] },
  { trap: ['Frog', `<g ${INK}><path d="M8 50c-3-8 2-14 8-15h32c6 1 11 7 8 15-2 6-46 6-48 0z" fill="#3f9c22"/><ellipse cx="32" cy="37" rx="21" ry="17" fill="#5ac42e"/><circle cx="21" cy="18" r="9" fill="#5ac42e"/><circle cx="43" cy="18" r="9" fill="#5ac42e"/><path d="M15 36q17 12 34 0" fill="none"/></g>${EYES(18, 11, 5.4)}`, 'Ribbit!'],
    ball: ['Coconut', `<circle cx="32" cy="32" r="25" fill="#8a5228" ${INK}/><g fill="none" stroke="#c08a50" stroke-width="2.600" stroke-linecap="round"><path d="M14 22l5 3M18 14l3 5M50 22l-5 3M46 14l-3 5M13 42l5-2M51 42l-5-2M22 51l3-5M42 51l-3-5"/></g><circle cx="25" cy="28" r="4.500" fill="#24120a"/><circle cx="39" cy="28" r="4.500" fill="#24120a"/><circle cx="32" cy="39" r="4.500" fill="#24120a"/>`, 'Bonk!'] },
  { trap: ['Traffic cone', `<g ${INK}><path d="M28 6h8l12 45H16z" fill="#ff6a14"/><path d="M24.500 20h15l3 11h-21zM19 41h26l2 7H17z" fill="#fff"/><path d="M8 50h48v8H8z" fill="#3a3d4a"/></g>${EYES(27, 5, 4)}`, 'Bonk!'],
    ball: ['Runaway wheel', `<circle cx="32" cy="32" r="26" fill="#2a2c36" ${INK}/><circle cx="32" cy="32" r="19" fill="none" stroke="#ffd21f" stroke-width="2.400"/><circle cx="32" cy="32" r="14" fill="#e8ebf0" ${INK}/><path d="M32 20v24M20.600 28.300l22.800 7.400M25 41.700l14-19.400M39 41.700L25 22.300M20.600 35.700l22.800-7.400" stroke="#5a6070" stroke-width="3"/><circle cx="32" cy="32" r="4.500" fill="#ff2d3d" stroke="#14102e" stroke-width="2"/>`, 'Boing!'] },
];
const face = (item: Item, biome: number) => (item === 'trap' || item === 'ball' ? TOYS[biome][item][1] : ART[item]);
const nameOf = (item: Item, biome: number) => (item === 'trap' || item === 'ball' ? TOYS[biome][item][0] : item === 'turbo' ? 'Rocket' : 'Star');

/** The box with what one holds. On phones it is the button to use it. */
export class ItemSlot {
  private readonly art = el('i');
  readonly root = el<'button'>('button.item', { type: 'button', hidden: true, tabindex: '-1' }, this.art, el('b', {}, 'E'));
  private shown = '';
  /** The map decides what the things look like. */
  biome = 0;
  private face = 0; private wait = 0;
  constructor(use: () => void) { this.root.addEventListener('pointerdown', (e) => { e.preventDefault(); use(); }); this.root.addEventListener('contextmenu', (e) => e.preventDefault()); }
  /** Returns true whenever the turning wheel shows the next face. */
  update(item: Item | null, rolling: boolean, dt: number): boolean {
    let now: Item | null = item, ticked = false;
    if (item && rolling) { if ((this.wait -= dt) <= 0) { this.wait = 0.09; this.face = (this.face + 1) % ITEMS.length; ticked = true; } now = ITEMS[this.face]; }
    const key = (now ?? '') + rolling + this.biome;
    if (key === this.shown) return ticked;
    this.shown = key;
    this.art.innerHTML = now ? `<svg viewBox="0 0 64 64" aria-hidden="true">${face(now, this.biome)}</svg>` : '';
    this.root.classList.toggle('full', !!item); this.root.classList.toggle('ready', !!item && !rolling);
    this.root.setAttribute('aria-label', item && !rolling ? 'Use ' + nameOf(item, this.biome) : 'Item');
    return ticked;
  }
}
