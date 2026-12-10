"use client";

import type { ReactNode } from "react";
import Link from "next/link";
import { ArrowLeft, Flask } from "@phosphor-icons/react";
import { PROJECTS, ProjectSlug } from "@/data/projects";

interface DemoShellProps {
  currentSlug: ProjectSlug;
  title: string;
  children: ReactNode;
}

export function DemoShell({ currentSlug, title, children }: DemoShellProps) {
  return (
    <div className="min-h-screen bg-[#0b0f17] text-[#eef2f8]">
      <header className="sticky top-0 z-40 border-b border-[#232f45] bg-[#0b0f17]/90 backdrop-blur-md">
        <div className="mx-auto flex h-14 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
          <div className="flex min-w-0 items-center gap-3">
            <Link
              href="/#proyectos"
              className="inline-flex shrink-0 items-center gap-1.5 rounded-lg border border-[#232f45] bg-[#131926] px-3 py-1.5 text-xs font-medium text-[#eef2f8] transition-colors hover:border-[#4f8ff7]/70 hover:text-[#4f8ff7]"
            >
              <ArrowLeft size={14} weight="bold" />
              <span>Portfolio</span>
            </Link>
            <span className="truncate text-sm font-semibold text-[#eef2f8]">{title}</span>
          </div>

          <div className="flex items-center gap-3">
            <span className="hidden items-center gap-1.5 rounded-md border border-[#e0a952]/35 bg-[#e0a952]/10 px-2.5 py-1 font-mono text-[11px] text-[#e0a952] sm:inline-flex">
              <Flask size={13} weight="bold" />
              <span>Entorno simulado con datos sinteticos</span>
            </span>

            <nav className="hidden items-center gap-1 md:flex" aria-label="Cambiar de demo">
              {PROJECTS.map((proj) => {
                const active = proj.slug === currentSlug;
                return (
                  <Link
                    key={proj.slug}
                    href={proj.href}
                    className={`rounded-md px-2.5 py-1 font-mono text-[11px] transition-colors ${
                      active
                        ? "bg-[#4f8ff7] font-semibold text-[#0b0f17]"
                        : "text-[#9aa8bf] hover:bg-[#131926] hover:text-[#eef2f8]"
                    }`}
                  >
                    {proj.slug}
                  </Link>
                );
              })}
            </nav>
          </div>
        </div>
      </header>

      <main>{children}</main>
    </div>
  );
}
