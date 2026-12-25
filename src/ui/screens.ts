import type { StickMode } from '../core/input';
import type { QualityMode } from '../core/quality';
import { formatTime, type Race } from '../game/race';
import { LAP_CHOICES, RIVAL_CHOICES, TOP_CHOICES, type Racer, type Rules } from '../game/setup';
import { css, FLAGS, PAINTS, type Swatch } from '../game/style';
import type { Group } from '../net/group';
import { MAPS, type MapDef, type MapId } from '../world/maps';
import { el } from './dom';

export interface Look { name: string; paint: number; flag: number }
export interface Actions {
  race(): void; resume(): void; restart(): void; quit(): void; lab(): void; demo(): void; mute(): boolean;
  quality(m: QualityMode): void; stick(m: StickMode): void;
  /** Settings of the next solo race, or of the group when leading one. */
  rules(r: Rules): void; look(l: Look): void;
  /** A panel opened or closed over the start page. */
  view(which: Panel | null): void;
  createGroup(): void; joinGroup(code: string): void; leaveGroup(): void; startGroup(): void; backToGroup(): void;
}
export type Panel = 'setup' | 'settings' | 'friends';
type Screen = 'menu' | 'pause' | 'results' | Panel;

const MODES: [QualityMode, string][] = [['auto', 'Auto'], ['low', 'Low'], ['medium', 'Medium'], ['high', 'High']];
const STICKS: [StickMode, string][] = [['round', 'Round stick'], ['slider', 'Slider, auto gas']];

function picker<T extends string | number>(label: string, options: readonly (readonly [T, string])[], pick: (m: T) => void) {
  const btns = options.map(([m, t]) => el<'button'>('button', { type: 'button', 'aria-pressed': 'false', onclick: () => pick(m) }, t));
  const root = el('div.seg', { role: 'group', 'aria-label': label }, ...btns);
  return { root, set: (m: T) => btns.forEach((b, i) => b.setAttribute('aria-pressed', String(options[i][0] === m))), enable: (on: boolean) => btns.forEach((b) => { b.disabled = !on; }) };
}
export const qualityPicker = (pick: (m: QualityMode) => void) => picker('Graphics quality', MODES, pick);
const field = (label: string, ...kids: Node[]) => el('div.field', {}, el('span.label', {}, label), ...kids);

function swatches(label: string, list: readonly Swatch[], pick: (i: number) => void) {
  const btns = list.map((s, i) => { const b = el<'button'>('button', { type: 'button', 'aria-label': s.name, 'aria-pressed': 'false', title: s.name, onclick: () => pick(i) }); b.style.setProperty('--c', css(s.color)); return b; });
  return { root: el('div.swatches', { role: 'group', 'aria-label': label }, ...btns), set: (i: number) => btns.forEach((b, k) => b.setAttribute('aria-pressed', String(k === i))), block: (used: readonly number[]) => btns.forEach((b, k) => { b.disabled = used.includes(k); }) };
}

