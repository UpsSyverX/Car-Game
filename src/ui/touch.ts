import type { Input } from '../core/input';
import { clamp } from '../core/math';
import { el } from './dom';

/** Finger travel from the centre to the rim, in pixels. */
const TRAVEL = 56;
const curve = (v: number) => Math.sign(v) * Math.min(1, Math.abs(v) * 1.1) ** 1.25;

export function touchControls(input: Input, pause: () => void, reset: () => void) {
  // The whole left side steers: the stick appears wherever the thumb lands.
  const knob = el('i'), stick = el('div.stick', {}, knob), zone = el('div.steer', { 'aria-label': 'Steer' }, stick), t = input.touch;
  let id = -1, cx = 0, cy = 0;
  // While the game lies on its side, its x axis runs down the screen and its y axis to the left.
  const at = (e: PointerEvent): [number, number] => (t.turned ? [e.clientY, -e.clientX] : [e.clientX, e.clientY]);
  const move = (e: PointerEvent) => {
    const [px, py] = at(e), round = t.mode === 'round';
    let x = px - cx, y = round ? py - cy : 0;
    // Past the rim the centre follows, so turning back reacts at once.
    const l = Math.hypot(x, y);
    if (l > TRAVEL) { const k = 1 - TRAVEL / l; cx += x * k; cy += y * k; x -= x * k; y -= y * k; }
    x /= TRAVEL; y /= TRAVEL;
    t.steer = Math.abs(x) < (round ? 0.1 : 0.06) ? 0 : curve(x);
    if (round) {
      t.back = clamp((y - 0.3) / 0.4, 0, 1);
      // Full gas from half way up. Held level to the side, the car keeps rolling through the corner.
      t.gas = t.back ? 0 : Math.max(clamp((-y - 0.08) / 0.4, 0, 1), Math.abs(x) > 0.35 ? 0.55 : 0);
    }
    knob.style.transform = `translate(${x * 38}px, ${y * 38}px)`;
  };
  const release = () => {
    id = -1; t.steer = t.gas = t.back = 0;
    knob.style.transform = stick.style.left = stick.style.top = ''; stick.classList.remove('held');
  };
  zone.addEventListener('pointerdown', (e) => {
    if (id !== -1) return;
    id = e.pointerId; zone.setPointerCapture(id); [cx, cy] = at(e);
    const r = zone.getBoundingClientRect(), [x, y] = t.turned ? [e.clientY - r.top, r.right - e.clientX] : [e.clientX - r.left, e.clientY - r.top];
    stick.style.left = x + 'px'; stick.style.top = y + 'px'; stick.classList.add('held');
    move(e);
  });
  zone.addEventListener('pointermove', (e) => { if (e.pointerId === id) move(e); });
  for (const n of ['pointerup', 'pointercancel', 'lostpointercapture'] as const) zone.addEventListener(n, (e) => { if (e.pointerId === id) release(); });

  const hold = (cls: string, text: string, key: 'brake' | 'drift' | 'nitro') => {
    const b = el('button.' + cls, { type: 'button' }, text);
    const set = (v: boolean) => { input.touch[key] = v; b.classList.toggle('on', v); };
    b.addEventListener('pointerdown', (e) => { b.setPointerCapture(e.pointerId); set(true); });
    b.addEventListener('pointerup', () => set(false));
    b.addEventListener('pointercancel', () => set(false));
    b.addEventListener('contextmenu', (e) => e.preventDefault());
    return b;
  };
  return el('div.touch', { hidden: true }, zone, hold('t-drift', 'Drift', 'drift'), hold('t-nitro', 'Nitro', 'nitro'), hold('t-brake', 'Brake', 'brake'),
    el('button.t-pause', { type: 'button', onclick: pause }, 'II'), el('button.t-reset', { type: 'button', onclick: reset, 'aria-label': 'Reset car' }, 'R'));
}
