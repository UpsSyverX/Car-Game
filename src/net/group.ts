import { pick, FLAGS, PAINTS } from '../game/style';
import { MAX_CARS, safeRules, type Rules } from '../game/setup';
import type { NetState } from '../game/car';
import type { Drop } from '../game/items';
import type { Channel, Member, Net } from './channel';

/** What everybody knows about one player. Read defensively: it comes from another machine. */
export interface Player { id: string; me: boolean; name: string; paint: number; flag: number; since: number; loaded: string; car: NetState | null; finish: { race: string; time: number; best: number | null } | null; inRace: string; /** What this player left on the road lately. */ drops: Drop[] }
export interface RaceCall { id: string; go: boolean; rules: Rules; grid: string[] }

const num = (v: unknown, lo: number, hi: number, d = 0) => (typeof v === 'number' && Number.isFinite(v) ? Math.min(hi, Math.max(lo, v)) : d);
const text = (v: unknown, max: number) => (typeof v === 'string' ? v.replace(/[\u0000-\u001f\u200b-\u200f\u202a-\u202e\u2060-\u206f]/g, '').trim().slice(0, max) : '');
const round = (v: number, d: number) => Math.round(v * 10 ** d) / 10 ** d;

/** A car in 17 numbers. */
export function packCar(s: Omit<NetState, 'at'>): number[] {
  return [round(s.x, 2), round(s.y, 2), round(s.z, 2), round(s.yaw, 3), round(s.pitch, 3), round(s.roll, 3), round(s.vx, 1), round(s.vy, 1), round(s.vz, 1), round(s.steer, 2),
    (s.boost ? 1 : 0) | (s.drift ? 2 : 0) | (s.brake ? 4 : 0) | (s.gas ? 8 : 0) | (s.star ? 16 : 0) | (s.spin ? 32 : 0), round(s.nitro, 2), round(s.dist, 1)];
}
export function unpackCar(v: unknown, at: number): NetState | null {
  if (!Array.isArray(v) || v.length < 13) return null;
  const f = num(v[10], 0, 63);
  return { x: num(v[0], -5e3, 5e3), y: num(v[1], -50, 500), z: num(v[2], -5e3, 5e3), yaw: num(v[3], -7, 7), pitch: num(v[4], -1, 1), roll: num(v[5], -1, 1), vx: num(v[6], -150, 150), vy: num(v[7], -80, 80), vz: num(v[8], -150, 150),
    steer: num(v[9], -1, 1), boost: !!(f & 1), drift: !!(f & 2), brake: !!(f & 4), gas: !!(f & 8), star: !!(f & 16), spin: !!(f & 32), nitro: num(v[11], 0, 1), dist: num(v[12], -500, 1e6), at };
}

const packDrop = (d: Drop) => [d.n, d.who, d.kind === 'ball' ? 1 : 0, round(d.s, 1), round(d.lat, 2), round(d.v, 1), round(d.t, 2)];
function unpackDrops(v: unknown, race: string | undefined): Drop[] {
  if (!Array.isArray(v) || !race || v[0] !== race) return [];
  return v.slice(1, 9).filter((x): x is unknown[] => Array.isArray(x)).map((x) => ({ n: num(x[0], 0, 1e6), who: text(x[1], 40), kind: x[2] === 1 ? 'ball' as const : 'trap' as const, s: num(x[3], 0, 1e5), lat: num(x[4], -60, 60), v: num(x[5], 0, 200), t: num(x[6], 0, 1e5) }));
}

