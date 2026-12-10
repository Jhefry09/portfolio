"use client";

import { useCallback, useEffect, useState } from "react";
import { ChapterId, NodeCategory } from "@/data/graph";
import { Navbar } from "@/components/layout/Navbar";
import { CommandPalette } from "@/components/layout/CommandPalette";
import { Hero } from "./Hero";
import { ObsidianSection } from "@/components/graph/ObsidianSection";
import { ProjectsGrid } from "./ProjectsGrid";
import { ContactFooter } from "./ContactFooter";

export function PortfolioClient() {
  const [paletteOpen, setPaletteOpen] = useState(false);
  const [graphMode, setGraphMode] = useState<"guided" | "free">("guided");
  const [activeChapterId, setActiveChapterId] = useState<ChapterId>("core");
  const [selectedNodeId, setSelectedNodeId] = useState<string | null>(null);
  const [categoryFilter, setCategoryFilter] = useState<NodeCategory | "all">("all");

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setPaletteOpen((prev) => !prev);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  const handleSelectNodeFromPalette = useCallback((nodeId: string) => {
    setGraphMode("free");
    setCategoryFilter("all");
    setSelectedNodeId(nodeId);
    const el = document.getElementById("grafo");
    el?.scrollIntoView({ behavior: "smooth", block: "start" });
  }, []);

  const handleSelectChapterFromPalette = useCallback((chapterId: string) => {
    const id = chapterId as ChapterId;
    setGraphMode("guided");
    setSelectedNodeId(null);
    setCategoryFilter("all");
    setActiveChapterId(id);
    const el = document.getElementById(`chapter-${id}`);
    el?.scrollIntoView({ behavior: "smooth", block: "center" });
  }, []);

  const handleSelectChapter = useCallback((chapterId: ChapterId) => {
    setGraphMode("guided");
    setSelectedNodeId(null);
    setCategoryFilter("all");
    setActiveChapterId(chapterId);
  }, []);

  return (
    <div className="min-h-screen bg-[#0b0f17] text-[#eef2f8]">
      <Navbar onOpenPalette={() => setPaletteOpen(true)} />

      <main>
        <Hero />
        <ObsidianSection
          mode={graphMode}
          activeChapterId={activeChapterId}
          selectedNodeId={selectedNodeId}
          categoryFilter={categoryFilter}
          onChangeMode={setGraphMode}
          onSelectChapter={handleSelectChapter}
          onChapterVisible={setActiveChapterId}
          onSelectNode={setSelectedNodeId}
          onChangeCategoryFilter={setCategoryFilter}
        />
        <ProjectsGrid />
      </main>

      <ContactFooter />

      <CommandPalette
        open={paletteOpen}
        onClose={() => setPaletteOpen(false)}
        onSelectNode={handleSelectNodeFromPalette}
        onSelectChapter={handleSelectChapterFromPalette}
      />
    </div>
  );
}
