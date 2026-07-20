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

// Load persisted edits from this browser (localStorage).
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

// Server-side gate: the real key is a Vercel env var, never shipped to the client.
export async function fetchStore(key: string): Promise<Store> {
  const res = await fetch("/api/sops", { headers: { "x-ops-key": key } });
  if (!res.ok) throw new Error("unauthorized");
  const data = (await res.json()) as Store;
  if (!data.sops || !data.categories) throw new Error("bad shape");
  return data;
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

function tsString(v: string): string {
  return JSON.stringify(v);
}

function tsStep(st: { title: string; detail: string }): string {
  return `      { title: ${tsString(st.title)}, detail: ${tsString(st.detail)} }`;
}

// Emit a ready-to-paste TypeScript module matching lib/sops.ts shape.
export function exportTsSource(s: Store): string {
  const cats = s.categories
    .map(
      (c) =>
        `  {\n    slug: ${tsString(c.slug)},\n    title: ${tsString(c.title)},\n    blurb: ${tsString(c.blurb)},\n  },`
    )
    .join("\n");

  const sops = s.sops
    .map((sop) => {
      const steps = sop.steps
        .filter((st) => st.title.trim() || st.detail.trim())
        .map(tsStep)
        .join(",\n");
      const kpis = (sop.kpis || [])
        .map((k) => k.trim())
        .filter(Boolean)
        .map((k) => `      ${tsString(k)},`)
        .join("\n");
      return `  {\n    slug: ${tsString(sop.slug)},\n    title: ${tsString(sop.title)},\n    category: ${tsString(sop.category)},\n    owner: ${tsString(sop.owner)},\n    cadence: ${tsString(sop.cadence)},\n    summary: ${tsString(sop.summary)},\n    steps: [\n${steps}\n    ],\n    kpis: [\n${kpis}\n    ],\n  },`;
    })
    .join("\n");

  return `export type Step = {
  title: string;
  detail: string;
};

export type Sop = {
  slug: string;
  title: string;
  category: string;
  owner: string;
  cadence: string;
  summary: string;
  steps: Step[];
  kpis?: string[];
};

export type Category = {
  slug: string;
  title: string;
  blurb: string;
};

export const categories: Category[] = [
${cats}
];

export const sops: Sop[] = [
${sops}
];
`;
}
