/** Everyone in a group shares one small object about themselves. Nothing is stored; leaving removes it. */
export interface Member { id: string; me: boolean; data: Record<string, unknown> }
export interface Channel {
  readonly name: string;
  members(): readonly Member[];
  /** Merge into my own object. null removes a field. */
  set(patch: Record<string, unknown>): void;
  onChange(f: () => void): void;
  onLost(f: () => void): void;
  leave(): void;
}
export interface Net {
  /** The room every visitor shares, used to list open groups. */
  readonly lobby: Channel;
  /** How long, in ms, the others may take to show up after joining. */
  readonly patience: number;
  join(name: string): Promise<Channel>;
}

/** The parts of the page host's `room` capability used here. */
interface Peer { peer: string; sameTab: boolean; kind: string; presence: Record<string, unknown> }
interface HostRoom {
  presence(p: Record<string, unknown>): Promise<void>;
  peers(): readonly Peer[];
  onPeers(f: () => void, err?: () => void): () => void;
  connected?(): boolean;
  leave?(): Promise<void>;
  join?(name: string): Promise<HostRoom>;
}

function overRoom(name: string, room: HostRoom): Channel {
  const change: (() => void)[] = [], lost: (() => void)[] = [];
  const off = room.onPeers(() => change.forEach((f) => f()), () => lost.forEach((f) => f()));
  return {
    name,
    members: () => room.peers().filter((p) => p.kind === 'viewer').map((p) => ({ id: p.peer, me: p.sameTab, data: p.presence })),
    set: (p) => { room.presence(p).catch(() => {}); },
    onChange: (f) => { change.push(f); }, onLost: (f) => { lost.push(f); },
    leave: () => { off(); void room.leave?.().catch(() => {}); },
  };
}

/** Our own small relay (server/serve.mjs), for playing outside the artifact page. */
class Relay {
  private readonly rooms = new Map<string, { channel: Channel; got(list: { id: string; data: Record<string, unknown> }[]): void; lost(): void }>();
  private constructor(private readonly ws: WebSocket, private readonly id: string) {
    ws.onmessage = (e) => { const m = JSON.parse(String(e.data)) as { room: string; list: { id: string; data: Record<string, unknown> }[] }; this.rooms.get(m.room)?.got(m.list); };
    ws.onclose = () => { for (const r of this.rooms.values()) r.lost(); };
  }
  static open(): Promise<Relay | null> {
    return new Promise((done) => {
      let ws: WebSocket;
      try { ws = new WebSocket(`${location.protocol === 'https:' ? 'wss' : 'ws'}://${location.host}/relay`); } catch { done(null); return; }
      const t = setTimeout(() => { ws.close(); done(null); }, 4000);
      ws.onerror = () => { clearTimeout(t); done(null); };
      ws.onmessage = (e) => { clearTimeout(t); try { done(new Relay(ws, (JSON.parse(String(e.data)) as { hello: string }).hello)); } catch { done(null); } };
    });
  }
  channel(name: string): Channel {
    const had = this.rooms.get(name);
    if (had) return had.channel;
    let list: Member[] = [{ id: this.id, me: true, data: {} }], mine: Record<string, unknown> = {}, timer = 0;
    const change: (() => void)[] = [], lost: (() => void)[] = [], tell = () => change.forEach((f) => f());
    const channel: Channel = {
      name, members: () => list,
      set: (p) => {
        mine = { ...mine, ...p };
        for (const k in mine) if (mine[k] === null) delete mine[k];
        list = list.map((m) => (m.me ? { ...m, data: mine } : m));
        // Coalesce: at most 30 messages a second.
        timer ||= window.setTimeout(() => { timer = 0; if (this.ws.readyState === 1 && this.rooms.has(name)) this.ws.send(JSON.stringify({ room: name, data: mine })); }, 33);
      },
      onChange: (f) => { change.push(f); }, onLost: (f) => { lost.push(f); },
      leave: () => { this.rooms.delete(name); if (this.ws.readyState === 1) this.ws.send(JSON.stringify({ room: name, leave: true })); },
    };
    this.rooms.set(name, { channel, got: (l) => { list = l.map((m) => (m.id === this.id ? { id: m.id, me: true, data: mine } : { id: m.id, me: false, data: m.data })); if (!list.some((m) => m.me)) list.push({ id: this.id, me: true, data: mine }); tell(); }, lost: () => lost.forEach((f) => f()) });
    this.ws.send(JSON.stringify({ room: name, data: mine }));
    return channel;
  }
}

let opening: Promise<Net | null> | null = null;
/** Connect once. null: this page cannot reach other players. */
export function openNet(): Promise<Net | null> {
  return (opening ??= connect().then((n) => { if (!n) opening = null; return n; }));
}
async function connect(): Promise<Net | null> {
  const host = (window as unknown as { claude?: { use?(n: string): Promise<unknown> } }).claude;
  if (host?.use) {
    const room = (await Promise.race([host.use('room').catch(() => null), new Promise((r) => setTimeout(r, 15000, null))])) as HostRoom | null;
    if (!room?.join) return null;
    // The first answer takes a moment; without one this viewer is not let in.
    for (let i = 0; i < 40 && !(room.connected?.() ?? true); i++) await new Promise((r) => setTimeout(r, 200));
    if (!(room.connected?.() ?? true)) return null;
    return { patience: 4000, lobby: overRoom('lobby', room), join: async (name) => overRoom(name, await room.join!(name)) };
  }
  // Pages from server/serve.mjs say that a relay is there. Everywhere else browsers connect directly.
  if (document.querySelector('meta[name="relay"]')) {
    const relay = await Relay.open();
    return relay && { patience: 3000, lobby: relay.channel('lobby'), join: async (name) => relay.channel(name) };
  }
  return (await import('./p2p')).p2pNet();
}
