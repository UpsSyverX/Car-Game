/**
 * Ads for the game sites that pay for them. Each site has its own script; a build carries exactly one of them,
 * chosen by VITE_PORTAL (see tools/pack.mjs). The normal build has none and loads nothing from anybody.
 */
interface Site {
  /** Load and start the site's script. */
  start(): Promise<void>;
  /** Ask for one full-screen ad. `shown` is called when it really appears; the promise ends when it is over, or there was none. */
  show(shown: () => void): Promise<void>;
  ready?(): void;
  playing?(on: boolean): void;
}
type Fn = (...a: any[]) => any; // eslint-disable-line @typescript-eslint/no-explicit-any
type Bag = Record<string, any>; // eslint-disable-line @typescript-eslint/no-explicit-any
const W = window as unknown as Bag;
const PORTAL: string = import.meta.env.VITE_PORTAL ?? '', ID: string = import.meta.env.VITE_PORTAL_ID ?? '', ID2: string = import.meta.env.VITE_PORTAL_ID2 ?? '';

const script = (src: string) => new Promise<void>((ok, no) => { const s = document.createElement('script'); s.src = src; s.async = true; s.onload = () => ok(); s.onerror = () => no(new Error('blocked: ' + src)); document.head.append(s); });

function crazygames(): Site {
  const sdk = () => W.CrazyGames.SDK as { ad: { requestAd: Fn }; game: Record<string, Fn | undefined> };
  return {
    async start() { await script('https://sdk.crazygames.com/crazygames-sdk-v3.js'); await W.CrazyGames.SDK.init(); sdk().game.loadingStart?.(); },
    ready() { sdk().game.loadingStop?.(); },
    playing(on) { sdk().game[on ? 'gameplayStart' : 'gameplayStop']?.(); },
    show: (shown) => new Promise((done) => sdk().ad.requestAd('midgame', { adStarted: shown, adFinished: () => done(), adError: () => done() })),
  };
}
function gamepix(): Site {
  return {
    async start() { await script('https://integration.gamepix.com/sdk/v3/gamepix.sdk.js'); },
    ready() { const g = W.GamePix; g.loading?.(100); void (g.loaded ? g.loaded() : g.lifecycle?.loaded?.()); },
    // This site does not say when an ad appears, so the game waits from the request on, as its manual asks.
    async show(shown) { shown(); await W.GamePix.interstitialAd(); },
  };
}
function y8(): Site {
  let api: { init: Fn; showAd: Fn };
  return {
    async start() { await script('https://cdn.y8.com/minimal-sdk/2-0/y8.min.js'); api = W.y8.sdk(); await api.init({ appId: ID, autoLogin: false }, { gameId: ID2, preloadAdBreaks: 'on', sound: 'on' }); },
    show: (shown) => new Promise((done) => { void Promise.resolve(api.showAd({ type: 'next', name: 'next-race', beforeAd: shown, afterAd: () => done(), adBreakDone: () => done() })).catch(() => done()); }),
  };
}
function lagged(): Site {
  return {
    async start() { await script('https://lagged.com/api/rev-share/lagged.js'); W.LaggedAPI.init(ID, ID2); },
    show: (shown) => new Promise((done) => { shown(); W.LaggedAPI.APIAds.show(() => done()); }),
  };
}
/** Two networks that share one way of doing it: events from a global options object. */
function network(src: string, options: string, call: () => unknown): Site {
  let began = () => {}, over = () => {};
  return {
    start: () => new Promise((ok, no) => {
      W[options] = { gameId: ID, onEvent: (e: { name: string }) => { if (e.name === 'SDK_READY') ok(); else if (e.name === 'SDK_GAME_PAUSE') began(); else if (e.name === 'SDK_GAME_START') over(); } };
      script(src).catch(no);
    }),
    show: (shown) => new Promise((done) => { began = shown; over = done; void Promise.resolve(call()).catch(() => done()); }),
  };
}
function playgama(): Site {
  let began = () => {}, over = () => {};
  const tell = (m: string) => void Promise.resolve(W.bridge.platform.sendMessage(m)).catch(() => {});
  return {
    async start() {
      await script('https://bridge.playgama.com/v2/stable/playgama-bridge.js'); await W.bridge.initialize();
      W.bridge.advertisement.on('interstitial_state_changed', (s: string) => { if (s === 'opened') began(); else if (s === 'closed' || s === 'failed') over(); });
    },
    ready() { tell('game_ready'); },
    playing(on) { tell(on ? 'gameplay_started' : 'gameplay_stopped'); },
    show: (shown) => new Promise((done) => { began = shown; over = done; W.bridge.advertisement.showInterstitial(); }),
  };
}

const site: Site | null =
  PORTAL === 'crazygames' ? crazygames() : PORTAL === 'gamepix' ? gamepix() : PORTAL === 'y8' ? y8() : PORTAL === 'lagged' ? lagged() : PORTAL === 'playgama' ? playgama()
  : PORTAL === 'gamemonetize' ? network('https://api.gamemonetize.com/sdk.js', 'SDK_OPTIONS', () => W.sdk.showBanner())
  : PORTAL === 'gamedistribution' ? network('https://html5.api.gamedistribution.com/main.min.js', 'GD_OPTIONS', () => W.gdsdk.showAd('interstitial')) : null;

/** Least time between two ads, seconds. The sites have their own limits on top. */
const REST = 180;
const limit = (p: Promise<unknown>, ms: number) => Promise.race([p, new Promise((_, no) => setTimeout(() => no(new Error('too slow')), ms))]);

export class Ads {
  /** True while an ad covers the game. */
  open = false;
  onOpen: (open: boolean) => void = () => {};
  private works = false; private busy = false; private last = -Infinity; private on = false; private loaded = false;

  constructor() {
    // An ad blocker or a dead script must never keep anyone from playing.
    if (site) limit(site.start(), 12000).then(() => { this.works = true; if (this.loaded) this.safe(() => site.ready?.()); if (this.on) this.safe(() => site.playing?.(true)); }, (e) => console.info('No ads:', String(e)));
  }
  private safe(f: () => void) { if (this.works) try { f(); } catch { /* the site's own trouble */ } }
  ready() { this.loaded = true; this.safe(() => site?.ready?.()); }
  playing(on: boolean) { if (on === this.on) return; this.on = on; this.safe(() => site?.playing?.(on)); }

  /** At a natural break, after a finished race. Resolves when the game may go on, with or without an ad. */
  async break(): Promise<void> {
    const now = performance.now() / 1000;
    if (!site || !this.works || this.busy || now - this.last < REST) return;
    this.busy = true;
    const end = () => { this.busy = false; if (this.open) { this.open = false; this.onOpen(false); } };
    let seen!: () => void;
    const appeared = new Promise<void>((ok) => { seen = ok; });
    // It may also appear late, when the next race has begun: the game stops for it then as well.
    const over = limit(Promise.resolve().then(() => site.show(() => { if (this.busy && !this.open) { this.open = true; this.last = now; this.onOpen(true); } seen(); })), 120000).then(end, end);
    // Nothing for five seconds means there is no ad today.
    await Promise.race([over, appeared, new Promise((ok) => setTimeout(ok, 5000))]);
    if (this.open) await over;
  }
}
/** Sites with ads do not want links that lead away from them: friends use the code there. */
export const LINKS = !site;
