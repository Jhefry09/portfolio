"use client";

import Image from "next/image";
import { Compass, FilePdf, Graph, MagnifyingGlass } from "@phosphor-icons/react";
import { WAYPOINTS } from "@/data/graph";
import { PROFILE } from "@/data/profile";

interface NavbarProps {
  mode: "guided" | "free";
  activeStopIndex: number;
  onJumpToStop: (index: number) => void;
  onToggleMode: () => void;
  onOpenPalette: () => void;
}

export function Navbar({
  mode,
  activeStopIndex,
  onJumpToStop,
  onToggleMode,
  onOpenPalette,
}: NavbarProps) {
  return (
    <header className="fixed inset-x-0 top-0 z-40 h-14 border-b border-[#232f45] bg-[#0b0f17]/82 backdrop-blur-md">
      <div className="mx-auto flex h-full max-w-7xl items-center justify-between gap-3 px-4 sm:px-6">
        <button
          type="button"
          onClick={() => onJumpToStop(0)}
          className="flex items-center gap-2.5 rounded-lg py-1 pr-2 text-sm font-semibold tracking-tight text-[#eef2f8] transition-colors hover:text-[#4f8ff7]"
        >
          <span className="relative h-7 w-7 overflow-hidden rounded-lg border border-[#e0a952]/50 bg-[#131926]">
            <Image
              src="/images/dev-pixel.png"
              alt="Jhefry Cabanillas"
              fill
              sizes="28px"
              className="object-cover"
            />
          </span>
          <span className="whitespace-nowrap">Jhefry Cabanillas</span>
        </button>

        <nav
          className="hidden items-center gap-1 rounded-lg border border-[#232f45] bg-[#131926]/80 p-1 lg:flex"
          aria-label="Paradas del mapa"
        >
          {WAYPOINTS.map((wp, idx) => {
            const active = mode === "guided" && idx === activeStopIndex;
            return (
              <button
                key={wp.id}
                type="button"
                onClick={() => onJumpToStop(idx)}
                className={`whitespace-nowrap rounded-md px-2.5 py-1 text-xs font-medium transition-colors ${
                  active
                    ? "bg-[#4f8ff7] font-semibold text-[#0b0f17]"
                    : "text-[#9aa8bf] hover:text-[#eef2f8]"
                }`}
              >
                {wp.navLabel}
              </button>
            );
          })}
        </nav>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={onToggleMode}
            className={`inline-flex items-center gap-1.5 whitespace-nowrap rounded-lg border px-2.5 py-1.5 text-xs font-semibold transition-colors ${
              mode === "free"
                ? "border-[#4f8ff7] bg-[#4f8ff7]/15 text-[#4f8ff7]"
                : "border-[#232f45] bg-[#131926] text-[#eef2f8] hover:border-[#4f8ff7]/60"
            }`}
          >
            {mode === "free" ? (
              <>
                <Compass size={14} weight="bold" />
                <span>Seguir scroll</span>
              </>
            ) : (
              <>
                <Graph size={14} weight="bold" />
                <span className="hidden sm:inline">Explorar libre</span>
                <span className="sm:hidden">Libre</span>
              </>
            )}
          </button>

          <button
            type="button"
            onClick={onOpenPalette}
            className="inline-flex items-center gap-1.5 rounded-lg border border-[#232f45] bg-[#131926] px-2.5 py-1.5 text-xs font-medium text-[#9aa8bf] transition-colors hover:border-[#4f8ff7]/60 hover:text-[#eef2f8]"
            aria-label="Abrir buscador rapido"
          >
            <MagnifyingGlass size={14} weight="bold" className="text-[#4f8ff7]" />
            <kbd className="hidden font-mono text-[10px] text-[#9aa8bf] sm:inline">Ctrl K</kbd>
          </button>

          <a
            href={PROFILE.cvUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden items-center gap-1.5 whitespace-nowrap rounded-lg border border-[#232f45] bg-[#131926] px-2.5 py-1.5 text-xs font-medium text-[#eef2f8] transition-colors hover:border-[#e0a952]/70 sm:inline-flex"
          >
            <FilePdf size={14} weight="bold" className="text-[#e0a952]" />
            <span>CV</span>
          </a>
        </div>
      </div>
    </header>
  );
}
