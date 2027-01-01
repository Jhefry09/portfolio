import type { ReactNode } from "react";

export default function DemosLayout({ children }: { children: ReactNode }) {
  return <div className="min-h-screen bg-[var(--niri-bg)] text-[var(--niri-ink)]">{children}</div>;
}
