import type { QualityMode } from '../core/quality';
import { TECHS, type TechId, type TechState } from '../gfx/tech';
import { el } from './dom';
import { qualityPicker } from './screens';

export class Lab {
  private readonly toggles = new Map<TechId, HTMLButtonElement>();
  private readonly info = el('span');
  private readonly picker;
  readonly root;

  constructor(private readonly state: TechState, private readonly change: () => void, quality: (m: QualityMode) => void) {
    const all = (v: boolean) => () => { for (const t of TECHS) state[t.id] = v; this.sync(); change(); };
    this.picker = qualityPicker(quality);
    this.root = el('aside.lab', { hidden: true, 'aria-label': 'Graphics Lab' },
      el('header', {}, 'Graphics Lab', this.info),
      el('div.row', {}, el('button.btn', { type: 'button', onclick: all(false) }, 'All off'), el('button.btn', { type: 'button', onclick: all(true) }, 'All on')),
      ...TECHS.map((t) => {
        const b = el<'button'>('button.tog', { type: 'button', role: 'switch', onclick: () => { state[t.id] = !state[t.id]; this.sync(); this.change(); } }, t.name);
        this.toggles.set(t.id, b);
        return b;
      }),
      this.picker.root);
    // Keep keyboard driving usable after a click: Space must drift, not press the button again.
    this.root.addEventListener('pointerup', () => setTimeout(() => (document.activeElement as HTMLElement | null)?.blur?.()));
    this.sync();
  }

  sync() { for (const [id, b] of this.toggles) b.setAttribute('aria-checked', String(this.state[id] && !b.disabled)); }
  setQuality(m: QualityMode, off: readonly TechId[]) {
    this.picker.set(m);
    for (const [id, b] of this.toggles) b.disabled = off.includes(id);
    this.sync();
  }
  setInfo(t: string) { if (this.info.textContent !== t) this.info.textContent = t; }
  toggle() { this.root.hidden = !this.root.hidden; }
}
