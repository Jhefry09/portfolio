"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import { ArrowUpRight } from "@phosphor-icons/react";
import { ChapterId, GRAPH_NODES, STORY_CHAPTERS } from "@/data/graph";

interface StoryRailProps {
  mode: "guided" | "free";
  activeChapterId: ChapterId;
  onChapterVisible: (chapterId: ChapterId) => void;
  onSelectChapter: (chapterId: ChapterId) => void;
  onSelectNode: (nodeId: string) => void;
}

export function StoryRail({
  mode,
  activeChapterId,
  onChapterVisible,
  onSelectChapter,
  onSelectNode,
}: StoryRailProps) {
  const cardRefs = useRef<Record<string, HTMLElement | null>>({});

  useEffect(() => {
    if (mode !== "guided") return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            const id = entry.target.getAttribute("data-chapter") as ChapterId | null;
            if (id) onChapterVisible(id);
          }
        }
      },
      {
        rootMargin: "-35% 0px -45% 0px",
        threshold: 0.1,
      }
    );

    for (const ch of STORY_CHAPTERS) {
      const el = cardRefs.current[ch.id];
      if (el) observer.observe(el);
    }

    return () => observer.disconnect();
  }, [mode, onChapterVisible]);

  const projectNodes = GRAPH_NODES.filter((n) => n.category === "project" && n.href);

  return (
    <div className="space-y-6 lg:space-y-10 lg:pb-16">
      {STORY_CHAPTERS.map((chapter) => {
        const isActive = activeChapterId === chapter.id;

        return (
          <article
            key={chapter.id}
            id={`chapter-${chapter.id}`}
            data-chapter={chapter.id}
            ref={(el) => {
              cardRefs.current[chapter.id] = el;
            }}
            onClick={() => onSelectChapter(chapter.id)}
            className={`cursor-pointer rounded-xl border p-6 transition-all ${
              isActive
                ? "border-[#4f8ff7]/70 bg-[#131926] shadow-[0_12px_40px_rgba(79,143,247,0.1)]"
                : "border-[#232f45] bg-[#131926]/55 hover:border-[#232f45]/90 hover:bg-[#131926]/80"
            }`}
          >
            <div className="flex items-center justify-between gap-2">
              <span
                className={`font-mono text-xs font-medium ${
                  isActive ? "text-[#4f8ff7]" : "text-[#9aa8bf]"
                }`}
              >
                {chapter.label}
              </span>
              {isActive && (
                <span className="rounded bg-[#4f8ff7]/15 px-2 py-0.5 font-mono text-[10px] text-[#4f8ff7]">
                  Activo
                </span>
              )}
            </div>

            <h3 className="mt-2.5 text-xl font-semibold tracking-tight text-[#eef2f8]">
              {chapter.title}
            </h3>

            <p className="mt-2.5 text-sm leading-relaxed text-[#9aa8bf]">
              {chapter.summary}
            </p>

            <ul className="mt-4 space-y-2 text-sm text-[#cbd5e1]">
              {chapter.points.map((point) => (
                <li key={point} className="flex items-start gap-2">
                  <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#4f8ff7]" />
                  <span>{point}</span>
                </li>
              ))}
            </ul>

            {chapter.id === "projects" && (
              <div
                className="mt-5 grid grid-cols-1 gap-2 sm:grid-cols-2"
                onClick={(e) => e.stopPropagation()}
              >
                {projectNodes.map((proj) => (
                  <Link
                    key={proj.id}
                    href={proj.href!}
                    className="flex items-center justify-between rounded-lg border border-[#232f45] bg-[#0b0f17] px-3 py-2 text-xs font-medium text-[#eef2f8] transition-colors hover:border-[#4f8ff7]/70 hover:text-[#4f8ff7]"
                  >
                    <span className="truncate">{proj.label}</span>
                    <ArrowUpRight size={14} weight="bold" className="shrink-0" />
                  </Link>
                ))}
              </div>
            )}

            <div
              className="mt-4 flex flex-wrap gap-1.5"
              onClick={(e) => e.stopPropagation()}
            >
              {chapter.highlightNodeIds
                .filter((id) => id !== "jhefry")
                .slice(0, 5)
                .map((id) => {
                  const target = GRAPH_NODES.find((n) => n.id === id);
                  if (!target) return null;
                  return (
                    <button
                      key={id}
                      type="button"
                      onClick={() => onSelectNode(id)}
                      className="rounded-md border border-[#232f45] bg-[#0b0f17]/80 px-2 py-1 font-mono text-[11px] text-[#9aa8bf] transition-colors hover:border-[#4f8ff7]/60 hover:text-[#eef2f8]"
                    >
                      {target.label}
                    </button>
                  );
                })}
            </div>
          </article>
        );
      })}
    </div>
  );
}