/** Outline of a track, seen from above. */
function outline(m: MapDef): SVGElement {
  const P = m.control.map(([x, z]) => [-x, -z]), xs = P.map((p) => p[0]), ys = P.map((p) => p[1]), x0 = Math.min(...xs), y0 = Math.min(...ys), w = Math.max(...xs) - x0, h = Math.max(...ys) - y0, pad = Math.max(w, h) * 0.07;
  const ns = 'http://www.w3.org/2000/svg', svg = document.createElementNS(ns, 'svg'), path = document.createElementNS(ns, 'path');
  svg.setAttribute('viewBox', `${x0 - pad} ${y0 - pad} ${w + pad * 2} ${h + pad * 2}`); svg.setAttribute('aria-hidden', 'true');
  // Midpoints joined by curves round off the corners.
  const mid = (i: number) => { const a = P[i % P.length], b = P[(i + 1) % P.length]; return `${((a[0] + b[0]) / 2).toFixed(0)} ${((a[1] + b[1]) / 2).toFixed(0)}`; };
  path.setAttribute('d', `M${mid(0)}` + P.map((_, i) => { const q = P[(i + 1) % P.length]; return `Q${q[0]} ${q[1]} ${mid(i + 1)}`; }).join('') + 'Z');
  svg.append(path);
  return svg;
}
/** Gear wheel: eight teeth and a hole. */
function gear(): SVGElement {
  const ns = 'http://www.w3.org/2000/svg', svg = document.createElementNS(ns, 'svg'), path = document.createElementNS(ns, 'path'), n = 8, pts: string[] = [];
  for (let i = 0; i < n; i++) for (const [at, r] of [[-0.3, 34], [-0.19, 47], [0.19, 47], [0.3, 34]]) { const a = ((i + at) / n) * Math.PI * 2; pts.push(`${(Math.sin(a) * r).toFixed(1)} ${(-Math.cos(a) * r).toFixed(1)}`); }
  svg.setAttribute('viewBox', '-50 -50 100 100'); svg.setAttribute('aria-hidden', 'true');
  path.setAttribute('d', `M${pts.join('L')}ZM15 0A15 15 0 1 0 -15 0A15 15 0 1 0 15 0Z`); path.setAttribute('fill-rule', 'evenodd');
  svg.append(path);
  return svg;
}
function mapCards(pick: (id: MapId) => void) {
  const btns = MAPS.map((m) => {
    const b = el<'button'>('button.map', { type: 'button', 'aria-pressed': 'false', title: m.blurb, onclick: () => pick(m.id) }, outline(m), el('span', {}, m.name));
    m.card.forEach((c, i) => b.style.setProperty(`--m${i}`, c));
    return b;
  });
  return { root: el('div.maps', { role: 'group', 'aria-label': 'Track' }, ...btns), set: (id: MapId) => btns.forEach((b, i) => b.setAttribute('aria-pressed', String(MAPS[i].id === id))), enable: (on: boolean) => btns.forEach((b) => { b.disabled = !on; }) };
}
const plural = (n: number, one: string, many: string) => `${n} ${n === 1 ? one : many}`;

/** Laps, top speed and computer cars. */
function rulesForm(change: (r: Rules) => void) {
  let now!: Rules;
  const laps = picker('Laps', LAP_CHOICES.map((n) => [n, String(n)] as const), (n) => change({ ...now, laps: n }));
  const top = picker('Top speed', TOP_CHOICES.map((n) => [n, String(n)] as const), (n) => change({ ...now, top: n }));
  const rivals = picker('Computer rivals', RIVAL_CHOICES.map((n) => [n, n ? String(n) : 'None'] as const), (n) => change({ ...now, rivals: n }));
  const items = picker('Item cubes', [[1, 'On'], [0, 'Off']] as const, (n) => change({ ...now, items: n === 1 }));
  return {
    nodes: [field('Laps', laps.root), field('Top speed, km/h', top.root), field('Computer rivals', rivals.root), field('Item cubes', items.root)],
    set: (r: Rules) => { now = r; laps.set(r.laps); top.set(r.top); rivals.set(r.rivals); items.set(r.items ? 1 : 0); },
    enable: (on: boolean) => [laps, top, rivals, items].forEach((p) => p.enable(on)),
  };
}

export class Screens {
  private readonly mutes: HTMLElement[] = [];
  private readonly quals: { set(m: QualityMode): void }[] = [];
  private readonly sticks: { set(m: StickMode): void }[] = [];
  private readonly flagSets: { set(i: number): void }[] = [];
  private readonly body = el('tbody');
  private readonly title = el('h2');
  private readonly line = el('p');
  private readonly again: HTMLElement; private readonly toGroup: HTMLElement; private readonly toMenu: HTMLElement; private readonly restart: HTMLElement; private readonly pauseTitle = el('h2', {}, 'Paused');
  private readonly cards; private readonly soloRules; private readonly myCar: HTMLElement;
  private readonly paints; private readonly names: HTMLInputElement[] = []; private readonly groupName: HTMLElement;
  private readonly friendsBody = el('div.stack');
  private readonly groupCards; private readonly groupRules; private readonly groupFlags;
  private look: Look = { name: '', paint: 0, flag: 0 };
  private rules!: Rules;
  private open: Screen | null = null;
  /** Where Back leads: the start page, or the pause screen when the settings were opened from there. */
  private from: Screen = 'menu';
  readonly el: Record<Screen, HTMLElement>;
  readonly loading = el('div.loading', { hidden: true, role: 'status' }, 'Loading');
  readonly root: HTMLElement[];

