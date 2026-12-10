"use client";

import { useMemo, useState } from "react";
import { Compass, Graph, ArrowsCounterClockwise } from "@phosphor-icons/react";
import {
  CATEGORY_META,
  ChapterId,
  NodeCategory,
  STORY_CHAPTERS,
} from "@/data/graph";
import { KnowledgeGraph } from "./KnowledgeGraph";
import { StoryRail } from "./StoryRail";
import { NodeInspector } from "./NodeInspector";

interface ObsidianSectionProps {
  mode: "guided" | "free";
  activeChapterId: ChapterId;
  selectedNodeId: string | null;
  categoryFilter: NodeCategory | "all";
  onChangeMode: (mode: "guided" | "free") => void;
  onSelectChapter: (chapterId: ChapterId) => void;
  onChapterVisible: (chapterId: ChapterId) => void;
  onSelectNode: (nodeId: string | null) => void;
  onChangeCategoryFilter: (cat: NodeCategory | "all") => void;
}

const FILTER_CATEGORIES: { id: NodeCategory | "all"; label: string }[] = [
  { id: "all", label: "Todos" },
  { id: "project", label: "Proyectos" },
  { id: "skill", label: "Skills" },
  { id: "tool", label: "Herramientas" },
  { id: "experience", label: "Experiencia" },
  { id: "certification", label: "Formacion" },
];

