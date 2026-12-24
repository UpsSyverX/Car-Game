type Attrs = Record<string, string | boolean | ((e: Event) => void)>;

/** Tiny element factory: el('button.btn.main', { onclick }, 'Start'). */
export function el<K extends keyof HTMLElementTagNameMap = 'div'>(spec: string, attrs: Attrs = {}, ...kids: (Node | string)[]): HTMLElementTagNameMap[K] {
  const [tag, ...cls] = spec.split('.');
  const e = document.createElement(tag || 'div');
  if (cls.length) e.className = cls.join(' ');
  for (const [k, v] of Object.entries(attrs)) {
    if (typeof v === 'function') e.addEventListener(k.replace(/^on/, ''), v);
    else if (typeof v === 'boolean') e.toggleAttribute(k, v);
    else e.setAttribute(k, v);
  }
  e.append(...kids);
  return e as HTMLElementTagNameMap[K];
}

/** Restart a CSS animation class. */
export function replay(e: HTMLElement, cls: string) {
  e.classList.remove(cls);
  void e.offsetWidth;
  e.classList.add(cls);
}
