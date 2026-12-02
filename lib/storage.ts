"use client";

import { useCallback, useMemo, useSyncExternalStore } from "react";

const STORAGE_EVENT_NAME = "poraru-local-storage";

function subscribeStorage(key: string, callback: () => void) {
  const onStorage = (event: StorageEvent) => {
    if (event.key === null || event.key === key) {
      callback();
    }
  };
  const onCustom = (event: Event) => {
    const detail = (event as CustomEvent<{ key?: string }>).detail;
    if (!detail?.key || detail.key === key) {
      callback();
    }
  };

  window.addEventListener("storage", onStorage);
  window.addEventListener(STORAGE_EVENT_NAME, onCustom);
  return () => {
    window.removeEventListener("storage", onStorage);
    window.removeEventListener(STORAGE_EVENT_NAME, onCustom);
  };
}

export function useLocalStorageValue<T>(
  key: string,
  defaultValue: T
): [T, (next: T | ((prev: T) => T)) => void] {
  const defaultSerialized = useMemo(
    () => JSON.stringify(defaultValue),
    [defaultValue]
  );

  const subscribe = useCallback(
    (callback: () => void) => subscribeStorage(key, callback),
    [key]
  );

  const getSnapshot = useCallback(() => {
    try {
      return window.localStorage.getItem(key) ?? defaultSerialized;
    } catch {
      return defaultSerialized;
    }
  }, [key, defaultSerialized]);

  const getServerSnapshot = useCallback(
    () => defaultSerialized,
    [defaultSerialized]
  );

  const rawValue = useSyncExternalStore(
    subscribe,
    getSnapshot,
    getServerSnapshot
  );

  const value = useMemo<T>(() => {
    try {
      return JSON.parse(rawValue) as T;
    } catch {
      return defaultValue;
    }
  }, [rawValue, defaultValue]);

  const setValue = useCallback(
    (next: T | ((prev: T) => T)) => {
      try {
        const currentRaw = window.localStorage.getItem(key);
        let currentValue = defaultValue;
        if (currentRaw !== null) {
          try {
            currentValue = JSON.parse(currentRaw) as T;
          } catch {
            currentValue = defaultValue;
          }
        }
        const resolved =
          typeof next === "function"
            ? (next as (prev: T) => T)(currentValue)
            : next;
        window.localStorage.setItem(key, JSON.stringify(resolved));
        window.dispatchEvent(
          new CustomEvent(STORAGE_EVENT_NAME, { detail: { key } })
        );
      } catch {
        // Ignore storage quota or private mode errors
      }
    },
    [key, defaultValue]
  );

  return [value, setValue];
}
