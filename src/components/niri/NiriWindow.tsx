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
      className={`niri-window-shape relative flex shrink-0 flex-col overflow-hidden border-2 transition-[opacity,border-color,background-color,box-shadow] duration-300 ${
        isActive
          ? "niri-window-shadow border-[#9dbbfd] bg-[var(--niri-surface-active)] opacity-100"
          : "cursor-pointer border-[var(--niri-border)] bg-[var(--niri-surface)] opacity-90 hover:border-[#9dbbfd]/60 hover:opacity-95"
      } w-[90vw] snap-center md:h-full md:w-[min(84vw,1380px)]`}
    >
      <div data-niri-scroll className="niri-scroll-inner flex h-full flex-col overflow-y-auto">
        {children}
      </div>
    </article>
  );
}
