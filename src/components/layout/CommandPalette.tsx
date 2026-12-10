"use client";

import { useEffect, useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import {
  MagnifyingGlass,
  ArrowRight,
  FilePdf,
  Copy,
  Graph,
  RocketLaunch,
  X,
} from "@phosphor-icons/react";
import { CATEGORY_META, GRAPH_NODES, STORY_CHAPTERS } from "@/data/graph";
import { PROFILE } from "@/data/profile";

interface CommandPaletteProps {
  open: boolean;
  onClose: () => void;
  onSelectNode: (nodeId: string) => void;
  onSelectChapter: (chapterId: string) => void;
}

interface PaletteItem {
  id: string;
  label: string;
  group: string;
  hint?: string;
  action: () => void;
  kind: "project" | "node" | "chapter" | "action";
}

export function CommandPalette({
  open,
  onClose,
  onSelectNode,
  onSelectChapter,
}: CommandPaletteProps) {
  const router = useRouter();
  const [query, setQuery] = useState("");
  const [activeIndex, setActiveIndex] = useState(0);
  const [copiedEmail, setCopiedEmail] = useState(false);

  const items = useMemo<PaletteItem[]>(() => {
    const quickActions: PaletteItem[] = [
      {
        id: "action-cv",
        label: "Descargar CV en PDF",
        group: "Acciones",
        hint: "cv_jhefry_cabanillas.pdf",
        kind: "action",
        action: () => {
          window.open(PROFILE.cvUrl, "_blank", "noopener,noreferrer");
          onClose();
        },
      },
      {
        id: "action-email",
        label: copiedEmail ? "Correo copiado al portapapeles" : "Copiar correo electronico",
        group: "Acciones",
        hint: PROFILE.email,
        kind: "action",
        action: () => {
          navigator.clipboard?.writeText(PROFILE.email);
          setCopiedEmail(true);
          setTimeout(() => setCopiedEmail(false), 1500);
        },
      },
    ];

    const projectItems: PaletteItem[] = GRAPH_NODES.filter(
      (n) => n.category === "project" && n.href
    ).map((node) => ({
      id: `demo-${node.id}`,
      label: `Abrir demo: ${node.label}`,
      group: "Demos",
      hint: node.meta,
      kind: "project",
      action: () => {
        router.push(node.href!);
        onClose();
      },
    }));

    const chapterItems: PaletteItem[] = STORY_CHAPTERS.map((ch) => ({
      id: `ch-${ch.id}`,
      label: ch.title,
      group: "Capitulos del grafo",
      hint: ch.label,
      kind: "chapter",
      action: () => {
        onSelectChapter(ch.id);
        onClose();
      },
    }));

    const nodeItems: PaletteItem[] = GRAPH_NODES.map((node) => ({
      id: `node-${node.id}`,
      label: node.label,
      group: `Nodos (${CATEGORY_META[node.category].label})`,
      hint: node.meta,
      kind: "node",
      action: () => {
        onSelectNode(node.id);
        onClose();
      },
    }));

    return [...projectItems, ...quickActions, ...chapterItems, ...nodeItems];
  }, [copiedEmail, onClose, onSelectChapter, onSelectNode, router]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return items.slice(0, 12);
    return items
      .filter(
        (item) =>
          item.label.toLowerCase().includes(q) ||
          item.group.toLowerCase().includes(q) ||
          (item.hint && item.hint.toLowerCase().includes(q))
      )
      .slice(0, 12);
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
      className="fixed inset-0 z-50 flex items-start justify-center bg-[#05080f]/75 px-4 pt-20 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-label="Buscador rapido"
      onClick={onClose}
    >
      <div
        className="w-full max-w-xl overflow-hidden rounded-xl border border-[#232f45] bg-[#131926] shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center gap-3 border-b border-[#232f45] px-4 py-3">
          <MagnifyingGlass size={18} weight="bold" className="shrink-0 text-[#4f8ff7]" />
          <input
            type="text"
            autoFocus
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setActiveIndex(0);
            }}
            placeholder="Buscar proyectos, nodos, skills o acciones..."
            className="w-full bg-transparent text-sm text-[#eef2f8] placeholder:text-[#9aa8bf]/70 focus:outline-none"
          />
          <button
            type="button"
            onClick={onClose}
            className="rounded-md p-1 text-[#9aa8bf] hover:bg-[#1a2233] hover:text-[#eef2f8]"
            aria-label="Cerrar buscador"
          >
            <X size={16} weight="bold" />
          </button>
        </div>

        <ul className="max-h-80 overflow-y-auto p-2" role="listbox">
          {filtered.length === 0 ? (
            <li className="px-3 py-6 text-center text-sm text-[#9aa8bf]">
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
                    className={`flex w-full items-center justify-between gap-3 rounded-lg px-3 py-2.5 text-left transition-colors ${
                      selected
                        ? "bg-[#1a2233] text-[#eef2f8]"
                        : "text-[#9aa8bf] hover:bg-[#1a2233]/60"
                    }`}
                  >
                    <div className="flex min-w-0 items-center gap-3">
                      {item.kind === "project" ? (
                        <RocketLaunch size={16} weight="bold" className="shrink-0 text-[#4f8ff7]" />
                      ) : item.kind === "action" && item.id === "action-cv" ? (
                        <FilePdf size={16} weight="bold" className="shrink-0 text-[#e0a952]" />
                      ) : item.kind === "action" ? (
                        <Copy size={16} weight="bold" className="shrink-0 text-[#5bb386]" />
                      ) : (
                        <Graph size={16} weight="bold" className="shrink-0 text-[#38bdf8]" />
                      )}
                      <div className="min-w-0">
                        <p className="truncate text-sm font-medium text-[#eef2f8]">{item.label}</p>
                        <p className="truncate font-mono text-[11px] text-[#9aa8bf]">
                          {item.group}
                          {item.hint ? ` · ${item.hint}` : ""}
                        </p>
                      </div>
                    </div>
                    <ArrowRight
                      size={14}
                      weight="bold"
                      className={`shrink-0 transition-opacity ${
                        selected ? "text-[#4f8ff7] opacity-100" : "opacity-0"
                      }`}
                    />
                  </button>
                </li>
              );
            })
          )}
        </ul>

        <div className="flex items-center justify-between border-t border-[#232f45] bg-[#0b0f17]/70 px-4 py-2 font-mono text-[11px] text-[#9aa8bf]">
          <span>Flechas para navegar · Enter para abrir</span>
          <span>Esc para cerrar</span>
        </div>
      </div>
    </div>
  );
}
