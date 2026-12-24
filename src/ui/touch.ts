import type { Input } from '../core/input';
import { clamp } from '../core/math';
import { el } from './dom';

/** Finger travel from the centre to full lock, in pixels. */
const TRAVEL = 50;
const curve = (v: number) => Math.sign(v) * Math.min(1, Math.abs(v) * 1.1) ** 1.25;

export function touchControls(input: Input, pause: () => void, reset: () => void) {
  // The stick stays put. The whole left side reads as one big stick around its middle, so a thumb that has
  // wandered up the screen still means gas, and braking starts only below the middle.
  const knob = el('i'), stick = el('div.stick', {}, knob), zone = el('div.steer', { 'aria-label': 'Steer' }, stick), t = input.touch;
  let id = -1;
  const move = (e: PointerEvent) => {
    const r = stick.getBoundingClientRect(), dx = e.clientX - r.left - r.width / 2, dy = e.clientY - r.top - r.height / 2, round = t.mode === 'round';
    // While the game lies on its side, its x axis runs down the screen and its y axis to the left.
    const [px, py] = t.turned ? [dy, -dx] : [dx, dy], x = clamp(px / TRAVEL, -1, 1), y = round ? clamp(py / TRAVEL, -1, 1) : 0;
    t.steer = Math.abs(x) < (round ? 0.1 : 0.06) ? 0 : curve(x);
    if (round) {
      t.back = clamp((y - 0.12) / 0.4, 0, 1);
      // Full gas from a third of the way up. Held level to the side, the car keeps rolling through the corner.
      t.gas = t.back ? 0 : Math.max(clamp(-y / 0.35, 0, 1), Math.abs(x) > 0.35 ? 0.55 : 0);
    }
    const l = Math.max(1, Math.hypot(x, y));
    knob.style.transform = `translate(${(x / l) * 38}px, ${(y / l) * 38}px)`;
  };
  const release = () => { id = -1; t.steer = t.gas = t.back = 0; knob.style.transform = ''; stick.classList.remove('held'); };
  zone.addEventListener('pointerdown', (e) => {
    if (id !== -1) return;
    id = e.pointerId; zone.setPointerCapture(id); stick.classList.add('held');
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
