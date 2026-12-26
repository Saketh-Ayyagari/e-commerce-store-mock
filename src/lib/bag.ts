"use client";

import { useMemo, useSyncExternalStore } from "react";

// The bag lives in this browser's localStorage as { [colorway slug]: quantity }.
// Replace with database reads and writes once accounts exist.
const STORAGE_KEY = "bag";
const MAX_QUANTITY = 10;

/** The most of a colorway one bag can hold, given how many are in stock. */
export const bagLimit = (stock: number) => Math.min(stock, MAX_QUANTITY);

const listeners = new Set<() => void>();
// Used only when the browser blocks localStorage; lasts until a full reload.
let fallback = "{}";

function readRaw(): string {
  try {
    return localStorage.getItem(STORAGE_KEY) ?? "{}";
  } catch {
    return fallback;
  }
}

/** Ignores anything malformed. Callers check slugs and stock against the catalog. */
function parse(raw: string) {
  let stored: Record<string, unknown> = {};
  try {
    stored = Object(JSON.parse(raw));
  } catch {}
  return Object.entries(stored).flatMap(([slug, quantity]) => {
    if (!Number.isInteger(quantity) || Number(quantity) < 1) return [];
    return [{ slug, quantity: Math.min(Number(quantity), MAX_QUANTITY) }];
  });
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  // Fires when another tab changes the bag.
  window.addEventListener("storage", listener);
  return () => {
    listeners.delete(listener);
    window.removeEventListener("storage", listener);
  };
}

/** Sets how many of a colorway are in the bag. Zero removes it. */
export function setQuantity(slug: string, quantity: number) {
  const bag = Object.fromEntries(
    parse(readRaw()).map((item) => [item.slug, item.quantity]),
  );
  if (quantity > 0) bag[slug] = Math.min(quantity, MAX_QUANTITY);
  else delete bag[slug];

  fallback = JSON.stringify(bag);
  try {
    localStorage.setItem(STORAGE_KEY, fallback);
  } catch {}
  listeners.forEach((listener) => listener());
}

/** The bag's slugs and quantities, or null until the browser has loaded them. */
export function useBag() {
  const raw = useSyncExternalStore(subscribe, readRaw, () => null);
  return useMemo(() => (raw === null ? null : parse(raw)), [raw]);
}
