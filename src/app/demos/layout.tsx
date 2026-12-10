import type { ReactNode } from "react";

export default function DemosLayout({ children }: { children: ReactNode }) {
  return <div className="min-h-screen bg-[#0b0f17] text-[#eef2f8]">{children}</div>;
}
