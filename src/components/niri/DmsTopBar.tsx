"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "motion/react";
import { FilePdf, MagnifyingGlass, Palette, SquaresFour } from "@phosphor-icons/react";
import { WORKSPACES } from "@/data/workspaces";
import { PROFILE } from "@/data/profile";
import type { MatugenTheme, ThemeMode } from "@/data/themes";

interface DmsTopBarProps {
  activeWorkspace: number;
  activeWindowIndex: number;
  progressRatio: number;
  isMobile: boolean;
  themeMode: ThemeMode;
  activeTheme: MatugenTheme;
  pickerOpen: boolean;
  onSelectWorkspace: (wsIndex: number) => void;
  onOpenOverview: () => void;
  onOpenSpotlight: () => void;
  onTogglePicker: () => void;
  reducedMotion: boolean;
}

function formatLimaTime(): string {
  try {
    return new Intl.DateTimeFormat("es-PE", {
      hour: "2-digit",
      minute: "2-digit",
      hour12: false,
      timeZone: "America/Lima",
    }).format(new Date());
  } catch {
    return "";
  }
}

export function DmsTopBar({
  activeWorkspace,
  activeWindowIndex,
  progressRatio,
  isMobile,
  themeMode,
  activeTheme,
  pickerOpen,
  onSelectWorkspace,
  onOpenOverview,
  onOpenSpotlight,
  onTogglePicker,
  reducedMotion,
}: DmsTopBarProps) {
  const [clock, setClock] = useState("");
  const currentWs = WORKSPACES[activeWorkspace] ?? WORKSPACES[0];
  const currentWin = currentWs.windows[activeWindowIndex] ?? currentWs.windows[0];

  useEffect(() => {
    const syncClock = () => setClock(formatLimaTime());
    syncClock();
    const id = window.setInterval(syncClock, 30000);
    return () => window.clearInterval(id);
  }, []);

  return (
    <header
      suppressHydrationWarning
      style={{ viewTransitionName: "dms-topbar" }}
      className="fixed inset-x-0 top-0 z-40 h-12 px-2 sm:px-3"
    >
      <div className="mx-auto flex h-full max-w-[1680px] items-center justify-between gap-2">
        <div className="niri-pill flex min-w-0 items-center gap-1 rounded-full px-1.5 py-1">
          <button
            type="button"
            onClick={() => onSelectWorkspace(0)}
            className="flex shrink-0 items-center rounded-full pr-1 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--matugen-primary)]"
            aria-label="Ir al inicio"
          >
            <span className="relative h-6 w-6 overflow-hidden rounded-full border border-[var(--matugen-primary)]/70 bg-[var(--matugen-bg)]">
              <Image
                src="/images/dev-pixel.png"
                alt="Jhefry Cabanillas"
                fill
                sizes="24px"
                className="object-cover"
              />
            </span>
          </button>

          <nav className="flex items-center gap-1" aria-label="Espacios de trabajo">
            {WORKSPACES.map((ws) => {
              const isActive = ws.index === activeWorkspace;
              return (
                <button
                  key={ws.id}
                  type="button"
                  onClick={() => onSelectWorkspace(ws.index)}
                  aria-label={`Workspace ${ws.index + 1}: ${ws.label}`}
                  aria-current={isActive ? "true" : undefined}
                  title={`${ws.index + 1}: ${ws.label}`}
                  className={`flex h-7 shrink-0 items-center gap-1.5 rounded-full border px-2 text-xs font-medium whitespace-nowrap transition-theme focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--matugen-primary)] ${
                    isActive
                      ? "border-[var(--matugen-primary)] bg-[var(--matugen-primary-container)] px-2.5 text-[var(--matugen-ink)]"
                      : "border-transparent bg-transparent text-[var(--matugen-ink-secondary)] hover:bg-[var(--matugen-primary-container)]/60 hover:text-[var(--matugen-ink)]"
                  }`}
                >
                  <span
                    className="h-1.5 w-1.5 rounded-full transition-colors"
                    style={{
                      backgroundColor: isActive
                        ? "var(--matugen-primary)"
                        : "color-mix(in srgb, var(--matugen-ink-muted) 65%, transparent)",
                    }}
                  />
                  {isActive ? (
                    <>
                      <span>{ws.label}</span>
                      <span
                        className="hidden items-center gap-0.5 pl-0.5 sm:inline-flex"
                        aria-hidden="true"
                      >
                        {ws.windows.map((win) => (
                          <span
                            key={win.id}
                            className="h-1 rounded-full transition-all duration-300"
                            style={{
                              width: win.windowIndex === activeWindowIndex ? 10 : 4,
                              backgroundColor:
                                win.windowIndex === activeWindowIndex
                                  ? "var(--matugen-primary)"
                                  : "color-mix(in srgb, var(--matugen-ink-muted) 55%, transparent)",
                            }}
                          />
                        ))}
                      </span>
                    </>
                  ) : (
                    <span className="tabular-nums hidden sm:inline">{ws.index + 1}</span>
                  )}
                </button>
              );
            })}
          </nav>
        </div>

        {/* Dynamic Island central: ventana activa + reloj real 24h Lima */}
        <button
          type="button"
          onClick={onOpenOverview}
          className="niri-pill hidden h-8 max-w-[420px] items-center justify-center gap-2.5 overflow-hidden rounded-full px-4 text-xs font-medium text-[var(--matugen-ink)] hover:border-[var(--matugen-primary)]/55 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--matugen-primary)] md:flex"
          title="Abrir vista general (Tab u O)"
        >
          <AnimatePresence mode="wait" initial={false}>
            <motion.span
              key={currentWin.id}
              initial={reducedMotion ? false : { opacity: 0, y: 5 }}
              animate={{ opacity: 1, y: 0 }}
              exit={reducedMotion ? { opacity: 0 } : { opacity: 0, y: -5 }}
              transition={{ duration: reducedMotion ? 0 : 0.16 }}
              className="truncate whitespace-nowrap text-[var(--matugen-ink-secondary)]"
            >
              {currentWin.title}
            </motion.span>
          </AnimatePresence>
          {clock && (
            <>
              <span
                aria-hidden="true"
                className="h-3 w-px shrink-0 bg-[var(--matugen-border)]"
              />
              <span className="shrink-0 font-mono text-[11px] font-medium tabular-nums text-[var(--matugen-ink)]">
                {clock}
              </span>
            </>
          )}
        </button>

        {/* Controles utiles DMS: Wallpaper/Matugen, Overview, Spotlight, CV */}
        <div className="niri-pill flex shrink-0 items-center gap-1 rounded-full px-1.5 py-1">
          <button
            type="button"
            onClick={onTogglePicker}
            aria-label="Cambiar wallpaper y tema Matugen"
            aria-expanded={pickerOpen}
            title={`Tema: ${themeMode === "auto" ? "Auto" : activeTheme.name} (Y)`}
            className={`inline-flex h-7 items-center gap-1.5 rounded-full px-2 text-xs font-medium whitespace-nowrap transition-theme focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--matugen-primary)] ${
              pickerOpen
                ? "bg-[var(--matugen-primary-container)] text-[var(--matugen-ink)]"
                : "text-[var(--matugen-ink-secondary)] hover:bg-[var(--matugen-primary-container)]/60 hover:text-[var(--matugen-ink)]"
            }`}
          >
            <Palette size={15} weight="regular" style={{ color: "var(--matugen-primary)" }} />
            <span className="hidden items-center gap-0.5 sm:inline-flex" aria-hidden="true">
              <span
                className="h-2 w-2 rounded-full"
                style={{ backgroundColor: activeTheme.primary }}
              />
              <span
                className="h-2 w-2 rounded-full"
                style={{ backgroundColor: activeTheme.secondary }}
              />
              <span
                className="h-2 w-2 rounded-full"
                style={{ backgroundColor: activeTheme.tertiary }}
              />
            </span>
          </button>

          <button
            type="button"
            onClick={onOpenOverview}
            className="inline-flex h-7 items-center gap-1.5 rounded-full px-2.5 text-xs font-medium text-[var(--matugen-ink-secondary)] whitespace-nowrap transition-theme hover:bg-[var(--matugen-primary-container)]/60 hover:text-[var(--matugen-ink)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--matugen-primary)]"
            aria-label="Abrir vista general de workspaces"
            title="Vista general (Tab u O)"
          >
            <SquaresFour size={15} weight="regular" />
            <span className="hidden lg:inline">Overview</span>
          </button>

          <button
            type="button"
            onClick={onOpenSpotlight}
            className="inline-flex h-7 items-center gap-1.5 rounded-full px-2.5 text-xs font-medium text-[var(--matugen-ink-secondary)] whitespace-nowrap transition-theme hover:bg-[var(--matugen-primary-container)]/60 hover:text-[var(--matugen-ink)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--matugen-primary)]"
            aria-label="Abrir buscador rapido Spotlight"
            title="Buscar (Ctrl+K)"
          >
            <MagnifyingGlass size={15} weight="regular" />
            <span className="hidden lg:inline">Buscar</span>
          </button>

          <a
            href={PROFILE.cvUrl}
            target="_blank"
            rel="noopener noreferrer"
            style={{
              backgroundColor: "var(--matugen-primary)",
              color: "var(--matugen-on-primary)",
            }}
            className="inline-flex h-7 items-center gap-1.5 rounded-full px-3 text-xs font-semibold whitespace-nowrap transition-opacity hover:opacity-90 active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--matugen-primary)]"
            aria-label="Descargar CV en PDF"
          >
            <FilePdf size={14} weight="bold" />
            <span>CV</span>
          </a>
        </div>
      </div>

      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-[2px] overflow-hidden bg-transparent"
      >
        {isMobile ? (
          <div
            className="dms-scroll-progress h-full w-full"
            style={{
              backgroundImage:
                "linear-gradient(90deg, var(--matugen-primary), var(--matugen-secondary))",
            }}
          />
        ) : (
          <motion.div
            initial={false}
            animate={{ scaleX: progressRatio }}
            transition={
              reducedMotion
                ? { duration: 0 }
                : { type: "spring", stiffness: 260, damping: 30 }
            }
            className="h-full w-full origin-left"
            style={{
              backgroundImage:
                "linear-gradient(90deg, var(--matugen-primary), var(--matugen-secondary))",
            }}
          />
        )}
      </div>
    </header>
  );
}
