import type { StickMode } from '../core/input';
import type { QualityMode } from '../core/quality';
import { formatTime, type Race } from '../game/race';
import { el } from './dom';

export interface MenuActions {
  start(): void; resume(): void; restart(): void; quit(): void; lab(): void; demo(): void; mute(): boolean;
  quality(m: QualityMode): void;
  stick(m: StickMode): void;
}
const MODES: [QualityMode, string][] = [['auto', 'Auto'], ['low', 'Low'], ['medium', 'Medium'], ['high', 'High']];

const STICKS: [StickMode, string][] = [['round', 'Round stick'], ['slider', 'Slider, auto gas']];

function picker<T extends string>(label: string, options: [T, string][], pick: (m: T) => void) {
  const btns = options.map(([m, t]) => el('button', { type: 'button', 'aria-pressed': 'false', onclick: () => pick(m) }, t));
  const root = el('div.seg', { role: 'group', 'aria-label': label }, ...btns);
  return { root, set: (m: T) => btns.forEach((b, i) => b.setAttribute('aria-pressed', String(options[i][0] === m))) };
}
export const qualityPicker = (pick: (m: QualityMode) => void) => picker('Graphics quality', MODES, pick);

export class Screens {
  private readonly pickers: ReturnType<typeof qualityPicker>[] = [];
  private readonly sticks: { set(m: StickMode): void }[] = [];
  private readonly mutes: HTMLElement[] = [];
  private readonly body = el('tbody');
  private readonly title = el('h2');
  private readonly line = el('p');
  readonly menu; readonly pause; readonly results;
  readonly root;

  constructor(on: MenuActions, muted: boolean) {
    const quality = () => {
      const p = qualityPicker(on.quality);
      this.pickers.push(p);
      return el('div.row', {}, el('span.label', {}, 'Graphics'), p.root);
    };
    const stick = () => {
      const p = picker('Touch steering', STICKS, on.stick);
      this.sticks.push(p);
      return el('div.row.touch-only', {}, el('span.label', {}, 'Steering'), p.root);
    };
    const mute = () => {
      const b = el('button.btn', { type: 'button', onclick: () => this.setMuted(on.mute()) });
      this.mutes.push(b);
      return b;
    };
    const btn = (t: string, f: () => void, main = false) => el(main ? 'button.btn.main' : 'button.btn', { type: 'button', onclick: f }, t);
    const key = (k: string, t: string) => [el('b', {}, k), el('span', {}, t)];
    this.menu = el('section.screen', { 'aria-label': 'Main menu' },
      el('div.turn-hint', {}, 'Turn your phone sideways'),
      el('h1', {}, 'RUSTLINE'),
      el('p', {}, 'Three laps of red rock canyon against five machines that should not be running. You start last.'),
      el('div.row', {}, btn('Start race', on.start, true), btn('Graphics Lab', on.lab), btn('Demo mode', on.demo), mute()),
      quality(), stick(),
      el('div.keys', {},
        ...key('W A S D or arrows', 'Drive'), ...key('Space', 'Drift, fills nitro'), ...key('Shift', 'Nitro'),
        ...key('R', 'Back on the road'), ...key('Esc', 'Pause'), ...key('G  /  V', 'Graphics Lab, demo mode')));
    this.pause = el('section.screen', { hidden: true, 'aria-label': 'Paused' },
      el('h2', {}, 'Paused'),
      el('div.row', {}, btn('Resume', on.resume, true), btn('Restart race', on.restart), btn('Graphics Lab', on.lab), mute(), btn('Quit to menu', on.quit)),
      quality(), stick());
    this.results = el('section.screen', { hidden: true, 'aria-label': 'Results' },
      this.title, this.line,
      el('table.results', {}, el('thead', {}, el('tr', {}, ...['', 'Driver', 'Best lap'].map((t) => el('th', {}, t)), el('th.n', {}, 'Time'))), this.body),
      el('div.row', {}, btn('Race again', on.restart, true), btn('Main menu', on.quit)));
    this.root = [this.menu, this.pause, this.results];
    this.setMuted(muted);
  }

  setMuted(m: boolean) { for (const b of this.mutes) b.textContent = m ? 'Sound off' : 'Sound on'; }
  setQuality(m: QualityMode) { for (const p of this.pickers) p.set(m); }

  setStick(m: StickMode) { for (const p of this.sticks) p.set(m); }

  show(which: 'menu' | 'pause' | 'results' | null) {
    for (const k of ['menu', 'pause', 'results'] as const) this[k].hidden = k !== which;
    if (which) this[which].querySelector<HTMLButtonElement>('.main')?.focus({ preventScroll: true });
    else (document.activeElement as HTMLElement | null)?.blur?.();
  }

  fillResults(race: Race, record: number | null) {
    const rows = race.results(), me = rows.find((r) => r.player)!;
    this.title.textContent = me.place === 1 ? 'You won' : `You finished ${['', '', 'second', 'third', 'fourth', 'fifth', 'sixth'][me.place]}`;
    this.line.textContent = record !== null && me.best !== null && me.best <= record
      ? `New best lap: ${formatTime(me.best)}` : record !== null ? `Your best lap ever is ${formatTime(record)}` : '';
    this.body.replaceChildren(...rows.map((r) => el(r.player ? 'tr.me' : 'tr', {},
      el('td', {}, String(r.place)), el('td', {}, r.player ? 'You' : r.name.charAt(0) + r.name.slice(1).toLowerCase()),
      el('td', {}, r.best ? formatTime(r.best) : '-'),
      el(r.projected ? 'td.n.proj' : 'td.n', {}, r.projected ? 'Still racing' : formatTime(r.time)))));
  }
}
