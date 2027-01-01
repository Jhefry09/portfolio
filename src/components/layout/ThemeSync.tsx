"use client";

import { useEffect, useSyncExternalStore } from "react";
import { MATUGEN_THEMES, resolveTheme, type ThemeMode } from "@/data/themes";

const THEME_STORAGE_KEY = "portfolio-matugen-mode";

function isValidThemeMode(value: string | null): value is ThemeMode {
  if (value === "auto") return true;
  return MATUGEN_THEMES.some((t) => t.id === value);
}

const themeListeners = new Set<() => void>();
let memoryThemeMode: ThemeMode | null = null;

function handleStorageEvent(e: StorageEvent): void {
  if (e.key === THEME_STORAGE_KEY || e.key === null) {
    memoryThemeMode = isValidThemeMode(e.newValue) ? e.newValue : "auto";
    themeListeners.forEach((listener) => listener());
  }
}

export function subscribeThemeMode(callback: () => void): () => void {
  if (themeListeners.size === 0 && typeof window !== "undefined") {
    window.addEventListener("storage", handleStorageEvent);
  }
  themeListeners.add(callback);
  return () => {
    themeListeners.delete(callback);
    if (themeListeners.size === 0 && typeof window !== "undefined") {
      window.removeEventListener("storage", handleStorageEvent);
    }
  };
}

export function getThemeModeSnapshot(): ThemeMode {
  if (memoryThemeMode !== null) {
    return memoryThemeMode;
  }
  try {
    const saved = window.localStorage.getItem(THEME_STORAGE_KEY);
    if (isValidThemeMode(saved)) {
      memoryThemeMode = saved;
      return saved;
    }
  } catch {
    // Ignore storage read errors
  }
  return "auto";
}

export function getServerThemeMode(): ThemeMode {
  return "auto";
}

export function setThemeMode(mode: ThemeMode): void {
  memoryThemeMode = mode;
  try {
    window.localStorage.setItem(THEME_STORAGE_KEY, mode);
  } catch {
    // Best-effort persistence; in-memory mode stays active
  }
  themeListeners.forEach((listener) => listener());
}

export function ThemeSync() {
  const themeMode = useSyncExternalStore(
    subscribeThemeMode,
    getThemeModeSnapshot,
    getServerThemeMode
  );

  useEffect(() => {
    if (themeMode !== "auto") {
      document.documentElement.dataset.theme = themeMode;
    } else if (!document.documentElement.dataset.theme) {
      document.documentElement.dataset.theme = resolveTheme("auto", 0).id;
    }
  }, [themeMode]);

  return null;
}
