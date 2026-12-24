import { ITEMS, type Item } from '../game/items';
import { el } from './dom';

/** Sober drawings in the colours of the things themselves. */
const ART: Record<'turbo' | 'star', string> = {
  turbo: `<g transform="rotate(40 32 32)"><path d="M24 44l-9 10V39l9-9zM40 44l9 10V39l-9-9z" fill="#7d4526"/><path d="M26 50h12l-6 13z" fill="#ff9a3d"/><path d="M29 50h6l-3 8z" fill="#ffe3b0"/><path d="M32 3c8 8 10 18 10 27v18H22V30c0-9 2-19 10-27z" fill="#c9c4bb"/><path d="M32 3c8 8 10 18 10 27v18H32z" fill="#8b8782"/><path d="M32 3c4 4 7 9 8.500 14h-17C25 12 28 7 32 3zM22 40h20v4H22z" fill="#a8431f"/><circle cx="32" cy="27" r="4.500" fill="#1c2329"/></g>`,
  star: `<path d="M32 4l8.500 18 19.500 2.600-14.300 13.700L49.300 58 32 48.500 14.700 58l3.600-19.700L4 24.600 23.500 22z" fill="#d99a2b"/><path d="M32 4l8.500 18L32 34zM60 24.600L45.700 38.300 32 34zM49.300 58L32 48.500V34zM14.700 58l3.600-19.700L32 34zM4 24.600L23.500 22 32 34z" fill="#ffd98a"/>`,
};
interface Toy { trap: [name: string, art: string, cry: string]; ball: [name: string, art: string, cry: string] }
/** Per map: desert, snow, swamp, circuit. */
export const TOYS: Toy[] = [
  { trap: ['Cactus', `<path d="M24 58V16a8 8 0 0 1 16 0v42z" fill="#5d7d3f"/><path d="M24 44h-6a8 8 0 0 1-8-8v-9a4 4 0 0 1 8 0v8h6zM40 38h6v-9a4 4 0 0 1 8 0v9a8 8 0 0 1-8 8h-6z" fill="#4d6a34"/><path d="M28.500 12v46M32 9v49M35.500 12v46" stroke="#3a5228" stroke-width="1.600"/><path d="M22 20l-4-2M22 30l-3 1M42 22l4-2M42 54l4 1M22 53l-4 1" stroke="#e2d3a8" stroke-width="1.600"/><path d="M14 58h36v3H14z" fill="#7a4a2a"/>`, 'Ouch!'],
    ball: ['Tumbleweed', `<circle cx="32" cy="32" r="21" fill="#5a4426"/><g fill="none" stroke="#c49a5c" stroke-width="2" stroke-linecap="round"><ellipse cx="32" cy="32" rx="25" ry="12"/><ellipse cx="32" cy="32" rx="25" ry="13" transform="rotate(60 32 32)"/><ellipse cx="32" cy="32" rx="25" ry="13" transform="rotate(120 32 32)"/><circle cx="32" cy="32" r="22"/><path d="M9 14l7 6M55 14l-7 7M8 48l8-4M56 49l-8-5M32 3v8M31 61v-8M4 32h7M60 31h-7"/></g><g fill="none" stroke="#8d6c40" stroke-width="2"><ellipse cx="32" cy="32" rx="22" ry="8" transform="rotate(30 32 32)"/><ellipse cx="32" cy="32" rx="22" ry="8" transform="rotate(95 32 32)"/></g>`, 'Tangled!'] },
  { trap: ['Snowman', `<circle cx="32" cy="47" r="15" fill="#dfe6ee"/><circle cx="32" cy="27" r="10.500" fill="#eef3f8"/><path d="M21 58a15 15 0 0 0 26-10c-6 8-16 11-26 10z" fill="#b4c2d2"/><path d="M23 34c5 3 13 3 18 0l1 5c-6 3-14 3-20 0z" fill="#7a2420"/><path d="M24 17l3-13h13l1 13z" fill="#7d4526"/><path d="M23 16h19v2.500H23z" fill="#4a2c1a"/><path d="M33 27l12 2-12 2.500z" fill="#b8602a"/><circle cx="29" cy="24" r="1.600" fill="#17171a"/><circle cx="36" cy="24" r="1.600" fill="#17171a"/><path d="M18 44L6 35M46 44l12-9" stroke="#4a3524" stroke-width="2.200"/>`, 'Brrr!'],
    ball: ['Snowball', `<circle cx="32" cy="32" r="25" fill="#eef3f8"/><path d="M12 47a25 25 0 0 0 44-24c1 16-9 28-24 29-8 0-15-2-20-5z" fill="#b4c2d2"/><g fill="#c9d5e1"><circle cx="24" cy="22" r="5"/><circle cx="38" cy="30" r="4"/><circle cx="21" cy="37" r="3.500"/></g><circle cx="43" cy="20" r="2.200" fill="#5a5d62"/><circle cx="29" cy="44" r="2.200" fill="#5a5d62"/>`, 'Splat!'] },
  { trap: ['Tree stump', `<path d="M16 18h32l3 28 10 10-15-3-6 6-7-6-9 6-3-7-16 5 9-11z" fill="#4a3a28"/><path d="M24 24l-2 24M32 26v22M41 24l2 22" stroke="#33271a" stroke-width="2.400"/><ellipse cx="32" cy="18" rx="16" ry="6.500" fill="#a67c4a"/><ellipse cx="32" cy="18" rx="10" ry="4" fill="none" stroke="#74532f" stroke-width="1.600"/><ellipse cx="32" cy="18" rx="4.500" ry="1.800" fill="#74532f"/><path d="M15 19c4 6 8 3 11 8 2-4 0-3-1-5-4 1-7-1-10-3zM45 40c3-2 6 0 7 6-4 0-7-2-7-6z" fill="#5f8230"/>`, 'Crack!'],
    ball: ['Rolling log', `<path d="M20 12h26a18 20 0 0 1 0 40H20z" fill="#4a3a28"/><path d="M30 17h27M32 26h31M32 38h31M30 47h27" stroke="#33271a" stroke-width="2.400"/><path d="M36 12c4 4 10 1 14 .700C46 11 40 11.500 36 12zM40 31c5-2 9 1 12 0-3 4-9 4-12 0z" fill="#5f8230"/><ellipse cx="20" cy="32" rx="16" ry="20" fill="#a67c4a"/><g fill="none" stroke="#74532f" stroke-width="2"><ellipse cx="20" cy="32" rx="11" ry="14"/><ellipse cx="20" cy="32" rx="6" ry="8"/></g><ellipse cx="20" cy="32" rx="2" ry="2.600" fill="#74532f"/>`, 'Timber!'] },
  { trap: ['Traffic cone', `<path d="M28 6h8l11 46H17z" fill="#c4501a"/><path d="M33 6h3l11 46H37z" fill="#9c3d12"/><path d="M25.300 18h13.400l2.500 10.500H22.800zM20.900 36h22.200l2 8H19z" fill="#d6d2c8"/><path d="M36 18h2.700l2.500 10.500h-3.600zM38.500 36h4.600l2 8h-5.400z" fill="#aca89e"/><path d="M8 51h48v8H8z" fill="#1f1d1c"/>`, 'Bonk!'],
    ball: ['Runaway wheel', `<circle cx="32" cy="32" r="27" fill="#1f1d1c"/><circle cx="32" cy="32" r="20.500" fill="none" stroke="#b08a2a" stroke-width="1.800"/><circle cx="32" cy="32" r="15" fill="#4a4744"/><path d="M32 18v28M18.700 27.700l26.600 8.600M23.800 43.300l16.400-22.600M40.200 43.300L23.800 20.700M18.700 36.300l26.600-8.600" stroke="#a5a099" stroke-width="3.600"/><circle cx="32" cy="32" r="15" fill="none" stroke="#8b8782" stroke-width="2.600"/><circle cx="32" cy="32" r="4" fill="#7d4526"/>`, 'Bonk!'] },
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