  constructor(private readonly on: Actions, muted: boolean, lab: boolean) {
    const btn = (t: string, f: () => void, cls = '') => el<'button'>('button.btn' + cls, { type: 'button', onclick: f }, t);
    const mute = () => { const b = btn('', () => this.setMuted(on.mute())); this.mutes.push(b); return b; };
    const quality = () => { const p = qualityPicker(on.quality); this.quals.push(p); return field('Graphics', p.root); };
    const stick = () => { const p = picker('Touch steering', STICKS, on.stick); this.sticks.push(p); const f = field('Steering', p.root); f.classList.add('touch-only'); return f; };
    const flags = () => { const f = swatches('Flag', FLAGS, (i) => this.setLook({ ...this.look, flag: i }, true)); this.flagSets.push(f); return f; };
    const panel = (title: string, ...kids: Node[]) => el('section.screen.panel', { hidden: true, 'aria-label': title }, el('header', {}, el('h2', {}, title), btn('Back', () => this.back(), '.quiet')), ...kids);
    const key = (k: string, t: string) => [el('b', {}, k), el('span', {}, t)];

    this.cards = mapCards((id) => on.rules({ ...this.rules, map: id }));
    const menu = el('section.screen.menu', { 'aria-label': 'Start page' },
      el('div.turn-hint', {}, 'Turn your phone sideways'),
      el('header', {}, el('h1', {}, 'SCRAPDASH'), el('button.gear', { type: 'button', 'aria-label': 'Settings', title: 'Settings', onclick: () => this.show('settings') }, gear())),
      el('nav', {}, btn('Play', () => this.show('setup'), '.main'), btn('Play with friends', () => this.show('friends'))));

    this.paints = swatches('Paint', PAINTS, (i) => this.setLook({ ...this.look, paint: i }, true));
    const nameBox = (id: string) => { const n: HTMLInputElement = el<'input'>('input', { type: 'text', maxlength: '16', id, autocomplete: 'off', placeholder: 'Driver', oninput: () => { this.look = { ...this.look, name: n.value.trim().slice(0, 16) }; on.look(this.look); } }); this.names.push(n); return n; };
    this.myCar = el('div.stack', {}, field('Paint', this.paints.root), field('Flag', flags().root), el('div.field', {}, el('label.label', { for: 'driver-name' }, 'Name for friends'), nameBox('driver-name')));
    this.soloRules = rulesForm(on.rules);
    const setup = panel('New race', field('Track', this.cards.root), ...this.soloRules.nodes, el('div.go', {}, btn('Start', on.race, '.main')));
    setup.classList.add('wide', 'setup');
    const settings = panel('Settings', quality(), field('Sound', mute()), stick(), this.myCar, ...(lab ? [el('div.row', {}, btn('Graphics Lab', on.lab), btn('Demo mode', on.demo))] : []),
      el('div.keys', {}, ...key('W A S D or arrows', 'Drive'), ...key('Space', 'Drift, fills nitro'), ...key('Shift', 'Nitro'), ...key('E', 'Use item'), ...key('R', 'Back on the road'), ...key('Esc', 'Pause'), ...key('M', 'Sound on or off')));
    this.groupCards = mapCards((id) => on.rules({ ...this.rules, map: id }));
    this.groupRules = rulesForm(on.rules);
    this.groupFlags = flags();
    this.groupName = el('div.field', {}, el('label.label', { for: 'group-name' }, 'Your name'), nameBox('group-name'));
    const friends = panel('Play with friends', this.friendsBody);
    friends.classList.add('wide');

    this.restart = btn('Restart race', on.restart);
    const pause = el('section.screen.pause', { hidden: true, 'aria-label': 'Paused' }, this.pauseTitle,
      el('div.row', {}, btn('Resume', on.resume, '.main'), this.restart, btn('Settings', () => this.show('settings')), btn('Quit to menu', on.quit)));
    this.again = btn('Race again', on.restart, '.main'); this.toGroup = btn('Back to group', on.backToGroup, '.main'); this.toMenu = btn('Main menu', on.quit);
    const results = el('section.screen.results', { hidden: true, 'aria-label': 'Results' }, this.title, this.line,
      el('table.results', {}, el('thead', {}, el('tr', {}, ...['', 'Driver', 'Best lap'].map((t) => el('th', {}, t)), el('th.n', {}, 'Time'))), this.body),
      el('div.row', {}, this.again, this.toGroup, this.toMenu));
    this.el = { menu, setup, settings, friends, pause, results };
    this.root = [...Object.values(this.el), this.loading];
    this.setMuted(muted);
    this.setShared(false);
  }

