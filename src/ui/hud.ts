import type { Car } from '../game/car';
import { formatTime, type Entry } from '../game/race';
import { el, replay } from './dom';

const suffix = (n: number) => (n === 1 ? 'ST' : n === 2 ? 'ND' : n === 3 ? 'RD' : 'TH');

export class Hud {
  private readonly posN = document.createTextNode('6');
  private readonly posS = el('sup', {}, 'TH');
  private readonly posT = el('span', {}, '/ 6');
  private readonly speed = document.createTextNode('0');
  private readonly bar = el('i');
  private readonly nitro = el('div.nitro', { role: 'meter', 'aria-label': 'Nitro' }, this.bar);
  private readonly lapN = document.createTextNode('');
  private readonly lapS = el('small');
  private readonly timeN = document.createTextNode('');
  private readonly timeS = el('small');
  private readonly pop = el('div.hud-pop');
  private readonly ban = el('div.banner');
  private readonly count = el('div.count', { 'aria-live': 'assertive' });
  readonly root = el('div.hud', { hidden: true },
    el('div.hud-pos', {}, this.posN, this.posS, this.posT),
    el('div.hud-speed', {}, this.speed, el('span', {}, 'km/h'), this.nitro, el('div.nitro-label', {}, 'Nitro')),
    el('div.hud-lap', {}, this.lapN, this.lapS),
    el('div.hud-time', {}, this.timeN, this.timeS),
    this.pop, this.ban, this.count);

  private set(n: Text | HTMLElement, v: string) {
    if (n instanceof Text) { if (n.data !== v) n.data = v; }
    else if (n.textContent !== v) n.textContent = v;
  }

  update(car: Car, e: Entry, place: number, total: number, laps: number, time: number) {
    this.set(this.posN, String(place)); this.set(this.posS, suffix(place)); this.set(this.posT, '/ ' + total);
    this.set(this.speed, String(Math.round(car.speed * 3.6)));
    this.bar.style.transform = `scaleX(${car.nitro.toFixed(3)})`;
    this.nitro.classList.toggle('on', car.boosting);
    this.set(this.lapN, `Lap ${Math.min(e.lap, laps)}/${laps}`);
    this.root.classList.toggle('wrong', e.off || e.wrongWay > 0.8);
    this.set(this.lapS, e.off ? 'Off course, R to go back' : e.wrongWay > 0.8 ? 'Wrong way' : e.laps.length ? 'Best ' + formatTime(Math.min(...e.laps)) : '');
    this.set(this.timeN, formatTime(Math.max(0, (e.finish ?? time) - (e.finish !== null ? e.lapStart - e.laps[e.laps.length - 1] : e.lapStart))));
    this.set(this.timeS, 'Total ' + formatTime(e.finish ?? time));
  }

  private readonly note = el('div.hud-wait');
  /** A line that stays until it is replaced; '' clears it. */
  wait(text: string) { if (!this.note.parentNode) this.root.append(this.note); this.set(this.note, text); }
  toast(text: string) { this.pop.textContent = text; replay(this.pop, 'show'); }
  banner(text: string) { this.ban.textContent = text; replay(this.ban, 'show'); }
  tick(text: string) { this.count.textContent = text; replay(this.count, 'tick'); }
  clear() { this.pop.classList.remove('show'); this.ban.classList.remove('show'); this.count.classList.remove('tick'); this.count.textContent = this.ban.textContent = this.pop.textContent = ''; }
}
