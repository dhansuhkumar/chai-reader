/**
 * Platform Storage Adapter
 * ─────────────────────────────────────────────────────────────────────────────
 * Capacitor swap point: when packaging for iOS/Android via Capacitor, replace
 * the web localStorage implementation below with @capacitor/preferences:
 *
 *   import { Preferences } from '@capacitor/preferences';
 *   export const storage = {
 *     get: (key) => Preferences.get({ key }).then(r => r.value),
 *     set: (key, value) => Preferences.set({ key, value }),
 *     remove: (key) => Preferences.remove({ key }),
 *   };
 *
 * The call sites (wishlist, recently viewed, etc.) never need to change.
 * ─────────────────────────────────────────────────────────────────────────────
 */

const isServer = typeof window === "undefined";

export const storage = {
  get(key: string): string | null {
    if (isServer) return null;
    try {
      return localStorage.getItem(key);
    } catch {
      return null;
    }
  },

  set(key: string, value: string): void {
    if (isServer) return;
    try {
      localStorage.setItem(key, value);
    } catch {
      // Storage quota exceeded or private browsing restriction — fail silently
    }
  },

  remove(key: string): void {
    if (isServer) return;
    try {
      localStorage.removeItem(key);
    } catch {
      // fail silently
    }
  },

  getJSON<T>(key: string): T | null {
    const raw = this.get(key);
    if (!raw) return null;
    try {
      return JSON.parse(raw) as T;
    } catch {
      return null;
    }
  },

  setJSON<T>(key: string, value: T): void {
    this.set(key, JSON.stringify(value));
  },
};