export function ObsidianSection({
  mode,
  activeChapterId,
  selectedNodeId,
  categoryFilter,
  onChangeMode,
  onSelectChapter,
  onChapterVisible,
  onSelectNode,
  onChangeCategoryFilter,
}: ObsidianSectionProps) {
  const [hoveredNodeId, setHoveredNodeId] = useState<string | null>(null);

  const activeChapter = useMemo(
    () => STORY_CHAPTERS.find((c) => c.id === activeChapterId) ?? STORY_CHAPTERS[0],
    [activeChapterId]
  );

  const handleToggleNode = (nodeId: string) => {
    onSelectNode(selectedNodeId === nodeId ? null : nodeId);
    onChangeMode("free");
  };

  const targetViewBox: [number, number, number, number] =
    mode === "free" ? [0, 0, 1000, 700] : activeChapter.viewBox;

  return (
    <section id="grafo" className="border-t border-[#232f45] py-20 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <h2 className="text-3xl font-bold tracking-tight text-[#eef2f8] sm:text-4xl">
            Mapa de conocimiento conectado
          </h2>
          <p className="mt-3 text-base leading-relaxed text-[#9aa8bf]">
            Desplazate para recorrer cada area automaticamente o cambia a modo libre para
            inspeccionar conexiones entre experiencia, proyectos, stack y certificaciones.
          </p>
        </div>

        {/* Mode bar & filter pills */}
        <div className="mt-6 flex flex-wrap items-center justify-between gap-3">
          <div className="inline-flex rounded-lg border border-[#232f45] bg-[#131926] p-1">
            <button
              type="button"
              onClick={() => {
                onChangeMode("guided");
                onSelectNode(null);
                onChangeCategoryFilter("all");
              }}
              className={`inline-flex items-center gap-1.5 rounded-md px-3 py-1.5 text-xs font-semibold transition-colors ${
                mode === "guided"
                  ? "bg-[#4f8ff7] text-[#0b0f17]"
                  : "text-[#9aa8bf] hover:text-[#eef2f8]"
              }`}
            >
              <Compass size={15} weight="bold" />
              <span>Recorrido guiado</span>
            </button>

            <button
              type="button"
              onClick={() => onChangeMode("free")}
              className={`inline-flex items-center gap-1.5 rounded-md px-3 py-1.5 text-xs font-semibold transition-colors ${
                mode === "free"
                  ? "bg-[#4f8ff7] text-[#0b0f17]"
                  : "text-[#9aa8bf] hover:text-[#eef2f8]"
              }`}
            >
              <Graph size={15} weight="bold" />
              <span>Explorar grafo libre</span>
            </button>
          </div>

          {mode === "free" && (
            <div className="flex flex-wrap items-center gap-1.5">
              {FILTER_CATEGORIES.map((cat) => (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => onChangeCategoryFilter(cat.id)}
                  className={`rounded-md border px-2.5 py-1 font-mono text-[11px] transition-colors ${
                    categoryFilter === cat.id
                      ? "border-[#4f8ff7] bg-[#4f8ff7]/15 text-[#eef2f8]"
                      : "border-[#232f45] bg-[#131926] text-[#9aa8bf] hover:text-[#eef2f8]"
                  }`}
                >
                  {cat.label}
                </button>
              ))}
              {selectedNodeId && (
                <button
                  type="button"
                  onClick={() => onSelectNode(null)}
                  className="inline-flex items-center gap-1 rounded-md border border-[#232f45] px-2.5 py-1 font-mono text-[11px] text-[#9aa8bf] hover:text-[#eef2f8]"
                >
                  <ArrowsCounterClockwise size={12} weight="bold" />
                  <span>Limpiar</span>
                </button>
              )}
            </div>
          )}
        </div>

        {/* Mobile chapter quick selector */}
        <div className="mt-4 flex gap-2 overflow-x-auto pb-2 lg:hidden">
          {STORY_CHAPTERS.map((ch) => (
            <button
              key={ch.id}
              type="button"
              onClick={() => onSelectChapter(ch.id)}
              className={`shrink-0 rounded-lg border px-3 py-1.5 font-mono text-xs transition-colors ${
                activeChapterId === ch.id && mode === "guided"
                  ? "border-[#4f8ff7] bg-[#4f8ff7]/15 text-[#eef2f8]"
                  : "border-[#232f45] bg-[#131926] text-[#9aa8bf]"
              }`}
            >
              {ch.label}
            </button>
          ))}
        </div>

        {/* Main Split Layout (Sticky Desktop / Explicit Stack Mobile) */}
        <div className="mt-6 grid grid-cols-1 gap-8 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <div className="flex flex-col gap-3 lg:sticky lg:top-20">
              <div className="obsidian-grid relative h-[340px] w-full overflow-hidden rounded-xl border border-[#232f45] sm:h-[420px] lg:h-[calc(100dvh-13rem)] lg:min-h-[460px]">
                <KnowledgeGraph
                  targetViewBox={targetViewBox}
                  highlightedNodeIds={activeChapter.highlightNodeIds}
                  selectedNodeId={selectedNodeId}
                  hoveredNodeId={hoveredNodeId}
                  activeCategoryFilter={mode === "free" ? categoryFilter : "all"}
                  onSelectNode={handleToggleNode}
                  onHoverNode={setHoveredNodeId}
                />

                {/* Legend */}
                <div className="pointer-events-none absolute top-3 left-3 hidden flex-wrap gap-2 rounded-lg border border-[#232f45] bg-[#0b0f17]/80 px-2.5 py-1.5 backdrop-blur-sm sm:flex">
                  {(Object.keys(CATEGORY_META) as NodeCategory[])
                    .filter((k) => k !== "core")
                    .map((key) => (
                      <span
                        key={key}
                        className="inline-flex items-center gap-1.5 font-mono text-[10px] text-[#9aa8bf]"
                      >
                        <span
                          className="h-2 w-2 rounded-full"
                          style={{ backgroundColor: CATEGORY_META[key].color }}
                        />
                        {CATEGORY_META[key].label}
                      </span>
                    ))}
                </div>
              </div>

              <NodeInspector
                nodeId={selectedNodeId}
                onSelectNode={(id) => onSelectNode(id)}
                onClose={() => onSelectNode(null)}
              />
            </div>
          </div>

          <div className="lg:col-span-5">
            <StoryRail
              mode={mode}
              activeChapterId={activeChapterId}
              onChapterVisible={onChapterVisible}
              onSelectChapter={onSelectChapter}
              onSelectNode={handleToggleNode}
            />
          </div>
        </div>
      </div>
    </section>
  );
}
