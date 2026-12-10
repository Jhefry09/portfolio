"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { useMotionValueEvent, useScroll } from "motion/react";
import { GRAPH_NODES, NodeCategory, WAYPOINTS } from "@/data/graph";
import { Navbar } from "@/components/layout/Navbar";
import { CommandPalette } from "@/components/layout/CommandPalette";
import { SpatialCanvas } from "@/components/graph/SpatialCanvas";
import { FloatingHud } from "@/components/graph/FloatingHud";
import { NodeInspector } from "@/components/graph/NodeInspector";

export function PortfolioClient() {
  const { scrollYProgress } = useScroll();
  const [paletteOpen, setPaletteOpen] = useState(false);
  const [mode, setMode] = useState<"guided" | "free">("guided");
  const [activeStopIndex, setActiveStopIndex] = useState(0);
  const [selectedNodeId, setSelectedNodeId] = useState<string | null>(null);
  const [categoryFilter, setCategoryFilter] = useState<NodeCategory | "all">("all");
  const [focusTarget, setFocusTarget] = useState<{
    x: number;
    y: number;
    ts: number;
  } | null>(null);

  const activeStopRef = useRef(0);

  useMotionValueEvent(scrollYProgress, "change", (latest) => {
    if (mode !== "guided") return;
    let nearest = 0;
    let minDist = Infinity;
    for (let i = 0; i < WAYPOINTS.length; i++) {
      const dist = Math.abs(latest - WAYPOINTS[i].progress);
      if (dist < minDist) {
        minDist = dist;
        nearest = i;
      }
    }
    if (nearest !== activeStopRef.current) {
      activeStopRef.current = nearest;
      setActiveStopIndex(nearest);
    }
  });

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

  const handleJumpToStop = useCallback((index: number) => {
    const clamped = Math.max(0, Math.min(WAYPOINTS.length - 1, index));
    setMode("guided");
    setSelectedNodeId(null);
    setCategoryFilter("all");
    activeStopRef.current = clamped;
    setActiveStopIndex(clamped);

    const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
    const targetY = maxScroll * WAYPOINTS[clamped].progress;
    window.scrollTo({ top: targetY, behavior: "smooth" });
  }, []);

  const handleSelectNode = useCallback((nodeId: string) => {
    const node = GRAPH_NODES.find((n) => n.id === nodeId);
    if (!node) return;
    setSelectedNodeId(nodeId);
    setMode("free");
    setCategoryFilter("all");
    setFocusTarget({ x: node.x, y: node.y, ts: Date.now() });
  }, []);

  const handleToggleMode = useCallback(() => {
    setMode((prev) => {
      if (prev === "guided") {
        setFocusTarget(null);
        return "free";
      }
      setSelectedNodeId(null);
      setCategoryFilter("all");
      return "guided";
    });
  }, []);

  return (
    <div className="relative bg-[#0b0f17] text-[#eef2f8]">
      {/* Native vertical scroll track driving the full-screen spatial camera */}
      <div className="h-[600dvh] w-full" aria-hidden="true" />

      <Navbar
        mode={mode}
        activeStopIndex={activeStopIndex}
        onJumpToStop={handleJumpToStop}
        onToggleMode={handleToggleMode}
        onOpenPalette={() => setPaletteOpen(true)}
      />

      <SpatialCanvas
        scrollYProgress={scrollYProgress}
        mode={mode}
        activeStopIndex={activeStopIndex}
        selectedNodeId={selectedNodeId}
        categoryFilter={categoryFilter}
        focusTarget={focusTarget}
        onSelectNode={handleSelectNode}
        onChangeCategoryFilter={setCategoryFilter}
      />

      <FloatingHud
        activeStopIndex={activeStopIndex}
        mode={mode}
        onJumpToStop={handleJumpToStop}
        onSelectNode={handleSelectNode}
      />

      <NodeInspector
        nodeId={selectedNodeId}
        onSelectNode={handleSelectNode}
        onClose={() => setSelectedNodeId(null)}
      />

      <CommandPalette
        open={paletteOpen}
        onClose={() => setPaletteOpen(false)}
        onSelectNode={handleSelectNode}
        onSelectStopIndex={handleJumpToStop}
      />
    </div>
  );
}
