"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "motion/react";
import { Check, Sparkle, X } from "@phosphor-icons/react";
import { MATUGEN_THEMES, type ThemeMode } from "@/data/themes";

interface WallpaperPickerProps {
  open: boolean;
  themeMode: ThemeMode;
  activeThemeId: string;
  reducedMotion: boolean;
  onSelectMode: (mode: ThemeMode) => void;
  onClose: () => void;
}

export function WallpaperPicker({
  open,
  themeMode,
  activeThemeId,
  reducedMotion,
  onSelectMode,
  onClose,
}: WallpaperPickerProps) {
  const panelRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (!open) return;
    const selectedButton = panelRef.current?.querySelector<HTMLButtonElement>(
      'button[data-selected="true"]'
    );
    const firstControl = panelRef.current?.querySelector<HTMLButtonElement>(
      'button[data-picker-option="true"], button'
    );
    (selectedButton ?? firstControl)?.focus();

    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault();
        onClose();
      }
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [open, onClose]);

  return (
    <AnimatePresence>
      {open && (
        <>
          <div
            aria-hidden="true"
            onClick={onClose}
            className="fixed inset-0 z-40"
          />
          <motion.div
            ref={panelRef}
            role="dialog"
            aria-label="Selector de wallpaper y tema Matugen"
            initial={reducedMotion ? { opacity: 0 } : { opacity: 0, y: -8, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={reducedMotion ? { opacity: 0 } : { opacity: 0, y: -6, scale: 0.97 }}
            transition={{ duration: reducedMotion ? 0 : 0.2, ease: [0.05, 0.7, 0.1, 1] }}
            className="niri-window-shape niri-glass-active niri-glass-overlay fixed top-14 right-2 z-50 max-h-[calc(100dvh-4.5rem)] w-[min(92vw,320px)] overflow-x-hidden overflow-y-auto border border-[var(--matugen-primary)]/45 bg-[var(--matugen-surface-active)] p-4 sm:right-3"
          >
            <div className="flex items-center justify-between gap-2 pb-3">
              <div>
                <h2 className="font-display text-sm font-bold text-[var(--matugen-ink)]">
                  Wallpaper y Matugen
                </h2>
                <p className="text-[11px] text-[var(--matugen-ink-muted)]">
                  Tecla <span className="font-mono">Y</span> para abrir o cerrar
                </p>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Cerrar selector de tema"
                className="inline-flex h-7 w-7 items-center justify-center rounded-full border border-[var(--matugen-border-subtle)] text-[var(--matugen-ink-secondary)] transition-colors hover:border-[var(--matugen-primary)] hover:text-[var(--matugen-ink)] focus-visible:outline-2 focus-visible:outline-[var(--matugen-primary)]"
              >
                <X size={14} weight="bold" />
              </button>
            </div>

            <button
              type="button"
              data-picker-option="true"
              data-selected={themeMode === "auto" ? "true" : undefined}
              onClick={() => onSelectMode("auto")}
              className={`mb-3 flex w-full items-center justify-between gap-3 rounded-2xl border px-3 py-2.5 text-left transition-colors focus-visible:outline-2 focus-visible:outline-[var(--matugen-primary)] ${
                themeMode === "auto"
                  ? "border-[var(--matugen-primary)] bg-[var(--matugen-primary-container)] text-[var(--matugen-ink)]"
                  : "border-[var(--matugen-border-subtle)] bg-[var(--matugen-surface-deep)] text-[var(--matugen-ink-secondary)] hover:border-[var(--matugen-primary)]/50 hover:text-[var(--matugen-ink)]"
              }`}
            >
              <div className="flex items-center gap-2.5">
                <Sparkle
                  size={16}
                  weight="fill"
                  className="shrink-0"
                  style={{ color: "var(--matugen-primary)" }}
                />
                <div>
                  <p className="text-xs font-semibold">Auto por workspace</p>
                  <p className="text-[11px] text-[var(--matugen-ink-muted)]">
                    Cambia color al scrollear
                  </p>
                </div>
              </div>
              {themeMode === "auto" && (
                <Check size={15} weight="bold" style={{ color: "var(--matugen-primary)" }} />
              )}
            </button>

            <div className="grid grid-cols-2 gap-2">
              {MATUGEN_THEMES.map((theme) => {
                const isPinned = themeMode === theme.id;
                const isCurrentlyShown = activeThemeId === theme.id;

                return (
                  <button
                    key={theme.id}
                    type="button"
                    data-picker-option="true"
                    data-selected={isPinned ? "true" : undefined}
                    onClick={() => onSelectMode(theme.id)}
                    className={`group overflow-hidden rounded-2xl border text-left transition-colors focus-visible:outline-2 focus-visible:outline-[var(--matugen-primary)] ${
                      isPinned
                        ? "border-[var(--matugen-primary)] bg-[var(--matugen-primary-container)]"
                        : isCurrentlyShown && themeMode === "auto"
                          ? "border-[var(--matugen-primary)]/55 bg-[var(--matugen-surface-deep)]"
                          : "border-[var(--matugen-border-subtle)] bg-[var(--matugen-surface-deep)] hover:border-[var(--matugen-primary)]/50"
                    }`}
                  >
                    <div
                      className="relative h-16 w-full overflow-hidden"
                      style={{ backgroundImage: theme.previewGradient }}
                    >
                      <Image
                        src={theme.wallpaperImage}
                        alt={theme.name}
                        fill
                        sizes="150px"
                        className="object-cover transition-transform duration-300 group-hover:scale-105"
                      />
                      <div
                        aria-hidden="true"
                        className="absolute inset-0 bg-gradient-to-t from-black/65 via-transparent to-transparent"
                      />
                      <div className="absolute right-2 bottom-2 flex items-center gap-1">
                        <span
                          className="h-2.5 w-2.5 rounded-full border border-white/30"
                          style={{ backgroundColor: theme.primary }}
                        />
                        <span
                          className="h-2.5 w-2.5 rounded-full border border-white/30"
                          style={{ backgroundColor: theme.secondary }}
                        />
                        <span
                          className="h-2.5 w-2.5 rounded-full border border-white/30"
                          style={{ backgroundColor: theme.tertiary }}
                        />
                      </div>
                    </div>
                    <div className="px-2.5 py-2">
                      <p className="truncate text-xs font-semibold text-[var(--matugen-ink)]">
                        {theme.name}
                      </p>
                      <p className="truncate text-[10px] text-[var(--matugen-ink-muted)]">
                        {theme.subtitle}
                      </p>
                    </div>
                  </button>
                );
              })}
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
