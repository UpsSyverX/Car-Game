import { clamp } from './math';
import type { Controls } from '../game/car';

/** Touch steering: a round stick that also drives and brakes, or a sideways slider with automatic gas. */
export type StickMode = 'round' | 'slider';
export type Action = 'pause' | 'reset' | 'lab' | 'demo' | 'mute' | 'item';
const ACTIONS: Record<string, Action> = { Escape: 'pause', KeyP: 'pause', KeyR: 'reset', KeyG: 'lab', KeyV: 'demo', KeyM: 'mute', KeyE: 'item', Enter: 'item' };
const DRIVE = new Set(['KeyW', 'KeyA', 'KeyS', 'KeyD', 'ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'Space', 'ShiftLeft', 'ShiftRight']);

/** Keyboard, gamepad and touch folded into one set of controls. */
export class Input {
  private readonly keys = new Set<string>();
  readonly touch = { active: false, turned: false, mode: 'round' as StickMode, gas: 0, back: 0, steer: 0, brake: false, drift: false, nitro: false };
  onAction: (a: Action) => void = () => {};
  /** While false, driving keys keep their normal meaning (menus, scrolling). */
  driving = false;
  private padWas: boolean[] = [];

  constructor() {
    addEventListener('keydown', (e) => {
      if (e.ctrlKey || e.metaKey || e.altKey) return;
      if (this.driving && DRIVE.has(e.code)) e.preventDefault();
      this.keys.add(e.code);
      const a = ACTIONS[e.code];
      if (a && !e.repeat) this.onAction(a);
    });
    addEventListener('keyup', (e) => this.keys.delete(e.code));
    addEventListener('blur', () => this.keys.clear());
  }

  private down(...codes: string[]) { return codes.some((c) => this.keys.has(c)); }

  read(out: Controls) {
    const left = this.down('KeyA', 'ArrowLeft'), right = this.down('KeyD', 'ArrowRight');
    out.steer = +right - +left;
    out.throttle = +this.down('KeyW', 'ArrowUp');
    out.brake = +this.down('KeyS', 'ArrowDown');
    out.drift = this.down('Space');
    out.nitro = this.down('ShiftLeft', 'ShiftRight');

    const t = this.touch;
    if (t.active) {
      if (t.steer) out.steer = t.steer;
      if (t.mode === 'round') { out.throttle = Math.max(out.throttle, t.gas); out.brake = Math.max(out.brake, t.back); }
      else if (t.brake) out.brake = 1;
      else out.throttle = 1; // the slider accelerates by itself
      out.drift ||= t.drift;
      out.nitro ||= t.nitro;
    }

    const pad = navigator.getGamepads?.().find((p) => p?.connected);
    if (pad) {
      const b = (i: number) => pad.buttons[i]?.value ?? 0, x = pad.axes[0] ?? 0;
      const dead = Math.abs(x) < 0.12 ? 0 : (x - Math.sign(x) * 0.12) / 0.88;
      const dpad = b(15) - b(14);
      if (dead || dpad) out.steer = clamp(dead + dpad, -1, 1);
      out.throttle = Math.max(out.throttle, b(7));
      out.brake = Math.max(out.brake, b(6));
      out.drift ||= b(0) > 0.5 || b(5) > 0.5;
      out.nitro ||= b(1) > 0.5 || b(2) > 0.5;
    }
  }

  /** Edge-triggered pad buttons, polled once per frame so they also work in menus. */
  poll() {
    const pad = navigator.getGamepads?.().find((p) => p?.connected);
    if (!pad) return;
    const now = pad.buttons.map((b) => b.pressed), hit = (i: number) => now[i] && !this.padWas[i];
    if (hit(9)) this.onAction('pause');
    if (hit(3)) this.onAction('reset');
    if (hit(8)) this.onAction('lab');
    if (hit(4)) this.onAction('item');
    if (hit(0) && !this.driving) (document.activeElement as HTMLElement | null)?.click?.();
    this.padWas = now;
  }
}
