"use client";

import { useEffect, useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import {
  ArrowRight,
  AppWindow,
  Copy,
  FilePdf,
  Flask,
  MagnifyingGlass,
  Phone,
  SquaresFour,
  X,
} from "@phosphor-icons/react";
import { ALL_WINDOWS, WORKSPACES } from "@/data/workspaces";
import { PROJECTS } from "@/data/projects";
import { PROFILE, SKILL_GROUPS } from "@/data/profile";

interface CommandPaletteProps {
  open: boolean;
  onClose: () => void;
  onNavigate: (wsIndex: number, winIndex: number) => void;
  onOpenOverview: () => void;
}

interface PaletteItem {
  id: string;
  label: string;
  group: string;
  hint?: string;
  keywords?: string;
  kind: "demo" | "window" | "overview" | "cv" | "email" | "phone";
  action: () => void;
}

export function CommandPalette({
  open,
  onClose,
  onNavigate,
  onOpenOverview,
}: CommandPaletteProps) {
  const router = useRouter();
  const [query, setQuery] = useState("");
  const [activeIndex, setActiveIndex] = useState(0);
  const [copiedKey, setCopiedKey] = useState<"email" | "phone" | null>(null);

  const items = useMemo<PaletteItem[]>(() => {
    const windowItems: PaletteItem[] = ALL_WINDOWS.map((win) => {
      const ws = WORKSPACES[win.workspaceIndex];
      return {
        id: `win-${win.id}`,
        label: win.title,
        group: `Workspace ${ws.index + 1}: ${ws.label}`,
        hint: win.subtitle,
        keywords: win.keywords.join(" "),
        kind: "window",
        action: () => {
          onNavigate(win.workspaceIndex, win.windowIndex);
          onClose();
        },
      };
    });

    const demoItems: PaletteItem[] = PROJECTS.map((project) => ({
      id: `demo-${project.slug}`,
      label: `Demo simulada: ${project.title}`,
      group: project.organization,
      hint: project.demoStatus,
      keywords: project.stack.join(" "),
      kind: "demo",
      action: () => {
        router.push(project.href);
        onClose();
      },
    }));

    const skillShortcuts: PaletteItem[] = SKILL_GROUPS.map((group) => ({
      id: `skill-${group.id}`,
      label: `Stack: ${group.category}`,
      group: "Habilidades tecnicas",
      hint: group.items.slice(0, 4).join(", "),
      keywords: group.items.join(" "),
      kind: "window",
      action: () => {
        onNavigate(0, 1);
        onClose();
      },
    }));

    const quickActions: PaletteItem[] = [
      {
        id: "action-overview",
        label: "Abrir vista general de workspaces",
        group: "Acciones",
        hint: "Tab u O",
        kind: "overview",
        action: () => {
          onClose();
          onOpenOverview();
        },
      },
      {
        id: "action-cv",
        label: "Descargar CV en PDF",
        group: "Acciones",
        hint: "cv_jhefry_cabanillas.pdf",
        kind: "cv",
        action: () => {
          window.open(PROFILE.cvUrl, "_blank", "noopener,noreferrer");
          onClose();
        },
      },
      {
        id: "action-email",
        label: copiedKey === "email" ? "Correo copiado" : "Copiar correo electronico",
        group: "Acciones",
        hint: PROFILE.email,
        kind: "email",
        action: () => {
          navigator.clipboard?.writeText(PROFILE.email);
          setCopiedKey("email");
          setTimeout(() => setCopiedKey(null), 1500);
        },
      },
      {
        id: "action-phone",
        label: copiedKey === "phone" ? "Telefono copiado" : "Copiar telefono",
        group: "Acciones",
        hint: PROFILE.phone,
        kind: "phone",
        action: () => {
          navigator.clipboard?.writeText(PROFILE.phone);
          setCopiedKey("phone");
          setTimeout(() => setCopiedKey(null), 1500);
        },
      },
    ];

    return [...quickActions, ...windowItems, ...demoItems, ...skillShortcuts];
  }, [copiedKey, onClose, onNavigate, onOpenOverview, router]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return items.slice(0, 14);
    return items
      .filter(
        (item) =>
          item.label.toLowerCase().includes(q) ||
          item.group.toLowerCase().includes(q) ||
          (item.hint && item.hint.toLowerCase().includes(q)) ||
          (item.keywords && item.keywords.toLowerCase().includes(q))
      )
      .slice(0, 14);
  }, [items, query]);

  const safeActiveIndex = filtered.length ? Math.min(activeIndex, filtered.length - 1) : 0;

  useEffect(() => {
    if (!open) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault();
        onClose();
      } else if (e.key === "ArrowDown") {
        e.preventDefault();
        setActiveIndex((prev) => (filtered.length ? (prev + 1) % filtered.length : 0));
      } else if (e.key === "ArrowUp") {
        e.preventDefault();
        setActiveIndex((prev) =>
          filtered.length ? (prev - 1 + filtered.length) % filtered.length : 0
        );
      } else if (e.key === "Enter" && filtered[safeActiveIndex]) {
        e.preventDefault();
        filtered[safeActiveIndex].action();
      }
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [safeActiveIndex, filtered, onClose, open]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-start justify-center bg-[var(--niri-bg)]/84 px-4 pt-20 backdrop-blur-md"
      role="dialog"
      aria-modal="true"
      aria-label="Spotlight"
      onClick={onClose}
    >
      <div
        className="niri-window-shape niri-window-shadow w-full max-w-xl overflow-hidden border-2 border-[#9dbbfd] bg-[var(--niri-surface-active)]"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center gap-3 border-b border-[var(--niri-border-subtle)] px-4 py-3.5">
          <MagnifyingGlass size={18} weight="regular" className="shrink-0 text-[#9dbbfd]" />
          <input
            type="text"
            autoFocus
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setActiveIndex(0);
            }}
            placeholder="Buscar ventanas, proyectos, skills o contacto..."
            className="w-full bg-transparent text-sm text-[var(--niri-ink)] placeholder:text-[var(--niri-ink-muted)] focus:outline-none"
          />
          <button
            type="button"
            onClick={onClose}
            className="rounded-full p-1 text-[var(--niri-ink-secondary)] hover:bg-[var(--niri-surface-committed)] hover:text-[var(--niri-ink)] focus-visible:outline-2 focus-visible:outline-[#9dbbfd]"
            aria-label="Cerrar Spotlight"
          >
            <X size={16} weight="bold" />
          </button>
        </div>

        <ul className="niri-scroll-inner max-h-80 overflow-y-auto divide-y divide-[var(--niri-border-subtle)]" role="listbox">
          {filtered.length === 0 ? (
            <li className="px-4 py-6 text-center text-sm text-[var(--niri-ink-secondary)]">
              Sin coincidencias para &ldquo;{query}&rdquo;.
            </li>
          ) : (
            filtered.map((item, idx) => {
              const selected = idx === safeActiveIndex;
              return (
                <li key={item.id}>
                  <button
                    type="button"
                    onClick={item.action}
                    onMouseEnter={() => setActiveIndex(idx)}
                    className={`flex w-full items-center justify-between gap-3 px-4 py-3 text-left transition-colors ${
                      selected
                        ? "bg-[var(--niri-surface-committed)] text-[var(--niri-ink)]"
                        : "text-[var(--niri-ink-secondary)] hover:bg-[var(--niri-surface-committed)]/55"
                    }`}
                  >
                    <div className="flex min-w-0 items-center gap-3">
                      {item.kind === "demo" ? (
                        <Flask size={16} weight="regular" className="shrink-0 text-[#9dbbfd]" />
                      ) : item.kind === "cv" ? (
                        <FilePdf size={16} weight="regular" className="shrink-0 text-[#9dbbfd]" />
                      ) : item.kind === "overview" ? (
                        <SquaresFour size={16} weight="regular" className="shrink-0 text-[#9dbbfd]" />
                      ) : item.kind === "phone" || item.kind === "email" ? (
                        item.kind === "phone" ? (
                          <Phone size={16} weight="regular" className="shrink-0 text-[var(--niri-success)]" />
                        ) : (
                          <Copy size={16} weight="regular" className="shrink-0 text-[var(--niri-success)]" />
                        )
                      ) : (
                        <AppWindow size={16} weight="regular" className="shrink-0 text-[var(--niri-ink-secondary)]" />
                      )}
                      <div className="min-w-0">
                        <p className="truncate text-sm font-medium text-[var(--niri-ink)]">
                          {item.label}
                        </p>
                        <p className="truncate text-xs text-[var(--niri-ink-muted)]">
                          {item.group}
                          {item.hint ? ` | ${item.hint}` : ""}
                        </p>
                      </div>
                    </div>
                    <ArrowRight
                      size={14}
                      weight="bold"
                      className={`shrink-0 transition-opacity ${
                        selected ? "text-[#9dbbfd] opacity-100" : "opacity-0"
                      }`}
                    />
                  </button>
                </li>
              );
            })
          )}
        </ul>

        <div className="flex items-center justify-between border-t border-[var(--niri-border-subtle)] bg-[var(--niri-surface-deep)] px-4 py-2.5 text-xs text-[var(--niri-ink-muted)]">
          <span>
            <span className="font-mono">Flechas</span> navegar | <span className="font-mono">Enter</span> abrir
          </span>
          <span>
            <span className="font-mono">Esc</span> cerrar
          </span>
        </div>
      </div>
    </div>
  );
}
