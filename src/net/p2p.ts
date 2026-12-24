import { joinRoom } from 'trystero';
import type { Channel, Member, Net } from './channel';

type Data = Record<string, unknown>;
/** d: my own object. h: whose messages reach me directly. f: objects passed on for others. */
type Wire = { d?: Data; h?: string[]; f?: Record<string, Data> };

const APP = 'rustline-canyon-racing-1';
/** Only for the tests, and only on this computer: a local meeting point instead of the public ones. */
const local = () => (['localhost', '127.0.0.1'].includes(location.hostname) ? new URLSearchParams(location.search).get('meet') : null);
const plain = (v: unknown): v is Data => !!v && typeof v === 'object' && !Array.isArray(v);

/**
 * Browser to browser over WebRTC, no account and no server of ours. Public Nostr relays only introduce the
 * players to each other, encrypted with the group code; after that the game talks directly.
 */
function open(name: string, code: string): Channel {
  const at = local();
  const room = joinRoom({ appId: APP, password: code, identity: 'none', ...(at ? { relayConfig: { urls: [at] } } : {}) }, name);
  const wire = room.makeAction<any>('s'), change: (() => void)[] = [], tell = () => change.forEach((f) => f());
  let me = 'me', mine: Data = {}, timer = 0, sending = false, dirty = false, left = false, beat = 0;
  const others = new Map<string, { data: Data; direct: boolean; seen: number }>();
  /** What each neighbour can hear by itself. */
  const hears = new Map<string, Set<string>>();
  let list: Member[] = [];
  const build = () => { list = [{ id: me, me: true, data: mine }, ...[...others].map(([id, o]) => ({ id, me: false, data: o.data }))]; tell(); };

  const send = (target?: string) => {
    if (left) return;
    if (sending && !target) { dirty = true; return; }
    const direct = [...others].filter(([, o]) => o.direct).map(([id]) => id), msg: Wire = { d: mine };
    // Now and then say who I hear, so neighbours know whom to pass on.
    if (target || beat++ % 15 === 0) msg.h = direct;
    const missing = new Set<string>();
    for (const [peer, set] of hears) for (const id of direct) if (id !== peer && !set.has(id)) missing.add(id);
    if (missing.size) msg.f = Object.fromEntries([...missing].map((id) => [id, others.get(id)!.data]));
    if (target) { void wire.send(msg, { target }).catch(() => {}); return; }
    sending = true;
    void wire.send(msg).catch(() => {}).then(() => { sending = false; if (dirty) { dirty = false; send(); } });
  };
  const queue = () => { timer ||= window.setTimeout(() => { timer = 0; send(); }, 33); };

  wire.onMessage((m: Wire, { peerId }: { peerId: string }) => {
    if (!plain(m)) return;
    const now = Date.now();
    if (plain(m.d)) others.set(peerId, { data: m.d, direct: true, seen: now });
    if (Array.isArray(m.h)) hears.set(peerId, new Set(m.h.filter((x) => typeof x === 'string').slice(0, 20)));
    if (plain(m.f)) for (const [id, d] of Object.entries(m.f).slice(0, 12)) if (id !== me && plain(d) && !others.get(id)?.direct) others.set(id, { data: d, direct: false, seen: now });
    build();
  });
  room.onPeerJoin(({ peerId }) => { send(peerId); });
  room.onPeerLeave(({ peerId }) => { others.delete(peerId); hears.delete(peerId); build(); });
  void room.getSelf().then((s) => { me = s.peerId; others.delete(me); build(); });
  // A quiet heartbeat keeps the "who hears whom" lists fresh in the lobby and drops passed-on players who left.
  const pulse = window.setInterval(() => {
    beat = 0; send();
    let gone = false;
    for (const [id, o] of others) if (!o.direct && Date.now() - o.seen > 6000) { others.delete(id); gone = true; }
    if (gone) build();
  }, 2000);
  const leave = () => { if (left) return; left = true; clearInterval(pulse); clearTimeout(timer); void room.leave().catch(() => {}); };
  addEventListener('pagehide', leave);
  build();
  return {
    name, members: () => list,
    set: (p) => { mine = { ...mine, ...p }; for (const k in mine) if (mine[k] === null || mine[k] === undefined) delete mine[k]; build(); queue(); },
    onChange: (f) => { change.push(f); }, onLost: () => {},
    leave: () => { removeEventListener('pagehide', leave); leave(); },
  };
}

/** On the open internet groups are not listed: only the code or the link leads to one. */
const nobody: Channel = { name: 'lobby', members: () => [], set: () => {}, onChange: () => {}, onLost: () => {}, leave: () => {} };
export const p2pNet = (): Net | null => (typeof RTCPeerConnection === 'undefined' ? null : { lobby: nobody, patience: 20000, join: async (name) => open(name, name) });
