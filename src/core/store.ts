/** Small saved settings. Storage can be blocked (private windows, embedded pages); the game must still start. */
export const store = {
  get(key: string): string | null { try { return localStorage.getItem(`rustline.${key}`); } catch { return null; } },
  set(key: string, value: string) { try { localStorage.setItem(`rustline.${key}`, value); } catch { /* not saved */ } },
};
