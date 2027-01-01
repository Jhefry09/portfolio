"use client";

import {
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
  useSyncExternalStore,
} from "react";
import { motion, useReducedMotion } from "motion/react";
import { ALL_WINDOWS, WORKSPACES } from "@/data/workspaces";
import {
  MATUGEN_THEMES,
  resolveTheme,
  type ThemeMode,
} from "@/data/themes";
import { DmsTopBar } from "@/components/niri/DmsTopBar";
import { WallpaperBackdrop } from "@/components/niri/WallpaperBackdrop";
import { WallpaperPicker } from "@/components/niri/WallpaperPicker";
import { WorkspaceStrip } from "@/components/niri/WorkspaceStrip";
import { NiriWindow } from "@/components/niri/NiriWindow";
import { NiriOverview } from "@/components/niri/NiriOverview";
import {
  ApmExperienceWindow,
  AwsProjectWindow,
  ContactWindow,
  EducationWindow,
  HeroWindow,
  JpExperienceWindow,
  PlacaVisionProjectWindow,
  SofiaProjectWindow,
  SoftSkillsWindow,
  StackWindow,
} from "@/components/niri/WindowContents";
import { CommandPalette } from "@/components/layout/CommandPalette";

const WHEEL_THRESHOLD = 32;
const WHEEL_LOCK_MS = 340;
const WHEEL_RESET_MS = 160;
const THEME_STORAGE_KEY = "portfolio-matugen-mode";

function isValidThemeMode(value: string | null): value is ThemeMode {
  if (value === "auto") return true;
  return MATUGEN_THEMES.some((t) => t.id === value);
}

const themeListeners = new Set<() => void>();

function subscribeThemeMode(callback: () => void): () => void {
  themeListeners.add(callback);
  const onStorage = (e: StorageEvent) => {
    if (e.key === THEME_STORAGE_KEY) callback();
  };
  window.addEventListener("storage", onStorage);
  return () => {
    themeListeners.delete(callback);
    window.removeEventListener("storage", onStorage);
  };
}

function getThemeModeSnapshot(): ThemeMode {
  try {
    const saved = window.localStorage.getItem(THEME_STORAGE_KEY);
    return isValidThemeMode(saved) ? saved : "auto";
  } catch {
    return "auto";
  }
}

function getServerThemeMode(): ThemeMode {
  return "auto";
}

