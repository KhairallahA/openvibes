"use client";

import { useSyncExternalStore } from "react";

/** Tiny localStorage-backed store shared by the cybersecurity interactives (roadmap ticks, chosen path, finished labs). */
const listeners = new Set<() => void>();
const cache = new Map<string, unknown>();
const k = (key: string) => `vibes:cyber:${key}`;

function read<T>(key: string, fallback: T): T {
  if (cache.has(key)) return cache.get(key) as T;
  let v: T = fallback;
  try {
    const raw = localStorage.getItem(k(key));
    if (raw != null) v = JSON.parse(raw) as T;
  } catch {}
  cache.set(key, v);
  return v;
}

export function writeStore<T>(key: string, v: T) {
  cache.set(key, v);
  try {
    localStorage.setItem(k(key), JSON.stringify(v));
  } catch {}
  listeners.forEach((l) => l());
}

function subscribe(cb: () => void) {
  listeners.add(cb);
  const onStorage = (e: StorageEvent) => {
    if (e.key?.startsWith("vibes:cyber:")) {
      cache.clear();
      cb();
    }
  };
  window.addEventListener("storage", onStorage);
  return () => {
    listeners.delete(cb);
    window.removeEventListener("storage", onStorage);
  };
}

export function useStore<T>(key: string, fallback: T) {
  const v = useSyncExternalStore(subscribe, () => read(key, fallback), () => fallback);
  return [v, (next: T) => writeStore(key, next)] as const;
}
