/** Small saved settings. Storage can be blocked (private windows, embedded pages); the game must still start. */
// The game was called Rustline at first; what was saved then still counts.
export const store = {
  get(key: string): string | null { try { return localStorage.getItem(`scrapdash.${key}`) ?? localStorage.getItem(`rustline.${key}`); } catch { return null; } },
  set(key: string, value: string) { try { localStorage.setItem(`scrapdash.${key}`, value); } catch { /* not saved */ } },
};