  setMuted(m: boolean) { for (const b of this.mutes) b.textContent = m ? 'Sound is off' : 'Sound is on'; }
  setQuality(m: QualityMode) { for (const p of this.quals) p.set(m); }
  setStick(m: StickMode) { for (const p of this.sticks) p.set(m); }
  setRules(r: Rules) { this.rules = r; this.cards.set(r.map); this.soloRules.set(r); this.groupCards.set(r.map); this.groupRules.set(r); }
  setLook(l: Look, tell = false) {
    this.look = l;
    this.paints.set(l.paint); for (const f of this.flagSets) f.set(l.flag);
    for (const n of this.names) if (document.activeElement !== n) n.value = l.name;
    if (tell) this.on.look(l);
  }

  get current() { return this.open; }
  back() { this.show(this.from); }
  show(which: Screen | null) {
    const was = this.open;
    if (which === 'menu' || which === 'pause') this.from = which;
    // Paint and flag are chosen before a race, not during one.
    this.myCar.hidden = this.from === 'pause';
    this.open = which;
    for (const k in this.el) this.el[k as Screen].hidden = k !== which;
    if (which) (this.el[which].querySelector<HTMLButtonElement>('.main:not([hidden])') ?? this.el[which].querySelector<HTMLButtonElement>('header button'))?.focus({ preventScroll: true, focusVisible: false } as FocusOptions);
    else (document.activeElement as HTMLElement | null)?.blur?.();
    if (which === 'setup' || which === 'settings' || which === 'friends') this.on.view(which);
    else if (was && which === 'menu') this.on.view(null);
  }
  /** Pause means something else when others keep driving. */
  setShared(on: boolean) { this.pauseTitle.textContent = on ? 'Race goes on' : 'Paused'; this.restart.hidden = on; this.again.hidden = this.toMenu.hidden = on; this.toGroup.hidden = !on; }

