"use client";

import { useEffect } from "react";
import { AnimatePresence, motion } from "motion/react";
import { X } from "@phosphor-icons/react";
import { WORKSPACES } from "@/data/workspaces";
import { WORKSPACE_THEME_MAP, getThemeById } from "@/data/themes";

interface NiriOverviewProps {
  open: boolean;
  activeWorkspace: number;
  activeWindowByWs: number[];
  reducedMotion: boolean;
  onClose: () => void;
  onSelect: (wsIndex: number, winIndex: number) => void;
}

export function NiriOverview({
  open,
  activeWorkspace,
  activeWindowByWs,
  reducedMotion,
  onClose,
  onSelect,
}: NiriOverviewProps) {
  useEffect(() => {
    if (!open) return;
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
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label="Vista general de espacios de trabajo"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: reducedMotion ? 0 : 0.2 }}
          onClick={onClose}
          className="fixed inset-0 z-50 flex flex-col overflow-y-auto bg-[#060912]/78 px-4 py-14 sm:px-8"
        >
          <motion.div
            initial={reducedMotion ? false : { opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={reducedMotion ? { opacity: 0 } : { opacity: 0, scale: 0.97 }}
            transition={{
              duration: reducedMotion ? 0 : 0.4,
              ease: [0.05, 0.7, 0.1, 1],
            }}
            onClick={(e) => e.stopPropagation()}
            className="mx-auto flex w-full max-w-5xl flex-col gap-6"
          >
            <div className="flex items-end justify-between gap-4 border-b border-white/14 pb-4">
              <div>
                <h2 className="font-display text-2xl font-bold tracking-[-0.02em] text-[var(--matugen-ink)] sm:text-3xl">
                  Vista general de workspaces
                </h2>
                <p className="mt-1 text-sm text-[var(--matugen-ink-secondary)]">
                  Selecciona una ventana para enfocarla. Teclas <span className="font-mono text-xs tabular-nums">1-4</span> o flechas.
                </p>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Cerrar vista general"
                className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-white/16 bg-[var(--matugen-bar-bg)] text-[var(--matugen-ink)] transition-theme hover:border-[var(--matugen-primary)] hover:text-[var(--matugen-primary)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--matugen-primary)]"
              >
                <X size={17} weight="bold" />
              </button>
            </div>

            <div className="flex flex-col divide-y divide-white/12">
              {WORKSPACES.map((ws) => {
                const isCurrentWs = ws.index === activeWorkspace;
                const currentWinIdx = activeWindowByWs[ws.index] ?? 0;
                const wsTheme = getThemeById(WORKSPACE_THEME_MAP[ws.index] ?? "carbon-lime");

                return (
                  <div key={ws.id} className="py-5 first:pt-0">
                    <div className="mb-3 flex items-baseline justify-between gap-2">
                      <span
                        className="flex items-center gap-2 font-display text-base font-semibold text-[var(--matugen-ink)]"
                      >
                        <span
                          className="h-2.5 w-2.5 rounded-full"
                          style={{ backgroundColor: wsTheme.primary }}
                        />
                        <span className="font-mono text-xs tabular-nums text-[var(--matugen-ink-muted)]">
                          {ws.index + 1}
                        </span>
                        <span style={{ color: isCurrentWs ? "var(--matugen-primary)" : undefined }}>
                          {ws.title}
                        </span>
                      </span>
                      <span className="text-xs tabular-nums text-[var(--matugen-ink-muted)]">
                        {ws.windows.length} ventanas
                      </span>
                    </div>

                    <div className="grid grid-cols-1 gap-2 sm:grid-cols-2 md:grid-cols-3">
                      {ws.windows.map((win) => {
                        const isFocused = isCurrentWs && win.windowIndex === currentWinIdx;
                        return (
                          <button
                            key={win.id}
                            type="button"
                            onClick={() => {
                              onSelect(ws.index, win.windowIndex);
                              onClose();
                            }}
                            className={`niri-window-shape niri-glass-inactive group flex min-h-[100px] flex-col justify-between border-2 p-4 text-left transition-theme focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--matugen-primary)] ${
                              isFocused
                                ? "border-[var(--matugen-primary)] bg-[var(--matugen-surface-committed)] text-[var(--matugen-ink)]"
                                : "border-white/14 bg-[var(--matugen-surface)] text-[var(--matugen-ink)] hover:border-[var(--matugen-primary)]/60 hover:bg-[var(--matugen-surface-active)]"
                            }`}
                          >
                            <span className="font-display text-base font-semibold text-[var(--matugen-ink)] transition-transform duration-150 group-hover:translate-x-0.5">
                              {win.title}
                            </span>
                            <span className="mt-2 text-xs leading-snug text-[var(--matugen-ink-secondary)]">
                              {win.subtitle}
                            </span>
                          </button>
                        );
                      })}
                    </div>
                  </div>
                );
              })}
            </div>

            <p className="text-center text-xs text-[var(--matugen-ink-muted)]">
              <span className="font-mono">Esc</span> o <span className="font-mono">Tab</span> para cerrar
            </p>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
