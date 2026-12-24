import type { Input } from '../core/input';
import { clamp } from '../core/math';
import { el } from './dom';

export function touchControls(input: Input, pause: () => void, reset: () => void) {
  const knob = el('i'), stick = el('div.stick', { 'aria-label': 'Steer' }, knob);
  let id = -1;
  const move = (e: PointerEvent) => {
    const r = stick.getBoundingClientRect(), v = clamp((e.clientX - r.left - r.width / 2) / (r.width * 0.34), -1, 1);
    input.touch.steer = Math.abs(v) < 0.08 ? 0 : v;
    knob.style.transform = `translateX(${v * r.width * 0.29}px)`;
  };
  stick.addEventListener('pointerdown', (e) => { id = e.pointerId; stick.setPointerCapture(id); move(e); });
  stick.addEventListener('pointermove', (e) => { if (e.pointerId === id) move(e); });
  const end = (e: PointerEvent) => { if (e.pointerId === id) { id = -1; input.touch.steer = 0; knob.style.transform = ''; } };
  stick.addEventListener('pointerup', end);
  stick.addEventListener('pointercancel', end);

  const hold = (cls: string, text: string, key: 'brake' | 'drift' | 'nitro') => {
    const b = el('button.' + cls, { type: 'button' }, text);
    const set = (v: boolean) => { input.touch[key] = v; b.classList.toggle('on', v); };
    b.addEventListener('pointerdown', (e) => { b.setPointerCapture(e.pointerId); set(true); });
    b.addEventListener('pointerup', () => set(false));
    b.addEventListener('pointercancel', () => set(false));
    b.addEventListener('contextmenu', (e) => e.preventDefault());
    return b;
  };
  return el('div.touch', { hidden: true }, stick, hold('t-drift', 'Drift', 'drift'), hold('t-nitro', 'Nitro', 'nitro'), hold('t-brake', 'Brake', 'brake'),
    el('button.t-pause', { type: 'button', onclick: pause }, 'II'), el('button.t-reset', { type: 'button', onclick: reset, 'aria-label': 'Reset car' }, 'R'));
}
