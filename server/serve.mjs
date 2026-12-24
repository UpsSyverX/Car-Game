// Serves the built game and passes messages between players in the same group.
//   npm run build && npm run play        then open http://<this computer>:8080 on every device
import { createServer } from 'node:http';
import { readFile } from 'node:fs/promises';
import { extname, join, normalize } from 'node:path';
import { fileURLToPath } from 'node:url';
import { randomUUID } from 'node:crypto';
import { WebSocketServer } from 'ws';

const root = fileURLToPath(new URL('../dist/', import.meta.url)), port = Number(process.env.PORT) || 8080;
const types = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css' };
const http = createServer(async (req, res) => {
  const path = normalize(decodeURIComponent(new URL(req.url, 'http://x').pathname)).replace(/^([/\\]|\.\.[/\\])+/, '') || 'index.html';
  try { let body = await readFile(join(root, path)); if (path === 'index.html') body = String(body).replace('<head>', '<head><meta name="relay" content="1" />'); res.writeHead(200, { 'content-type': types[extname(path)] ?? 'application/octet-stream' }).end(body); }
  catch { res.writeHead(404).end('Not found'); }
});

/** room name -> member id -> { ws, data } */
const rooms = new Map();
const wss = new WebSocketServer({ server: http, path: '/relay', maxPayload: 8192 });
const dirty = new Set();
wss.on('connection', (ws) => {
  const id = randomUUID().slice(0, 12), mine = new Set();
  const leave = (name) => { const r = rooms.get(name); if (r?.delete(id)) { if (r.size) dirty.add(name); else rooms.delete(name); } mine.delete(name); };
  ws.send(JSON.stringify({ hello: id }));
  ws.on('message', (raw) => {
    let m;
    try { m = JSON.parse(raw); } catch { return; }
    if (typeof m?.room !== 'string' || m.room.length > 48) return;
    if (m.leave) { leave(m.room); return; }
    if (typeof m.data !== 'object' || !m.data || (!mine.has(m.room) && mine.size >= 4)) return;
    const r = rooms.get(m.room) ?? rooms.set(m.room, new Map()).get(m.room);
    if (!r.has(id) && r.size >= 40) return;
    mine.add(m.room); r.set(id, { ws, data: m.data }); dirty.add(m.room);
  });
  ws.on('close', () => [...mine].forEach(leave));
  ws.on('error', () => ws.close());
});
// Everyone gets the whole room, at most 30 times a second.
setInterval(() => {
  for (const name of dirty) {
    const r = rooms.get(name);
    if (!r) continue;
    const msg = JSON.stringify({ room: name, list: [...r].map(([id, m]) => ({ id, data: m.data })) });
    for (const { ws } of r.values()) if (ws.readyState === 1 && ws.bufferedAmount < 1e6) ws.send(msg);
  }
  dirty.clear();
}, 33);
http.listen(port, () => console.log(`Scrapdash on http://localhost:${port}`));
