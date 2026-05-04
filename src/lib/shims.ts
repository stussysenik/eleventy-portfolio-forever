/**
 * Shims — Browser/router abstraction layer
 * Ported from stussysenik/portfolio-forever (app-shims.ts)
 */

export const browser = typeof window !== "undefined";

export function goto(url: string) {
  if (browser) {
    window.location.href = url;
  }
}

export function replaceState(url: string, state?: any) {
  if (browser && window.history) {
    window.history.replaceState(state, "", url);
  }
}

export function pushState(url: string, state?: any) {
  if (browser && window.history) {
    window.history.pushState(state, "", url);
  }
}

export function getSearchParam(key: string): string | null {
  if (!browser) return null;
  const params = new URLSearchParams(window.location.search);
  return params.get(key);
}

export function setSearchParam(key: string, value: string) {
  if (!browser) return;
  const params = new URLSearchParams(window.location.search);
  params.set(key, value);
  replaceState(`?${params.toString()}`);
}
