"use client";

import { useEffect, useRef, useState, type ReactNode, type RefObject } from "react";
import { motion } from "motion/react";
import { ArrowDown, CaretLeft, CaretRight } from "@phosphor-icons/react";
import type { WorkspaceMeta } from "@/data/workspaces";

const NIRI_GAP_PX = 8;

interface WorkspaceStripProps {
  workspace: WorkspaceMeta;
  isActiveWorkspace: boolean;
  activeWindowIndex: number;
  isMobile: boolean;
  reducedMotion: boolean;
  isLastWorkspace: boolean;
  sectionRef?: RefObject<HTMLElement | null>;
  onWindowChange: (wsIndex: number, winIndex: number) => void;
  onFocusWindow: (wsIndex: number, winIndex: number) => void;
  onNextWorkspace: () => void;
  children: ReactNode;
}

export function WorkspaceStrip({
  workspace,
  isActiveWorkspace,
  activeWindowIndex,
  isMobile,
  reducedMotion,
  isLastWorkspace,
  sectionRef,
  onWindowChange,
  onFocusWindow,
  onNextWorkspace,
  children,
}: WorkspaceStripProps) {
  const stageRef = useRef<HTMLDivElement | null>(null);
  const trackRef = useRef<HTMLDivElement | null>(null);
  const [stageWidth, setStageWidth] = useState(0);
  const lastReportedWin = useRef(0);

  const windowCount = workspace.windows.length;

  useEffect(() => {
    if (isMobile) return;
    const stage = stageRef.current;
    if (!stage) return;

    const measure = () => {
      setStageWidth(stage.clientWidth);
    };

    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(stage);
    return () => observer.disconnect();
  }, [isMobile]);

  useEffect(() => {
    if (!isMobile) return;
    const track = trackRef.current;
    if (!track) return;

    const items = Array.from(track.children) as HTMLElement[];
    if (!items.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting && entry.intersectionRatio >= 0.6) {
            const idx = items.indexOf(entry.target as HTMLElement);
            if (idx >= 0 && idx !== lastReportedWin.current) {
              lastReportedWin.current = idx;
              onWindowChange(workspace.index, idx);
            }
          }
        }
      },
      { root: track, threshold: 0.6 }
    );

    items.forEach((child) => observer.observe(child));
    return () => observer.disconnect();
  }, [isMobile, onWindowChange, windowCount, workspace.index]);

  const scrollNativeToWindow = (winIdx: number) => {
    const track = trackRef.current;
    if (!track) return;
    const target = track.children[winIdx] as HTMLElement | undefined;
    if (!target) return;
    target.scrollIntoView({
      behavior: reducedMotion ? "auto" : "smooth",
      inline: "center",
      block: "nearest",
    });
    onWindowChange(workspace.index, winIdx);
  };

  if (isMobile) {
    return (
      <section
        ref={sectionRef}
        id={workspace.id}
        data-workspace-index={workspace.index}
        aria-label={workspace.title}
        className="scroll-mt-14 py-7"
      >
        <div className="mb-3 flex items-center justify-between gap-3 px-4">
          <h2 className="font-display text-xl font-bold tracking-[-0.02em] text-[var(--niri-ink)] text-balance">
            {workspace.title}
          </h2>

          <div className="flex items-center gap-1.5" aria-label={`Ventanas de ${workspace.label}`}>
            {workspace.windows.map((win) => {
              const active = win.windowIndex === activeWindowIndex;
              return (
                <button
                  key={win.id}
                  type="button"
                  onClick={() => scrollNativeToWindow(win.windowIndex)}
                  aria-label={`Ir a ${win.title}`}
                  className={`h-2 rounded-full transition-all focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#9dbbfd] ${
                    active ? "w-6 bg-[#9dbbfd]" : "w-2 bg-[var(--niri-ink-muted)]/55"
                  }`}
                />
              );
            })}
          </div>
        </div>

        <div
          ref={trackRef}
          className="scrollbar-none flex snap-x snap-mandatory items-stretch gap-2 overflow-x-auto px-4 pb-2"
        >
          {children}
        </div>
      </section>
    );
  }

  const winWidth = stageWidth > 0 ? Math.min(stageWidth * 0.84, 1380) : 0;
  const sidePad = stageWidth > 0 ? Math.max(16, (stageWidth - winWidth) / 2) : 24;
  const targetX = stageWidth > 0 ? -(activeWindowIndex * (winWidth + NIRI_GAP_PX)) : 0;

  return (
    <section
      id={workspace.id}
      data-workspace-index={workspace.index}
      aria-label={workspace.title}
      className="flex h-full w-full shrink-0 flex-col justify-between overflow-hidden pt-2 pb-2"
    >
      <div ref={stageRef} className="flex min-h-0 flex-1 items-stretch overflow-hidden">
        <motion.div
          ref={trackRef}
          initial={false}
          animate={{ x: targetX }}
          transition={
            reducedMotion
              ? { duration: 0 }
              : { duration: 0.4, ease: [0.05, 0.9, 0.5, 1.2] }
          }
          style={{ paddingLeft: sidePad, paddingRight: sidePad }}
          className="flex h-full w-max items-stretch gap-2 will-change-transform"
        >
          {children}
        </motion.div>
      </div>

      <div className="mx-auto flex h-8 w-full max-w-[min(84vw,1380px)] shrink-0 items-center justify-between gap-3 px-2 pt-1.5">
        <span
          className={`text-xs font-medium transition-colors ${
            isActiveWorkspace ? "text-[var(--niri-ink-secondary)]" : "text-[var(--niri-ink-muted)]"
          }`}
        >
          {workspace.title}
        </span>

        <div className="flex items-center gap-2">
          <span className="font-mono text-[11px] tabular-nums text-[var(--niri-ink-muted)]">
            {activeWindowIndex + 1}/{windowCount}
          </span>

          <button
            type="button"
            onClick={() => onFocusWindow(workspace.index, Math.max(0, activeWindowIndex - 1))}
            disabled={activeWindowIndex <= 0}
            aria-label="Ventana anterior"
            className="inline-flex h-7 w-7 items-center justify-center rounded-full border border-[var(--niri-border-subtle)] bg-[var(--niri-surface-deep)] text-[var(--niri-ink)] transition-colors hover:border-[#9dbbfd] hover:text-[#9dbbfd] disabled:cursor-not-allowed disabled:opacity-35 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#9dbbfd]"
          >
            <CaretLeft size={13} weight="bold" />
          </button>

          <div className="flex items-center gap-1.5 px-0.5">
            {workspace.windows.map((win) => {
              const active = win.windowIndex === activeWindowIndex;
              return (
                <button
                  key={win.id}
                  type="button"
                  onClick={() => onFocusWindow(workspace.index, win.windowIndex)}
                  aria-label={`Enfocar ${win.title}`}
                  title={win.shortTitle}
                  className={`h-2 rounded-full transition-all duration-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#9dbbfd] ${
                    active
                      ? "w-6 bg-[#9dbbfd]"
                      : "w-2 bg-[var(--niri-ink-muted)]/55 hover:bg-[#9dbbfd]/60"
                  }`}
                />
              );
            })}
          </div>

          {activeWindowIndex < windowCount - 1 ? (
            <button
              type="button"
              onClick={() => onFocusWindow(workspace.index, activeWindowIndex + 1)}
              aria-label="Siguiente ventana"
              className="inline-flex h-7 w-7 items-center justify-center rounded-full border border-[var(--niri-border-subtle)] bg-[var(--niri-surface-deep)] text-[var(--niri-ink)] transition-colors hover:border-[#9dbbfd] hover:text-[#9dbbfd] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#9dbbfd]"
            >
              <CaretRight size={13} weight="bold" />
            </button>
          ) : !isLastWorkspace ? (
            <button
              type="button"
              onClick={onNextWorkspace}
              className="inline-flex h-7 items-center gap-1 rounded-full bg-[var(--niri-surface-committed)] px-3 text-xs font-medium text-[var(--niri-ink)] whitespace-nowrap transition-colors hover:bg-[#9dbbfd] hover:text-[#0b0e17] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#9dbbfd]"
            >
              <span>Siguiente</span>
              <ArrowDown size={12} weight="bold" />
            </button>
          ) : (
            <button
              type="button"
              disabled
              aria-label="Ultima ventana"
              className="inline-flex h-7 w-7 cursor-not-allowed items-center justify-center rounded-full border border-[var(--niri-border-subtle)] bg-[var(--niri-surface-deep)] text-[var(--niri-ink-muted)]/50"
            >
              <CaretRight size={13} weight="bold" />
            </button>
          )}
        </div>
      </div>
    </section>
  );
}
