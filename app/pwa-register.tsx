"use client";

import { useEffect } from "react";

function collectLoadedAppUrls(): string[] {
  const urls = new Set<string>(["/", "/manifest.webmanifest"]);

  document
    .querySelectorAll<HTMLScriptElement | HTMLLinkElement>(
      'script[src], link[rel="stylesheet"][href], link[rel="icon"][href]'
    )
    .forEach((el) => {
      const attr = el instanceof HTMLScriptElement ? el.src : el.href;
      if (attr) {
        urls.add(attr);
      }
    });

  if (typeof performance !== "undefined" && performance.getEntriesByType) {
    performance.getEntriesByType("resource").forEach((entry) => {
      if (entry.name.startsWith(window.location.origin)) {
        urls.add(entry.name);
      }
    });
  }

  return Array.from(urls);
}

export function PwaRegister() {
  useEffect(() => {
    if (typeof window === "undefined" || !("serviceWorker" in navigator)) {
      return;
    }

    let cancelled = false;

    const registerAndCache = async () => {
      try {
        const registration = await navigator.serviceWorker.register("/sw.js", {
          scope: "/",
          updateViaCache: "none",
        });

        await navigator.serviceWorker.ready;
        if (cancelled) return;

        const targetWorker =
          navigator.serviceWorker.controller ?? registration.active;
        if (targetWorker) {
          targetWorker.postMessage({
            type: "CACHE_URLS",
            payload: collectLoadedAppUrls(),
          });
        }
      } catch {
        // Ignore registration failures in unsupported contexts
      }
    };

    registerAndCache();

    return () => {
      cancelled = true;
    };
  }, []);

  return null;
}