  private drawn = '';
  // ---- friends -----------------------------------------------------------
  /** Not in a group: join one or open one. */
  drawFriends(state: { busy?: string; problem?: string; open?: { code: string; by: string; count: number; busy: boolean }[] }) {
    const sign = JSON.stringify(state);
    if (sign === this.drawn) return;
    this.drawn = sign;
    const code = el<'input'>('input', { type: 'text', id: 'group-code', maxlength: '80', autocomplete: 'off', autocapitalize: 'none', placeholder: 'Code or link' });
    const join = () => { if (code.value.trim()) this.on.joinGroup(code.value); };
    code.addEventListener('keydown', (e) => { if (e.key === 'Enter') join(); });
    const typed = this.friendsBody.querySelector<HTMLInputElement>('#group-code');
    if (typed) { code.value = typed.value; }
    const focus = typed && document.activeElement === typed;
    const kids: Node[] = [];
    if (state.problem) kids.push(el('p.note', { role: 'alert' }, state.problem));
    if (state.busy) kids.push(el('p', { role: 'status' }, state.busy));
    else {
      if (state.open?.length) kids.push(field('Open groups', el('div.stack', {}, ...state.open.map((g) =>
        el('button.btn.group', { type: 'button', onclick: () => this.on.joinGroup(g.code) }, el('b', {}, `${g.by}'s group`), el('span', {}, `${plural(g.count, 'player', 'players')}${g.busy ? ', racing' : ''}`))))));
      kids.push(el('div.row', {}, el('button.btn.main', { type: 'button', onclick: () => this.on.createGroup() }, 'New group')));
      kids.push(el('div.field', {}, el('label.label', { for: 'group-code' }, 'Got a code or link?'), el('div.row.tight', {}, code, el('button.btn', { type: 'button', onclick: join }, 'Join'))));
    }
    this.friendsBody.replaceChildren(...kids);
    if (focus) code.focus();
  }
  /** In a group. */
  drawGroup(g: Group, link: string, alone = false) {
    // Racing friends report many times a second; redraw only for what is on this page.
    const sign = JSON.stringify([alone, g.code, g.rules, g.race?.id, g.players.map((p) => [p.id, p.name, p.flag, p.inRace])]);
    if (sign === this.drawn) return;
    this.drawn = sign;
    const leads = g.leads, running = !!g.race, start = el<'button'>('button.btn.main', { type: 'button', onclick: () => this.on.startGroup() }, 'Start race');
    const copy = el<'button'>('button.btn', { type: 'button', onclick: () => {
      const done = (t: string) => { copy.textContent = t; setTimeout(() => { copy.textContent = 'Copy link'; }, 1800); };
      navigator.clipboard?.writeText(link).then(() => done('Copied'), () => { shown.select(); done('Copy the marked text'); });
    } }, 'Copy link');
    const shown = el<'input'>('input', { type: 'text', readonly: true, 'aria-label': 'Link to this group' }); shown.value = link;
    this.groupCards.enable(leads); this.groupRules.enable(leads);
    this.groupFlags.block(g.players.filter((p) => !p.me).map((p) => p.flag));
    const typing = this.groupName.contains(document.activeElement);
    this.friendsBody.replaceChildren(
      ...(link ? [el('div.row.tight', {}, shown, copy)] : []),
      el('p', {}, 'Code ', el('b.code', {}, g.code), link ? '. Friends open the link, or type the code under Play with friends.' : '. Friends open the game here and type it under Play with friends.'),
      ...(alone ? [el('p.note', { role: 'status' }, 'Nobody else is here yet. Check the code and that your friend has the group open. If you still do not meet, one of you should switch between Wi-Fi and mobile data: some networks block direct connections.')] : []),
      el('ul.players', {}, ...g.players.map((p, i) => { const dot = el('i'); dot.style.background = css(FLAGS[p.flag].color); return el('li', {}, dot, p.name + (p.me ? ' (you)' : ''), el('span', {}, i === 0 ? 'leads' : running && p.inRace === g.race?.id ? 'racing' : '')); })),
      el('div.row', {}, ...(leads ? [start] : [el('p.note', { role: 'status' }, running ? 'A race is on. You join the next one.' : `${g.leader?.name ?? 'The leader'} chooses the settings and starts the race.`)]), el('button.btn', { type: 'button', onclick: () => this.on.leaveGroup() }, 'Leave group')),
      this.groupName, field('Your flag', this.groupFlags.root), field('Track', this.groupCards.root), ...this.groupRules.nodes);
    if (typing) this.groupName.querySelector('input')!.focus();
  }

  fillResults(race: Race, racers: readonly Racer[], record: number | null) {
    const rows = race.results().filter((r) => race.entries[r.index].dist > -1e4), me = rows.find((r) => r.player)!;
    this.title.textContent = me.place === 1 ? 'You won' : `You finished ${['', '', 'second', 'third', 'fourth', 'fifth', 'sixth', 'seventh', 'eighth'][me.place]}`;
    this.line.textContent = record !== null && me.best !== null && me.best <= record
      ? `New best lap here: ${formatTime(me.best)}` : record !== null ? `Your best lap here is ${formatTime(record)}` : '';
    this.body.replaceChildren(...rows.map((r) => el(r.player ? 'tr.me' : 'tr', {},
      el('td', {}, String(r.place)), el('td', {}, r.player ? 'You' : racers[r.index].name),
      el('td', {}, r.best ? formatTime(r.best) : '-'),
      el(r.projected ? 'td.n.proj' : 'td.n', {}, r.projected ? 'Still racing' : formatTime(r.time)))));
  }
}