export function PortfolioClient() {
  const reducedMotion = Boolean(useReducedMotion());
  const [isMobile, setIsMobile] = useState(false);
  const [activeWorkspace, setActiveWorkspace] = useState(0);
  const [activeWindowByWs, setActiveWindowByWs] = useState<number[]>(() =>
    WORKSPACES.map(() => 0)
  );
  const [overviewOpen, setOverviewOpen] = useState(false);
  const [spotlightOpen, setSpotlightOpen] = useState(false);
  const [pickerOpen, setPickerOpen] = useState(false);
  const themeMode = useSyncExternalStore(
    subscribeThemeMode,
    getThemeModeSnapshot,
    getServerThemeMode
  );

  const stageContainerRef = useRef<HTMLDivElement | null>(null);
  const ws0Ref = useRef<HTMLElement | null>(null);
  const ws1Ref = useRef<HTMLElement | null>(null);
  const ws2Ref = useRef<HTMLElement | null>(null);
  const ws3Ref = useRef<HTMLElement | null>(null);

  const wheelAccumRef = useRef(0);
  const wheelLockUntilRef = useRef(0);
  const wheelResetTimerRef = useRef<number | null>(null);

  const stateRef = useRef({
    activeWorkspace: 0,
    activeWindowByWs: WORKSPACES.map(() => 0),
    overviewOpen: false,
    spotlightOpen: false,
    pickerOpen: false,
  });

  const activeTheme = useMemo(
    () => resolveTheme(themeMode, activeWorkspace),
    [themeMode, activeWorkspace]
  );

  // Sincronizar selector data-theme en <html> para que body, selection y scrollbars adopten el tema vivo
  useEffect(() => {
    document.documentElement.dataset.theme = activeTheme.id;
  }, [activeTheme.id]);

  const handleSelectTheme = useCallback((mode: ThemeMode) => {
    try {
      window.localStorage.setItem(THEME_STORAGE_KEY, mode);
    } catch {
      // Ignorar si almacenamiento no esta disponible
    }
    themeListeners.forEach((listener) => listener());
  }, []);

  useEffect(() => {
    stateRef.current = {
      activeWorkspace,
      activeWindowByWs,
      overviewOpen,
      spotlightOpen,
      pickerOpen,
    };
  }, [activeWindowByWs, activeWorkspace, overviewOpen, pickerOpen, spotlightOpen]);

  useEffect(() => {
    const mq = window.matchMedia("(max-width: 767px)");
    const sync = () => setIsMobile(mq.matches);
    sync();
    mq.addEventListener("change", sync);
    return () => mq.removeEventListener("change", sync);
  }, []);

  // Solo mobile usa scroll vertical nativo con IntersectionObserver
  useEffect(() => {
    if (!isMobile) return;
    const els = [ws0Ref.current, ws1Ref.current, ws2Ref.current, ws3Ref.current].filter(
      (el): el is HTMLElement => el !== null
    );
    if (!els.length) return;

    const ratios = new Map<number, number>();
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          const idx = Number((entry.target as HTMLElement).dataset.workspaceIndex);
          if (!Number.isNaN(idx)) {
            ratios.set(idx, entry.intersectionRatio);
          }
        }
        let bestIdx = -1;
        let bestRatio = 0;
        ratios.forEach((ratio, idx) => {
          if (ratio > bestRatio) {
            bestRatio = ratio;
            bestIdx = idx;
          }
        });
        if (bestIdx >= 0) {
          setActiveWorkspace(bestIdx);
        }
      },
      { threshold: [0, 0.15, 0.35, 0.6, 0.85] }
    );

    els.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [isMobile]);

  const handleWindowChange = useCallback((wsIndex: number, winIndex: number) => {
    setActiveWindowByWs((prev) => {
      if (prev[wsIndex] === winIndex) return prev;
      const next = [...prev];
      next[wsIndex] = winIndex;
      return next;
    });
  }, []);

  const navigateTo = useCallback(
    (wsIndex: number, winIndex: number) => {
      const clampedWs = Math.max(0, Math.min(WORKSPACES.length - 1, wsIndex));
      const ws = WORKSPACES[clampedWs];
      const clampedWin = Math.max(0, Math.min(ws.windows.length - 1, winIndex));

      setActiveWorkspace(clampedWs);
      handleWindowChange(clampedWs, clampedWin);

      if (!isMobile) return;

      const section = [ws0Ref.current, ws1Ref.current, ws2Ref.current, ws3Ref.current][clampedWs];
      if (!section) return;
      section.scrollIntoView({
        behavior: reducedMotion ? "auto" : "smooth",
        block: "start",
      });
      const winId = ws.windows[clampedWin].id;
      window.setTimeout(
        () => {
          document.getElementById(winId)?.scrollIntoView({
            behavior: reducedMotion ? "auto" : "smooth",
            inline: "center",
            block: "nearest",
          });
        },
        reducedMotion ? 0 : 180
      );
    },
    [handleWindowChange, isMobile, reducedMotion]
  );

  // Gestor discreto de rueda y touchpad con auto-switch entre workspaces en desktop
  useEffect(() => {
    if (isMobile) return;
    const container = stageContainerRef.current;
    if (!container) return;

    const onWheel = (e: WheelEvent) => {
      const current = stateRef.current;
      if (
        current.overviewOpen ||
        current.spotlightOpen ||
        current.pickerOpen ||
        e.ctrlKey ||
        e.metaKey
      ) {
        return;
      }

      const useX = Math.abs(e.deltaX) > Math.abs(e.deltaY);
      let rawDelta = useX ? e.deltaX : e.deltaY;
      if (e.deltaMode === 1) rawDelta *= 32;
      else if (e.deltaMode === 2) rawDelta *= 400;
      if (rawDelta === 0) return;

      if (!useX) {
        const scrollEl = (e.target as HTMLElement | null)?.closest<HTMLElement>(
          "[data-niri-scroll]"
        );
        if (scrollEl && scrollEl.scrollHeight > scrollEl.clientHeight + 2) {
          const canScrollDown =
            rawDelta > 0 && scrollEl.scrollTop + scrollEl.clientHeight < scrollEl.scrollHeight - 2;
          const canScrollUp = rawDelta < 0 && scrollEl.scrollTop > 2;
          if (canScrollDown || canScrollUp) {
            return;
          }
        }
      }

      e.preventDefault();

      const now = Date.now();
      if (now < wheelLockUntilRef.current) return;

      wheelAccumRef.current += rawDelta;
      if (wheelResetTimerRef.current !== null) {
        window.clearTimeout(wheelResetTimerRef.current);
      }
      wheelResetTimerRef.current = window.setTimeout(() => {
        wheelAccumRef.current = 0;
        wheelResetTimerRef.current = null;
      }, WHEEL_RESET_MS);

      if (Math.abs(wheelAccumRef.current) < WHEEL_THRESHOLD) return;

      const dir = wheelAccumRef.current > 0 ? 1 : -1;
      wheelAccumRef.current = 0;
      wheelLockUntilRef.current = now + WHEEL_LOCK_MS;

      const wsIdx = current.activeWorkspace;
      const winIdx = current.activeWindowByWs[wsIdx] ?? 0;
      const ws = WORKSPACES[wsIdx];

      if (dir > 0) {
        if (winIdx < ws.windows.length - 1) {
          navigateTo(wsIdx, winIdx + 1);
        } else if (wsIdx < WORKSPACES.length - 1) {
          navigateTo(wsIdx + 1, 0);
        }
      } else {
        if (winIdx > 0) {
          navigateTo(wsIdx, winIdx - 1);
        } else if (wsIdx > 0) {
          const prevWs = WORKSPACES[wsIdx - 1];
          navigateTo(wsIdx - 1, prevWs.windows.length - 1);
        }
      }
    };

    container.addEventListener("wheel", onWheel, { passive: false });
    return () => {
      container.removeEventListener("wheel", onWheel);
      if (wheelResetTimerRef.current !== null) {
        window.clearTimeout(wheelResetTimerRef.current);
      }
    };
  }, [isMobile, navigateTo]);

  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setOverviewOpen(false);
        setPickerOpen(false);
        setSpotlightOpen((prev) => !prev);
        return;
      }

      if (spotlightOpen) return;

      const target = e.target as HTMLElement | null;
      const tag = target?.tagName?.toLowerCase();
      const isEditing =
        tag === "input" || tag === "textarea" || tag === "select" || target?.isContentEditable;
      if (isEditing) return;

      if (e.key.toLowerCase() === "y" && !e.ctrlKey && !e.altKey && !e.metaKey) {
        e.preventDefault();
        setOverviewOpen(false);
        setPickerOpen((prev) => !prev);
        return;
      }

      if (e.key === "Tab" && !e.shiftKey && !e.ctrlKey && !e.altKey && !e.metaKey) {
        if (document.activeElement === document.body || overviewOpen) {
          e.preventDefault();
          setPickerOpen(false);
          setOverviewOpen((prev) => !prev);
        }
        return;
      }

      if (e.key.toLowerCase() === "o" && !e.ctrlKey && !e.altKey && !e.metaKey) {
        e.preventDefault();
        setPickerOpen(false);
        setOverviewOpen((prev) => !prev);
        return;
      }

      if (overviewOpen || pickerOpen) return;

      const currentWin = activeWindowByWs[activeWorkspace] ?? 0;
      const currentWs = WORKSPACES[activeWorkspace];

      if (e.key === "ArrowRight") {
        e.preventDefault();
        if (currentWin < currentWs.windows.length - 1) {
          navigateTo(activeWorkspace, currentWin + 1);
        } else if (activeWorkspace < WORKSPACES.length - 1) {
          navigateTo(activeWorkspace + 1, 0);
        }
      } else if (e.key === "ArrowLeft") {
        e.preventDefault();
        if (currentWin > 0) {
          navigateTo(activeWorkspace, currentWin - 1);
        } else if (activeWorkspace > 0) {
          const prevWs = WORKSPACES[activeWorkspace - 1];
          navigateTo(activeWorkspace - 1, prevWs.windows.length - 1);
        }
      } else if (e.key === "ArrowDown" || e.key === "PageDown") {
        e.preventDefault();
        if (activeWorkspace < WORKSPACES.length - 1) {
          navigateTo(activeWorkspace + 1, activeWindowByWs[activeWorkspace + 1] ?? 0);
        }
      } else if (e.key === "ArrowUp" || e.key === "PageUp") {
        e.preventDefault();
        if (activeWorkspace > 0) {
          navigateTo(activeWorkspace - 1, activeWindowByWs[activeWorkspace - 1] ?? 0);
        }
      } else if (e.key === "Home") {
        e.preventDefault();
        navigateTo(0, 0);
      } else if (e.key === "End") {
        e.preventDefault();
        const lastWs = WORKSPACES[WORKSPACES.length - 1];
        navigateTo(lastWs.index, lastWs.windows.length - 1);
      } else if (["1", "2", "3", "4"].includes(e.key) && !e.ctrlKey && !e.altKey && !e.metaKey) {
        e.preventDefault();
        const wsIdx = Number(e.key) - 1;
        navigateTo(wsIdx, activeWindowByWs[wsIdx] ?? 0);
      }
    };

    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [activeWindowByWs, activeWorkspace, navigateTo, overviewOpen, pickerOpen, spotlightOpen]);

  const activeWinIndex = activeWindowByWs[activeWorkspace] ?? 0;

  const progressRatio = useMemo(() => {
    const before = WORKSPACES.slice(0, activeWorkspace).reduce(
      (acc, ws) => acc + ws.windows.length,
      0
    );
    const total = ALL_WINDOWS.length;
    return total > 0 ? (before + activeWinIndex + 1) / total : 0;
  }, [activeWinIndex, activeWorkspace]);

  const workspaceNodes = (
    <>
      <WorkspaceStrip
        workspace={WORKSPACES[0]}
        isActiveWorkspace={activeWorkspace === 0}
        activeWindowIndex={activeWindowByWs[0] ?? 0}
        isMobile={isMobile}
        reducedMotion={reducedMotion}
        isLastWorkspace={false}
        sectionRef={isMobile ? ws0Ref : undefined}
        onWindowChange={handleWindowChange}
        onFocusWindow={navigateTo}
        onNextWorkspace={() => navigateTo(1, 0)}
      >
        <NiriWindow
          id="w1-hero"
          label="Presentacion"
          isActive={activeWorkspace === 0 && (activeWindowByWs[0] ?? 0) === 0}
          onFocus={() => navigateTo(0, 0)}
        >
          <HeroWindow
            onGoToExperience={() => navigateTo(1, 0)}
            onNavigateWorkspace={(wsIdx) => navigateTo(wsIdx, 0)}
          />
        </NiriWindow>

        <NiriWindow
          id="w1-stack"
          label="Stack Tecnico"
          isActive={activeWorkspace === 0 && (activeWindowByWs[0] ?? 0) === 1}
          onFocus={() => navigateTo(0, 1)}
        >
          <StackWindow />
        </NiriWindow>

        <NiriWindow
          id="w1-soft"
          label="Habilidades y Entorno"
          isActive={activeWorkspace === 0 && (activeWindowByWs[0] ?? 0) === 2}
          onFocus={() => navigateTo(0, 2)}
        >
          <SoftSkillsWindow />
        </NiriWindow>
      </WorkspaceStrip>

      <WorkspaceStrip
        workspace={WORKSPACES[1]}
        isActiveWorkspace={activeWorkspace === 1}
        activeWindowIndex={activeWindowByWs[1] ?? 0}
        isMobile={isMobile}
        reducedMotion={reducedMotion}
        isLastWorkspace={false}
        sectionRef={isMobile ? ws1Ref : undefined}
        onWindowChange={handleWindowChange}
        onFocusWindow={navigateTo}
        onNextWorkspace={() => navigateTo(2, 0)}
      >
        <NiriWindow
          id="w2-apm"
          label="APM Inversiones - SOFI"
          isActive={activeWorkspace === 1 && (activeWindowByWs[1] ?? 0) === 0}
          onFocus={() => navigateTo(1, 0)}
        >
          <ApmExperienceWindow />
        </NiriWindow>

        <NiriWindow
          id="w2-jp"
          label="J&P Perifericos - Analisis"
          isActive={activeWorkspace === 1 && (activeWindowByWs[1] ?? 0) === 1}
          onFocus={() => navigateTo(1, 1)}
        >
          <JpExperienceWindow />
        </NiriWindow>
      </WorkspaceStrip>

      <WorkspaceStrip
        workspace={WORKSPACES[2]}
        isActiveWorkspace={activeWorkspace === 2}
        activeWindowIndex={activeWindowByWs[2] ?? 0}
        isMobile={isMobile}
        reducedMotion={reducedMotion}
        isLastWorkspace={false}
        sectionRef={isMobile ? ws2Ref : undefined}
        onWindowChange={handleWindowChange}
        onFocusWindow={navigateTo}
        onNextWorkspace={() => navigateTo(3, 0)}
      >
        <NiriWindow
          id="w3-sofia"
          label="sofIA - SENATI"
          isActive={activeWorkspace === 2 && (activeWindowByWs[2] ?? 0) === 0}
          onFocus={() => navigateTo(2, 0)}
        >
          <SofiaProjectWindow />
        </NiriWindow>

        <NiriWindow
          id="w3-aws"
          label="Infraestructura Cloud Multi-Tenant en AWS - SENATI"
          isActive={activeWorkspace === 2 && (activeWindowByWs[2] ?? 0) === 1}
          onFocus={() => navigateTo(2, 1)}
        >
          <AwsProjectWindow />
        </NiriWindow>

        <NiriWindow
          id="w3-placavision"
          label="PlacaVision - SENATI"
          isActive={activeWorkspace === 2 && (activeWindowByWs[2] ?? 0) === 2}
          onFocus={() => navigateTo(2, 2)}
        >
          <PlacaVisionProjectWindow />
        </NiriWindow>
      </WorkspaceStrip>

      <WorkspaceStrip
        workspace={WORKSPACES[3]}
        isActiveWorkspace={activeWorkspace === 3}
        activeWindowIndex={activeWindowByWs[3] ?? 0}
        isMobile={isMobile}
        reducedMotion={reducedMotion}
        isLastWorkspace={true}
        sectionRef={isMobile ? ws3Ref : undefined}
        onWindowChange={handleWindowChange}
        onFocusWindow={navigateTo}
        onNextWorkspace={() => navigateTo(3, 1)}
      >
        <NiriWindow
          id="w4-education"
          label="Formacion y Certificaciones"
          isActive={activeWorkspace === 3 && (activeWindowByWs[3] ?? 0) === 0}
          onFocus={() => navigateTo(3, 0)}
        >
          <EducationWindow />
        </NiriWindow>

        <NiriWindow
          id="w4-contact"
          label="Contacto Directo"
          isActive={activeWorkspace === 3 && (activeWindowByWs[3] ?? 0) === 1}
          onFocus={() => navigateTo(3, 1)}
        >
          <ContactWindow />
        </NiriWindow>
      </WorkspaceStrip>
    </>
  );

  return (
    <div
      ref={stageContainerRef}
      data-theme={activeTheme.id}
      className={
        isMobile ? "relative min-h-screen overflow-x-clip" : "fixed inset-0 overflow-hidden"
      }
    >
      <WallpaperBackdrop
        activeThemeId={activeTheme.id}
        activeWorkspace={activeWorkspace}
        activeWindowIndex={activeWinIndex}
        overviewOpen={overviewOpen}
        reducedMotion={reducedMotion}
      />

      <DmsTopBar
        activeWorkspace={activeWorkspace}
        activeWindowIndex={activeWinIndex}
        progressRatio={progressRatio}
        isMobile={isMobile}
        themeMode={themeMode}
        activeTheme={activeTheme}
        pickerOpen={pickerOpen}
        onSelectWorkspace={(wsIdx) => navigateTo(wsIdx, activeWindowByWs[wsIdx] ?? 0)}
        onOpenOverview={() => {
          setPickerOpen(false);
          setOverviewOpen(true);
        }}
        onOpenSpotlight={() => {
          setOverviewOpen(false);
          setPickerOpen(false);
          setSpotlightOpen(true);
        }}
        onTogglePicker={() => {
          setOverviewOpen(false);
          setSpotlightOpen(false);
          setPickerOpen((prev) => !prev);
        }}
        reducedMotion={reducedMotion}
      />

      <WallpaperPicker
        open={pickerOpen}
        themeMode={themeMode}
        activeThemeId={activeTheme.id}
        reducedMotion={reducedMotion}
        onSelectMode={handleSelectTheme}
        onClose={() => setPickerOpen(false)}
      />

      {isMobile ? (
        <main className="pt-12 pb-6">{workspaceNodes}</main>
      ) : (
        <main className="h-full w-full overflow-hidden pt-12">
          <motion.div
            initial={false}
            animate={{ y: `-${activeWorkspace * 100}%` }}
            transition={
              reducedMotion
                ? { duration: 0 }
                : { type: "spring", stiffness: 240, damping: 28, mass: 0.85 }
            }
            className="flex h-full w-full flex-col will-change-transform"
          >
            {workspaceNodes}
          </motion.div>
        </main>
      )}

      <NiriOverview
        open={overviewOpen}
        activeWorkspace={activeWorkspace}
        activeWindowByWs={activeWindowByWs}
        reducedMotion={reducedMotion}
        onClose={() => setOverviewOpen(false)}
        onSelect={navigateTo}
      />

      <CommandPalette
        open={spotlightOpen}
        onClose={() => setSpotlightOpen(false)}
        onNavigate={navigateTo}
        onOpenOverview={() => setOverviewOpen(true)}
        onSelectTheme={handleSelectTheme}
      />
    </div>
  );
}
