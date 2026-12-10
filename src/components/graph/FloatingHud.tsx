"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Check,
  Copy,
  FilePdf,
  GithubLogo,
  LinkedinLogo,
} from "@phosphor-icons/react";
import { GRAPH_NODES, WAYPOINTS } from "@/data/graph";
import { PROFILE } from "@/data/profile";
import { PROJECTS } from "@/data/projects";

interface FloatingHudProps {
  activeStopIndex: number;
  mode: "guided" | "free";
  onJumpToStop: (index: number) => void;
  onSelectNode: (nodeId: string) => void;
}

export function FloatingHud({
  activeStopIndex,
  mode,
  onJumpToStop,
  onSelectNode,
}: FloatingHudProps) {
  const reduceMotion = useReducedMotion();
  const [copiedEmail, setCopiedEmail] = useState(false);

  if (mode === "free") return null;

  const wp = WAYPOINTS[activeStopIndex] ?? WAYPOINTS[0];

  const handleCopyEmail = () => {
    navigator.clipboard?.writeText(PROFILE.email);
    setCopiedEmail(true);
    setTimeout(() => setCopiedEmail(false), 1800);
  };

  return (
    <aside
      aria-label="Narrativa del recorrido"
      className="fixed bottom-4 left-4 right-4 z-20 sm:bottom-6 sm:left-6 sm:right-auto sm:w-[430px]"
    >
      <div className="overflow-hidden rounded-xl border border-[#232f45] bg-[#0b0f17]/88 shadow-[0_24px_70px_rgba(0,0,0,0.65)] backdrop-blur-md">
        <div className="max-h-[44dvh] overflow-y-auto p-4 sm:max-h-[72dvh] sm:p-5">
          <AnimatePresence mode="wait">
            <motion.div
              key={wp.id}
              initial={reduceMotion ? false : { opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={reduceMotion ? undefined : { opacity: 0, y: -6 }}
              transition={{ duration: 0.2 }}
            >
              <div className="flex items-center justify-between gap-2">
                <span className="font-mono text-[11px] font-medium text-[#4f8ff7]">
                  {wp.stepLabel}
                </span>
                <span className="font-mono text-[11px] text-[#9aa8bf]">
                  {activeStopIndex + 1} / {WAYPOINTS.length}
                </span>
              </div>

              {wp.id === "core" ? (
                <>
                  <div className="relative mt-3 aspect-[16/9] w-full overflow-hidden rounded-lg border border-[#232f45] bg-[#131926]">
                    <Image
                      src="/images/hero-pixel.png"
                      alt="Jhefry Cabanillas en su estacion de trabajo"
                      fill
                      priority
                      sizes="(max-width: 640px) 100vw, 400px"
                      className="object-cover"
                    />
                  </div>
                  <h1 className="mt-3.5 text-xl font-bold leading-snug tracking-tight text-[#eef2f8] sm:text-2xl">
                    {PROFILE.heroHeadline}
                  </h1>
                  <p className="mt-2 text-xs leading-relaxed text-[#9aa8bf] sm:text-sm">
                    {PROFILE.heroSubtext}
                  </p>
                  <div className="mt-4 flex flex-wrap items-center gap-2.5">
                    <button
                      type="button"
                      onClick={() => onJumpToStop(2)}
                      className="inline-flex items-center gap-1.5 whitespace-nowrap rounded-lg bg-[#4f8ff7] px-3.5 py-2 text-xs font-semibold text-[#0b0f17] transition-colors hover:bg-[#6ba2ff] active:scale-[0.98]"
                    >
                      <span>Ver proyectos</span>
                      <ArrowRight size={14} weight="bold" />
                    </button>
                    <a
                      href={PROFILE.cvUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 whitespace-nowrap rounded-lg border border-[#232f45] bg-[#131926] px-3.5 py-2 text-xs font-semibold text-[#eef2f8] transition-colors hover:border-[#e0a952]/60"
                    >
                      <FilePdf size={14} weight="bold" className="text-[#e0a952]" />
                      <span>Descargar CV</span>
                    </a>
                  </div>
                </>
              ) : (
                <>
                  <h2 className="mt-2 text-lg font-bold leading-snug tracking-tight text-[#eef2f8] sm:text-xl">
                    {wp.title}
                  </h2>
                  <p className="mt-2 text-xs leading-relaxed text-[#9aa8bf] sm:text-sm">
                    {wp.summary}
                  </p>

                  {wp.id === "projects" ? (
                    <div className="mt-3.5 grid grid-cols-1 gap-2 sm:grid-cols-2">
                      {PROJECTS.map((proj) => (
                        <Link
                          key={proj.slug}
                          href={proj.href}
                          className="group flex items-center justify-between gap-2 rounded-lg border border-[#232f45] bg-[#131926] px-3 py-2 text-xs font-semibold text-[#eef2f8] transition-colors hover:border-[#4f8ff7]/70 hover:text-[#4f8ff7]"
                        >
                          <span className="truncate">{proj.title}</span>
                          <ArrowUpRight size={14} weight="bold" className="shrink-0" />
                        </Link>
                      ))}
                    </div>
                  ) : wp.id === "overview" ? (
                    <div className="mt-3.5 flex flex-wrap items-center gap-2">
                      <button
                        type="button"
                        onClick={handleCopyEmail}
                        className="inline-flex items-center gap-1.5 rounded-lg border border-[#232f45] bg-[#131926] px-3 py-2 text-xs font-semibold text-[#eef2f8] hover:border-[#4f8ff7]/70"
                      >
                        {copiedEmail ? (
                          <>
                            <Check size={14} weight="bold" className="text-[#5bb386]" />
                            <span>Copiado</span>
                          </>
                        ) : (
                          <>
                            <Copy size={14} weight="bold" className="text-[#4f8ff7]" />
                            <span>Copiar correo</span>
                          </>
                        )}
                      </button>
                      <a
                        href={PROFILE.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 rounded-lg border border-[#232f45] bg-[#131926] px-3 py-2 text-xs font-medium text-[#9aa8bf] hover:text-[#eef2f8]"
                      >
                        <GithubLogo size={14} weight="bold" />
                        <span>GitHub</span>
                      </a>
                      <a
                        href={PROFILE.linkedin}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 rounded-lg border border-[#232f45] bg-[#131926] px-3 py-2 text-xs font-medium text-[#9aa8bf] hover:text-[#eef2f8]"
                      >
                        <LinkedinLogo size={14} weight="bold" />
                        <span>LinkedIn</span>
                      </a>
                      <a
                        href={PROFILE.cvUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 rounded-lg border border-[#232f45] bg-[#131926] px-3 py-2 text-xs font-medium text-[#eef2f8] hover:border-[#e0a952]/70"
                      >
                        <FilePdf size={14} weight="bold" className="text-[#e0a952]" />
                        <span>CV</span>
                      </a>
                    </div>
                  ) : (
                    <>
                      <ul className="mt-3 space-y-1.5 text-xs text-[#cbd5e1]">
                        {wp.points.map((point) => (
                          <li key={point} className="flex items-start gap-2">
                            <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#4f8ff7]" />
                            <span>{point}</span>
                          </li>
                        ))}
                      </ul>
                      <div className="mt-3 flex flex-wrap gap-1.5">
                        {wp.highlightNodeIds
                          .filter((id) => id !== "jhefry")
                          .slice(0, 5)
                          .map((id) => {
                            const node = GRAPH_NODES.find((n) => n.id === id);
                            if (!node) return null;
                            return (
                              <button
                                key={id}
                                type="button"
                                onClick={() => onSelectNode(id)}
                                className="rounded-md border border-[#232f45] bg-[#131926] px-2 py-1 font-mono text-[10.5px] text-[#9aa8bf] transition-colors hover:border-[#4f8ff7]/70 hover:text-[#eef2f8]"
                              >
                                {node.label}
                              </button>
                            );
                          })}
                      </div>
                    </>
                  )}
                </>
              )}
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Footer step navigation */}
        <div className="flex items-center justify-between border-t border-[#232f45] bg-[#131926]/80 px-4 py-2.5">
          <button
            type="button"
            disabled={activeStopIndex === 0}
            onClick={() => onJumpToStop(Math.max(0, activeStopIndex - 1))}
            className="inline-flex items-center gap-1 rounded-md px-2 py-1 text-xs font-medium text-[#9aa8bf] transition-colors hover:text-[#eef2f8] disabled:pointer-events-none disabled:opacity-35"
          >
            <ArrowLeft size={14} weight="bold" />
            <span>Anterior</span>
          </button>

          <div className="flex items-center gap-1.5">
            {WAYPOINTS.map((item, idx) => (
              <button
                key={item.id}
                type="button"
                onClick={() => onJumpToStop(idx)}
                aria-label={`Ir a ${item.navLabel}`}
                className={`h-1.5 rounded-full transition-all ${
                  idx === activeStopIndex ? "w-5 bg-[#4f8ff7]" : "w-1.5 bg-[#232f45] hover:bg-[#9aa8bf]"
                }`}
              />
            ))}
          </div>

          <button
            type="button"
            disabled={activeStopIndex === WAYPOINTS.length - 1}
            onClick={() => onJumpToStop(Math.min(WAYPOINTS.length - 1, activeStopIndex + 1))}
            className="inline-flex items-center gap-1 rounded-md px-2 py-1 text-xs font-medium text-[#4f8ff7] transition-colors hover:text-[#6ba2ff] disabled:pointer-events-none disabled:opacity-35"
          >
            <span>Siguiente</span>
            <ArrowRight size={14} weight="bold" />
          </button>
        </div>
      </div>
    </aside>
  );
}
