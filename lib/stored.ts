import { useSyncExternalStore } from 'react';

/** A small value kept in localStorage and shared by every component that uses it. */
export function stored<T>(key: string, initial: T) {
  const listeners = new Set<() => void>();
  let value: T | undefined;

  const get = (): T => {
    if (value === undefined) {
      try {
        value = JSON.parse(localStorage.getItem(key) ?? 'null') ?? initial;
      } catch {
        value = initial;
      }
    }
    return value as T;
  };
  const set = (next: T) => {
    value = next;
    try {
      localStorage.setItem(key, JSON.stringify(next));
    } catch {
      // Storage can be blocked. The value then lasts until the page is closed.
    }
    listeners.forEach((listener) => listener());
  };
  const subscribe = (listener: () => void) => {
    listeners.add(listener);
    return () => {
      listeners.delete(listener);
    };
  };
  const useValue = () => useSyncExternalStore(subscribe, get, () => initial);

  return { get, set, useValue };
}
