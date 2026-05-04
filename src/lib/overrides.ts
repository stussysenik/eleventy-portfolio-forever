/**
 * Override/Patch System
 * Merges staged CMS changes on top of canonical data
 * Ported from stussysenik/portfolio-forever (overrides.ts)
 */

export function mergePatch<T extends Record<string, any>>(
  base: T,
  patch: Partial<T>,
): T {
  if (base && patch) {
    return { ...base, ...patch };
  }
  return (patch as T) || base;
}

export function applyOverrides(
  _table: string,
  data: any[] | Record<string, any>,
  overrides: Record<string, { patch: any }> | null,
): any {
  if (!overrides) return data;

  if (Array.isArray(data)) {
    const merged = [...data];
    for (const [key, change] of Object.entries(overrides)) {
      const id = key.split(":").pop();
      const existingIdx = merged.findIndex(
        (item) => (item._id || item.id) === id,
      );
      if (existingIdx >= 0) {
        merged[existingIdx] = mergePatch(merged[existingIdx], change.patch);
      } else {
        merged.push(change.patch);
      }
    }
    return merged;
  }

  const singletonKey = Object.keys(overrides)[0];
  if (singletonKey && overrides[singletonKey]) {
    return mergePatch(data, overrides[singletonKey].patch);
  }

  return data;
}
