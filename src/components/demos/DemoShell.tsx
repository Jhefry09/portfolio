"use client";

import type { ReactNode } from "react";
import Link from "next/link";
import { ArrowLeft, Flask } from "@phosphor-icons/react";
import { PROJECTS, type ProjectSlug } from "@/data/projects";

interface DemoShellProps {
  currentSlug: ProjectSlug;
  title: string;
  children: ReactNode;
}

export function DemoShell({ currentSlug, title, children }: DemoShellProps) {
  return (
    <div className="relative min-h-screen bg-[var(--niri-bg)] text-[var(--niri-ink)]">
      <div aria-hidden="true" className="niri-backdrop pointer-events-none fixed inset-0 -z-10" />

      <header
        style={{ viewTransitionName: "dms-topbar" }}
        className="sticky top-0 z-40 h-12 border-b border-[var(--niri-border-subtle)] bg-[var(--niri-bar-bg)] px-2 sm:px-4"
      >
        <div className="mx-auto flex h-full max-w-7xl items-center justify-between gap-3">
          <div className="flex min-w-0 items-center gap-2.5">
            <Link
              href="/"
              transitionTypes={["nav-back"]}
              className="inline-flex h-8 shrink-0 items-center gap-1.5 rounded-full border border-[var(--niri-border)] bg-[var(--niri-surface)] px-3 text-xs font-medium text-[var(--niri-ink)] whitespace-nowrap transition-colors hover:border-[#9dbbfd] hover:text-[#9dbbfd] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#9dbbfd]"
            >
              <ArrowLeft size={14} weight="bold" />
              <span>Volver al portfolio</span>
            </Link>
            <span className="truncate font-display text-sm font-semibold text-[var(--niri-ink)]">
              {title}
            </span>
          </div>

          <div className="flex items-center gap-3">
            <span className="hidden items-center gap-1.5 text-xs text-[var(--niri-ink-secondary)] sm:inline-flex">
              <Flask size={14} weight="regular" className="text-[#9dbbfd]" />
              <span>Vista previa simulada</span>
            </span>

            <nav className="hidden items-center gap-1 md:flex" aria-label="Cambiar de demo">
              {PROJECTS.map((proj) => {
                const active = proj.slug === currentSlug;
                return (
                  <Link
                    key={proj.slug}
                    href={proj.href}
                    className={`rounded-full px-2.5 py-1 text-xs font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#9dbbfd] ${
                      active
                        ? "bg-[#9dbbfd] font-semibold text-[#0b0e17]"
                        : "text-[var(--niri-ink-secondary)] hover:bg-[var(--niri-surface-committed)] hover:text-[var(--niri-ink)]"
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
