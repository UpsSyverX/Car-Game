import type { Input } from '../core/input';
import { clamp } from '../core/math';
import { el } from './dom';

/** Finger travel for full lock, in pixels. */
const TRAVEL = 58;

export function touchControls(input: Input, pause: () => void, reset: () => void) {
  // The whole left side steers: the stick appears wherever the thumb lands.
  const knob = el('i'), stick = el('div.stick', {}, knob), zone = el('div.steer', { 'aria-label': 'Steer' }, stick);
  let id = -1, from = 0;
  // While the game lies on its side, its x axis runs down the screen.
  const along = (e: PointerEvent) => (input.touch.turned ? e.clientY : e.clientX);
  const move = (e: PointerEvent) => {
    let d = along(e) - from;
    // Past full lock the centre follows, so turning back reacts at once.
    if (Math.abs(d) > TRAVEL) { from += d - Math.sign(d) * TRAVEL; d = Math.sign(d) * TRAVEL; }
    const v = clamp(d / TRAVEL, -1, 1);
    input.touch.steer = Math.abs(v) < 0.06 ? 0 : Math.sign(v) * Math.abs(v) ** 1.25;
    knob.style.transform = `translateX(${v * 38}px)`;
  };
  zone.addEventListener('pointerdown', (e) => {
    if (id !== -1) return;
    id = e.pointerId; zone.setPointerCapture(id); from = along(e);
    const r = zone.getBoundingClientRect(), [x, y] = input.touch.turned ? [e.clientY - r.top, r.right - e.clientX] : [e.clientX - r.left, e.clientY - r.top];
    stick.style.left = x + 'px'; stick.style.top = y + 'px'; stick.classList.add('held');
    move(e);
  });
  zone.addEventListener('pointermove', (e) => { if (e.pointerId === id) move(e); });
  const end = (e: PointerEvent) => {
    if (e.pointerId !== id) return;
    id = -1; input.touch.steer = 0; knob.style.transform = stick.style.left = stick.style.top = ''; stick.classList.remove('held');
  };
  zone.addEventListener('pointerup', end);
  zone.addEventListener('pointercancel', end);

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
