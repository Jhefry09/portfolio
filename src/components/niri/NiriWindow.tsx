"use client";

import type { ReactNode } from "react";

interface NiriWindowProps {
  id: string;
  label: string;
  isActive: boolean;
  onFocus: () => void;
  children: ReactNode;
}

export function NiriWindow({ id, label, isActive, onFocus, children }: NiriWindowProps) {
  return (
    <article
      id={id}
      aria-label={label}
      data-active={isActive ? "true" : "false"}
      onClick={() => {
        if (!isActive) onFocus();
      }}
      className={`niri-window-shape niri-window-contain relative flex shrink-0 flex-col overflow-hidden border-2 transition-[opacity,transform,scale,border-color] duration-200 ease-out ${
        isActive
          ? "niri-glass-active scale-100 border-[var(--matugen-primary)] bg-[var(--matugen-surface-active)] opacity-100"
          : "niri-glass-inactive cursor-pointer scale-[0.985] border-white/12 bg-[var(--matugen-surface)] opacity-[0.86] hover:border-[var(--matugen-primary)]/55 hover:opacity-95"
      } w-[90vw] snap-center md:h-full md:w-[min(84vw,1380px)]`}
    >
      <div data-niri-scroll className="niri-scroll-inner flex h-full flex-col overflow-y-auto">
        {children}
      </div>
    </article>
  );
}
