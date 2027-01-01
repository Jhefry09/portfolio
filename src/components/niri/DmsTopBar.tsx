"use client";

import Image from "next/image";
import { motion, AnimatePresence } from "motion/react";
import { FilePdf, MagnifyingGlass, SquaresFour } from "@phosphor-icons/react";
import { WORKSPACES } from "@/data/workspaces";
import { PROFILE } from "@/data/profile";

interface DmsTopBarProps {
  activeWorkspace: number;
  activeWindowIndex: number;
  progressRatio: number;
  isMobile: boolean;
  onSelectWorkspace: (wsIndex: number) => void;
  onOpenOverview: () => void;
  onOpenSpotlight: () => void;
  reducedMotion: boolean;
}

export function DmsTopBar({
  activeWorkspace,
  activeWindowIndex,
  progressRatio,
  isMobile,
  onSelectWorkspace,
  onOpenOverview,
  onOpenSpotlight,
  reducedMotion,
}: DmsTopBarProps) {
  const currentWs = WORKSPACES[activeWorkspace] ?? WORKSPACES[0];
  const currentWin = currentWs.windows[activeWindowIndex] ?? currentWs.windows[0];

  return (
    <header
      style={{ viewTransitionName: "dms-topbar" }}
      className="fixed inset-x-0 top-0 z-40 h-12 px-2 sm:px-3"
    >
      <div className="mx-auto flex h-full max-w-[1680px] items-center justify-between gap-2">
        <div className="niri-pill flex min-w-0 items-center gap-1 rounded-full px-1.5 py-1">
          <button
            type="button"
            onClick={() => onSelectWorkspace(0)}
            className="flex shrink-0 items-center rounded-full pr-1 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#9dbbfd]"
            aria-label="Ir al inicio"
          >
            <span className="relative h-6 w-6 overflow-hidden rounded-full border border-[#9dbbfd]/60 bg-[var(--niri-bg)]">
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
                  className={`flex h-7 shrink-0 items-center gap-1.5 rounded-full border px-2 text-xs font-medium whitespace-nowrap transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#9dbbfd] ${
                    isActive
                      ? "border-[#9dbbfd] bg-[var(--niri-surface-committed)] px-2.5 text-[var(--niri-ink)]"
                      : "border-transparent bg-transparent text-[var(--niri-ink-secondary)] hover:bg-[var(--niri-surface-committed)]/60 hover:text-[var(--niri-ink)]"
                  }`}
                >
                  <span
                    className={`h-1.5 w-1.5 rounded-full transition-colors ${
                      isActive ? "bg-[#9dbbfd]" : "bg-[var(--niri-ink-muted)]/60"
                    }`}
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
                            className={`h-1 rounded-full transition-all ${
                              win.windowIndex === activeWindowIndex
                                ? "w-2.5 bg-[#9dbbfd]"
                                : "w-1 bg-[var(--niri-ink-muted)]/55"
                            }`}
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

        <button
          type="button"
          onClick={onOpenOverview}
          className="niri-pill hidden h-8 max-w-[340px] items-center justify-center overflow-hidden rounded-full px-4 text-xs font-medium text-[var(--niri-ink-secondary)] transition-colors hover:border-[#9dbbfd]/60 hover:text-[var(--niri-ink)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#9dbbfd] md:flex"
          title="Abrir vista general (Tab u O)"
        >
          <AnimatePresence mode="wait" initial={false}>
            <motion.span
              key={currentWin.id}
              initial={reducedMotion ? false : { opacity: 0, y: 5 }}
              animate={{ opacity: 1, y: 0 }}
              exit={reducedMotion ? { opacity: 0 } : { opacity: 0, y: -5 }}
              transition={{ duration: reducedMotion ? 0 : 0.16 }}
              className="truncate whitespace-nowrap"
            >
              {currentWin.title}
            </motion.span>
          </AnimatePresence>
        </button>

        <div className="niri-pill flex shrink-0 items-center gap-1 rounded-full px-1.5 py-1">
          <button
            type="button"
            onClick={onOpenOverview}
            className="inline-flex h-7 items-center gap-1.5 rounded-full px-2.5 text-xs font-medium text-[var(--niri-ink-secondary)] whitespace-nowrap transition-colors hover:bg-[var(--niri-surface-committed)] hover:text-[var(--niri-ink)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#9dbbfd]"
            aria-label="Abrir vista general de workspaces"
            title="Vista general (Tab u O)"
          >
            <SquaresFour size={15} weight="regular" />
            <span className="hidden lg:inline">Overview</span>
          </button>

          <button
            type="button"
            onClick={onOpenSpotlight}
            className="inline-flex h-7 items-center gap-1.5 rounded-full px-2.5 text-xs font-medium text-[var(--niri-ink-secondary)] whitespace-nowrap transition-colors hover:bg-[var(--niri-surface-committed)] hover:text-[var(--niri-ink)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#9dbbfd]"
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
            className="inline-flex h-7 items-center gap-1.5 rounded-full bg-[#9dbbfd] px-3 text-xs font-semibold text-[#0b0e17] whitespace-nowrap transition-colors hover:bg-[var(--niri-accent-hover)] active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#9dbbfd]"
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
          <div className="dms-scroll-progress h-full w-full bg-[#9dbbfd]/80" />
        ) : (
          <motion.div
            initial={false}
            animate={{ scaleX: progressRatio }}
            transition={
              reducedMotion
                ? { duration: 0 }
                : { duration: 0.4, ease: [0.05, 0.9, 0.5, 1.2] }
            }
            className="h-full w-full origin-left bg-[#9dbbfd]/80"
          />
        )}
      </div>
    </header>
  );
}
