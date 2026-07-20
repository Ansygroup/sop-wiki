"use client";

import { useEffect, useState } from "react";
import { categories as seedCategories, sops as seedSops, type Sop, type Category } from "./sops";

const KEY = "ansy-sop-wiki:v1";

export type Store = {
  sops: Sop[];
  categories: Category[];
};

function seed(): Store {
  return { sops: seedSops, categories: seedCategories };
}

export function loadStore(): Store {
  if (typeof window === "undefined") return seed();
  try {
    const raw = window.localStorage.getItem(KEY);
    if (!raw) return seed();
    const parsed = JSON.parse(raw) as Store;
    if (!parsed.sops || !parsed.categories) return seed();
    return parsed;
  } catch {
    return seed();
  }
}

export function saveStore(s: Store) {
  if (typeof window === "undefined") return;
  window.localStorage.setItem(KEY, JSON.stringify(s));
}

export function resetStore() {
  if (typeof window === "undefined") return;
  window.localStorage.removeItem(KEY);
}

export function useStore() {
  const [store, setStore] = useState<Store>(() => seed());
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    setStore(loadStore());
    setHydrated(true);
  }, []);

  function update(next: Store) {
    setStore(next);
    saveStore(next);
  }

  return { store, setStore: update, hydrated, reset: resetStore };
}

export function exportJson(s: Store): string {
  return JSON.stringify(s, null, 2);
}
