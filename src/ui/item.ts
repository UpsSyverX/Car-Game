import { ITEMS, type Item } from '../game/items';
import { el } from './dom';

/** Names, and what is called out when something hits. Per map: desert, snow, swamp, circuit. */
export const TOYS: Record<'trap' | 'ball', [name: string, cry: string]>[] = [
  { trap: ['Cactus', 'Ouch!'], ball: ['Tumbleweed', 'Tangled!'] },
  { trap: ['Snowman', 'Brrr!'], ball: ['Snowball', 'Splat!'] },
  { trap: ['Tree stump', 'Crack!'], ball: ['Rolling log', 'Timber!'] },
  { trap: ['Traffic cone', 'Bonk!'], ball: ['Runaway wheel', 'Bonk!'] },
];
const nameOf = (item: Item, biome: number) => (item === 'trap' || item === 'ball' ? TOYS[biome][item][0] : item === 'turbo' ? 'Rocket' : 'Star');

/** The box with what one holds. On phones it is the button to use it. */
export class ItemSlot {
  private readonly faces = ITEMS.map(() => el<'img'>('img', { alt: '', draggable: 'false', hidden: true }));
  private readonly art = el('i', {}, ...this.faces);
  readonly root = el<'button'>('button.item', { type: 'button', hidden: true, tabindex: '-1' }, this.art, el('b', {}, 'E'));
  private shown = '';
  private biome = 0;
  /** Pictures of this map's things. */
  dress(biome: number, pictures: Record<Item, string>) { this.biome = biome; this.shown = '-'; this.faces.forEach((f, i) => { f.src = pictures[ITEMS[i]]; }); }
  private face = 0; private wait = 0;
  constructor(use: () => void) { this.root.addEventListener('pointerdown', (e) => { e.preventDefault(); use(); }); this.root.addEventListener('contextmenu', (e) => e.preventDefault()); }
  /** Returns true whenever the turning wheel shows the next face. */
  update(item: Item | null, rolling: boolean, dt: number): boolean {
    let now: Item | null = item, ticked = false;
    if (item && rolling) { if ((this.wait -= dt) <= 0) { this.wait = 0.09; this.face = (this.face + 1) % ITEMS.length; ticked = true; } now = ITEMS[this.face]; }
    const key = (now ?? '') + rolling + this.biome;
    if (key === this.shown) return ticked;
    this.shown = key;
    this.faces.forEach((f, i) => { f.hidden = ITEMS[i] !== now; });
    this.root.classList.toggle('full', !!item); this.root.classList.toggle('ready', !!item && !rolling);
    this.root.setAttribute('aria-label', item && !rolling ? 'Use ' + nameOf(item, this.biome) : 'Item');
    return ticked;
  }
}