/** Codes people can read to each other. */
export const newCode = () => Array.from(crypto.getRandomValues(new Uint8Array(5)), (b) => 'abcdefghjkmnpqrstuvwxyz23456789'[b % 31]).join('');
export const cleanCode = (s: string) => s.toLowerCase().replace(/^.*#/, '').replace(/^room-/, '').replace(/[^a-z0-9]/g, '').slice(0, 12);

/**
 * One group of friends. There is no server that decides: the player who joined first leads. The leader's
 * settings count, the leader starts races and drives the computer cars; if they leave, the next one takes over.
 */
export class Group {
  players: Player[] = [];
  rules: Rules;
  race: RaceCall | null = null;
  /** Computer cars as the leader sends them. */
  ai: { cars: (NetState | null)[]; finish: (number | null)[] } = { cars: [], finish: [] };
  lost = false;
  onChange: () => void = () => {};
  private since = 0;
  private readonly seen = new Map<string, { raw: unknown; state: NetState | null }>();

  private constructor(readonly code: string, private readonly ch: Channel, private readonly lobby: Channel, rules: Rules, private look: { name: string; paint: number; flag: number }) {
    this.rules = rules;
    ch.onChange(() => this.read());
    ch.onLost(() => { this.lost = true; this.onChange(); });
  }

  static async join(net: Net, code: string, rules: Rules, look: { name: string; paint: number; flag: number }, fresh: boolean): Promise<Group> {
    const g = new Group(code, await net.join('race-' + code), net.lobby, rules, look);
    // Listen first: whoever is already here joined earlier, whatever our clock says. After that nobody may
    // have been found yet; the group opens all the same and players still meet later.
    const here = () => g.ch.members().filter((m) => !m.me && typeof m.data.t === 'number');
    for (const end = Date.now() + (fresh ? 0 : net.patience); Date.now() < end && !here().length; ) await new Promise((r) => setTimeout(r, 100));
    if (here().length) await new Promise((r) => setTimeout(r, 400));
    g.since = Math.max(Date.now(), ...here().map((m) => num(m.data.t, 0, 1e14) + 1));
    g.setLook(g.look);
    g.read();
    return g;
  }

  get me() { return this.players.find((p) => p.me)!; }
  get leader(): Player | undefined { return this.players[0]; }
  get leads() { return this.players[0]?.me ?? false; }
  get full() { return this.players.length > MAX_CARS; }

  setLook(l: { name: string; paint: number; flag: number }) { this.look = l; this.ch.set({ n: l.name, c: l.paint, f: l.flag, t: this.since }); }
  get myLook() { return this.look; }
  setRules(r: Rules) { if (this.leads) { this.rules = r; this.publish(); this.read(); } }

  private publish() {
    this.ch.set({ cfg: { ...this.rules }, race: this.race });
    this.lobby.set({ group: this.code, by: this.look.name, count: this.players.length, busy: !!this.race });
  }

  private read() {
    const now = performance.now() / 1000, was = this.players[0]?.id;
    const list: Player[] = [];
    for (const m of this.ch.members()) {
      const d = m.data;
      if (!m.me && typeof d.t !== 'number') continue;
      if (m.me && !this.since) continue;
      const old = this.seen.get(m.id);
      let state = old?.state ?? null;
      if (!old || old.raw !== d.s) { state = unpackCar(d.s, now); this.seen.set(m.id, { raw: d.s, state }); }
      const fin = Array.isArray(d.fin) ? d.fin : null;
      list.push({
        id: m.id, me: m.me, name: text(d.n, 16) || 'Driver', paint: pick(d.c, PAINTS), flag: pick(d.f, FLAGS), since: m.me ? this.since : num(d.t, 0, 1e14),
        loaded: text(d.rd, 16), inRace: text(d.in, 16), car: state, drops: unpackDrops(d.it, this.race?.id),
        finish: fin && { race: text(fin[0], 16), time: num(fin[1], 0, 1e5), best: typeof fin[2] === 'number' ? num(fin[2], 0, 1e5) : null },
      });
    }
    list.sort((a, b) => a.since - b.since || (a.id < b.id ? -1 : 1));
    this.players = list;
    // Two people with the same flag are hard to tell apart: the later one gets another.
    const mine = list.findIndex((p) => p.me);
    if (mine > 0 && !this.race && list.slice(0, mine).some((p) => p.flag === this.look.flag)) {
      const free = FLAGS.findIndex((_, i) => !list.some((p) => !p.me && p.flag === i));
      if (free >= 0) { list[mine].flag = free; this.setLook({ ...this.look, flag: free }); }
    }
    const top = list[0], data = top && this.ch.members().find((m: Member) => m.id === top.id)?.data;
    if (top && !top.me && data) {
      if (data.cfg) this.rules = safeRules(data.cfg);
      const r = data.race as Record<string, unknown> | null | undefined;
      if (r && typeof r === 'object') this.race = { id: text(r.id, 16), go: r.go === true, rules: safeRules(r.rules), grid: Array.isArray(r.grid) ? r.grid.slice(0, MAX_CARS).map((x) => text(x, 40)) : [] };
      else if (data.cfg) this.race = null;
      if (Array.isArray(data.ai)) this.ai.cars = data.ai.slice(0, MAX_CARS).map((v, i) => { const key = 'ai' + i, old = this.seen.get(key); if (old && JSON.stringify(old.raw) === JSON.stringify(v)) return old.state; const state = unpackCar(v, now); this.seen.set(key, { raw: v, state }); return state; });
      if (Array.isArray(data.af)) this.ai.finish = data.af.slice(0, MAX_CARS).map((v) => (typeof v === 'number' ? num(v, 0, 1e5) : null));
    }
    // Leading passed to me, or the group changed size: say so.
    if (top?.me && (was !== top.id || this.announced !== list.length)) { this.announced = list.length; this.publish(); }
    if (!top?.me && this.announced) { this.announced = 0; this.lobby.set({ group: null, by: null, count: null, busy: null }); }
    this.onChange();
  }
  private announced = 0;

  // ---- race --------------------------------------------------------------
  /** Leader: call everyone to the grid. Computer cars go in front, people behind them in a random order. */
  call() {
    if (!this.leads) return;
    const people = this.players.slice(0, MAX_CARS).map((p) => p.id).sort(() => Math.random() - 0.5), ai = Math.min(this.rules.rivals, MAX_CARS - people.length);
    this.race = { id: newCode(), go: false, rules: { ...this.rules }, grid: [...Array.from({ length: ai }, (_, i) => 'ai' + i), ...people] };
    this.publish(); this.read();
  }
  go() { if (this.leads && this.race && !this.race.go) { this.race = { ...this.race, go: true }; this.publish(); this.onChange(); } }
  endRace() { if (this.leads && this.race) { this.race = null; this.publish(); this.onChange(); } }
  loaded(id: string) { this.ch.set({ rd: id, in: id, fin: null, s: null, it: null }); this.dropped = []; }
  private dropped: Drop[] = [];
  /** Tell the others about something left on the road. The last few are repeated, so nobody misses one. */
  drop(d: Drop) { if (!this.race) return; this.dropped = [...this.dropped, d].slice(-8); this.ch.set({ it: [this.race.id, ...this.dropped.map(packDrop)] }); }
  leaveRace() { this.ch.set({ in: null, s: null, ai: null, af: null }); }
  /** Everyone on the grid has built the map. */
  get ready() { const r = this.race; return !!r && this.players.filter((p) => r.grid.includes(p.id)).every((p) => p.loaded === r.id); }
  send(car: number[], ai: number[][] | null, aiFinish: (number | null)[] | null) { this.ch.set(ai ? { s: car, ai, af: aiFinish } : { s: car, ai: null, af: null }); }
  finished(time: number, best: number | null) { if (this.race) this.ch.set({ fin: [this.race.id, round(time, 3), best === null ? null : round(best, 3)] }); }

  leave() {
    this.onChange = () => {};
    this.lobby.set({ group: null, by: null, count: null, busy: null });
    this.ch.leave();
  }
}

/** Groups other people have open right now. */
export function openGroups(net: Net): { code: string; by: string; count: number; busy: boolean }[] {
  return net.lobby.members().filter((m) => !m.me && typeof m.data.group === 'string').map((m) => ({ code: cleanCode(String(m.data.group)), by: text(m.data.by, 16) || 'Driver', count: num(m.data.count, 1, 99, 1), busy: m.data.busy === true })).filter((g) => g.code).slice(0, 6);
}
