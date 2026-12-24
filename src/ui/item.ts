import { ITEMS, type Item } from '../game/items';
import { el } from './dom';

const INK = 'stroke="#14102e" stroke-width="3.2" stroke-linejoin="round" stroke-linecap="round"';
const ART: Record<Item, string> = {
  turbo: `<g ${INK} transform="rotate(40 32 32)"><path d="M23 44l-9 9V39l9-8zM41 44l9 9V39l-9-8z" fill="#ff2d3d"/><path d="M26 49h12l-6 13z" fill="#ffc400"/><path d="M32 4c9 8 11 18 11 27v17H21V31c0-9 2-19 11-27z" fill="#fff"/><path d="M32 4c5 4 7.600 9 9.200 14H22.800C24.400 13 27 8 32 4z" fill="#ff2d3d"/><circle cx="32" cy="29" r="5.500" fill="#37b6ff"/></g>`,
  duck: `<g ${INK}><path d="M8 38c5 3 9 1 13-1h17c10-1 18 3 18 11 0 7-9 11-22 11S9 54 8 38z" fill="#ffc400"/><circle cx="40" cy="22" r="14" fill="#ffc400"/><path d="M52 20c6-1 9 0 9 3s-5 6-11 4z" fill="#ff7a14"/><path d="M22 45c3 6 12 7 18 1" fill="none"/></g><circle cx="44" cy="18" r="3.200" fill="#14102e"/>`,
  ball: `<circle cx="32" cy="32" r="25" fill="#fff"/><path d="M32 32L32 7a25 25 0 0 1 21.700 12.500zM32 32l21.700 12.500A25 25 0 0 1 32 57zM32 32L10.300 44.500a25 25 0 0 1 0-25z" fill="#ff2d3d"/><path d="M32 32L53.700 19.500a25 25 0 0 1 0 25z" fill="#ffc400"/><path d="M32 32L10.300 19.500A25 25 0 0 1 32 7z" fill="#1f7bff"/><circle cx="32" cy="32" r="25" fill="none" ${INK}/><circle cx="32" cy="32" r="5" fill="#fff" ${INK}/>`,
  star: `<defs><linearGradient id="it-s" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#ff4d6d"/><stop offset=".3" stop-color="#ffd21f"/><stop offset=".6" stop-color="#4be08a"/><stop offset="1" stop-color="#4d8dff"/></linearGradient></defs><path d="M32 5l8.200 17.300 18.900 2.500-13.800 13.200 3.400 18.800L32 47.700l-16.700 9.100 3.400-18.800L4.900 24.800l18.900-2.500z" fill="url(#it-s)" ${INK}/>`,
};
const NAMES: Record<Item, string> = { turbo: 'Rocket', duck: 'Rubber duck', ball: 'Beach ball', star: 'Star' };

/** The box with what one holds. On phones it is the button to use it. */
export class ItemSlot {
  private readonly art = el('i');
  readonly root = el<'button'>('button.item', { type: 'button', hidden: true, tabindex: '-1' }, this.art, el('b', {}, 'E'));
  private shown = '';
  private face = 0; private wait = 0;
  constructor(use: () => void) { this.root.addEventListener('pointerdown', (e) => { e.preventDefault(); use(); }); this.root.addEventListener('contextmenu', (e) => e.preventDefault()); }
  /** Returns true whenever the turning wheel shows the next face. */
  update(item: Item | null, rolling: boolean, dt: number): boolean {
    let now: Item | null = item, ticked = false;
    if (item && rolling) { if ((this.wait -= dt) <= 0) { this.wait = 0.09; this.face = (this.face + 1) % ITEMS.length; ticked = true; } now = ITEMS[this.face]; }
    const key = (now ?? '') + rolling;
    if (key === this.shown) return ticked;
    this.shown = key;
    this.art.innerHTML = now ? `<svg viewBox="0 0 64 64" aria-hidden="true">${ART[now]}</svg>` : '';
    this.root.classList.toggle('full', !!item); this.root.classList.toggle('ready', !!item && !rolling);
    this.root.setAttribute('aria-label', item && !rolling ? 'Use ' + NAMES[item] : 'Item');
    return ticked;
  }
}
