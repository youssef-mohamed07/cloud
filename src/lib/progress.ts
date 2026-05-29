"use client";

import { useCallback, useSyncExternalStore } from "react";
import { weeks } from "./content";

const STORAGE_KEY = "it436-progress-v1";
const EVENT = "it436-progress-change";

/** Map of `${weekSlug}:${topicId}` -> true when a topic is completed. */
type ProgressMap = Record<string, boolean>;

function topicKey(weekSlug: string, topicId: string): string {
  return `${weekSlug}:${topicId}`;
}

// ── External store (localStorage) with a cached, referentially-stable snapshot ─
let cache: ProgressMap = {};
let cacheRaw: string | null = null;
const EMPTY: ProgressMap = {};

function getSnapshot(): ProgressMap {
  if (typeof window === "undefined") return EMPTY;
  let raw: string | null = null;
  try {
    raw = window.localStorage.getItem(STORAGE_KEY);
  } catch {
    return cache;
  }
  if (raw === cacheRaw) return cache;
  cacheRaw = raw;
  try {
    cache = raw ? (JSON.parse(raw) as ProgressMap) : {};
  } catch {
    cache = {};
  }
  return cache;
}

function getServerSnapshot(): ProgressMap {
  return EMPTY;
}

function subscribe(callback: () => void): () => void {
  window.addEventListener(EVENT, callback);
  window.addEventListener("storage", callback);
  return () => {
    window.removeEventListener(EVENT, callback);
    window.removeEventListener("storage", callback);
  };
}

function writeStore(map: ProgressMap) {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(map));
    window.dispatchEvent(new Event(EVENT));
  } catch {
    /* ignore quota / privacy errors */
  }
}

const noopSubscribe = () => () => {};

export function useProgress() {
  const map = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
  // True only after client hydration — avoids SSR/client mismatches.
  const hydrated = useSyncExternalStore(
    noopSubscribe,
    () => true,
    () => false
  );

  const isComplete = useCallback(
    (weekSlug: string, topicId: string) => Boolean(map[topicKey(weekSlug, topicId)]),
    [map]
  );

  const toggleTopic = useCallback((weekSlug: string, topicId: string) => {
    const next = { ...getSnapshot() };
    const key = topicKey(weekSlug, topicId);
    if (next[key]) delete next[key];
    else next[key] = true;
    writeStore(next);
  }, []);

  const setTopic = useCallback((weekSlug: string, topicId: string, value: boolean) => {
    const next = { ...getSnapshot() };
    const key = topicKey(weekSlug, topicId);
    if (value) next[key] = true;
    else delete next[key];
    writeStore(next);
  }, []);

  const weekProgress = useCallback(
    (weekSlug: string) => {
      const week = weeks.find((w) => w.slug === weekSlug);
      if (!week || week.topics.length === 0) return 0;
      const done = week.topics.filter((t) => map[topicKey(weekSlug, t.id)]).length;
      return Math.round((done / week.topics.length) * 100);
    },
    [map]
  );

  const overallProgress = useCallback(() => {
    const total = weeks.reduce((s, w) => s + w.topics.length, 0);
    const done = weeks.reduce(
      (s, w) => s + w.topics.filter((t) => map[topicKey(w.slug, t.id)]).length,
      0
    );
    return total === 0 ? 0 : Math.round((done / total) * 100);
  }, [map]);

  const resetAll = useCallback(() => writeStore({}), []);

  return {
    hydrated,
    isComplete,
    toggleTopic,
    setTopic,
    weekProgress,
    overallProgress,
    resetAll,
  };
}

/** Returns the slug of the first week that isn't fully complete (for "Continue"). */
export function nextIncompleteWeekSlug(): string {
  const map = getSnapshot();
  for (const w of weeks) {
    const done = w.topics.filter((t) => map[topicKey(w.slug, t.id)]).length;
    if (done < w.topics.length) return w.slug;
  }
  return weeks[0]?.slug ?? "cloud-basics";
}

/** Reactive "continue revision" link, derived from saved progress. */
export function useContinueHref(): string {
  return useSyncExternalStore(
    subscribe,
    () => `/week/${nextIncompleteWeekSlug()}`,
    () => "/dashboard"
  );
}
