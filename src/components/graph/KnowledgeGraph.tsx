"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { useReducedMotion } from "motion/react";
import {
  CATEGORY_META,
  GRAPH_EDGES,
  GRAPH_NODES,
  GraphNode,
  NodeCategory,
} from "@/data/graph";

interface KnowledgeGraphProps {
  targetViewBox: [number, number, number, number];
  highlightedNodeIds: string[];
  selectedNodeId: string | null;
  hoveredNodeId: string | null;
  activeCategoryFilter: NodeCategory | "all";
  onSelectNode: (nodeId: string) => void;
  onHoverNode: (nodeId: string | null) => void;
}

export function KnowledgeGraph({
  targetViewBox,
  highlightedNodeIds,
  selectedNodeId,
  hoveredNodeId,
  activeCategoryFilter,
  onSelectNode,
  onHoverNode,
}: KnowledgeGraphProps) {
  const reduceMotion = useReducedMotion();
  const [viewBox, setViewBox] = useState<[number, number, number, number]>(targetViewBox);
  const currentBoxRef = useRef<[number, number, number, number]>(targetViewBox);

  useEffect(() => {
    if (reduceMotion) {
      currentBoxRef.current = targetViewBox;
      return;
    }

    let rafId = 0;
    const startBox = [...currentBoxRef.current] as [number, number, number, number];
    const startTime = performance.now();
    const duration = 520;

    const tick = (now: number) => {
      const elapsed = Math.min((now - startTime) / duration, 1);
      const eased = 1 - Math.pow(1 - elapsed, 3);
      const next: [number, number, number, number] = [
        startBox[0] + (targetViewBox[0] - startBox[0]) * eased,
        startBox[1] + (targetViewBox[1] - startBox[1]) * eased,
        startBox[2] + (targetViewBox[2] - startBox[2]) * eased,
        startBox[3] + (targetViewBox[3] - startBox[3]) * eased,
      ];
      currentBoxRef.current = next;
      setViewBox(next);
      if (elapsed < 1) {
        rafId = requestAnimationFrame(tick);
      }
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [reduceMotion, targetViewBox]);

  const nodeMap = useMemo(() => {
    const map = new Map<string, GraphNode>();
    for (const node of GRAPH_NODES) {
      map.set(node.id, node);
    }
    return map;
  }, []);

  const focusId = hoveredNodeId ?? selectedNodeId;

  const activeNeighborhood = useMemo(() => {
    const set = new Set<string>();
    if (!focusId) {
      for (const id of highlightedNodeIds) set.add(id);
      return set;
    }
    set.add(focusId);
    for (const edge of GRAPH_EDGES) {
      if (edge.from === focusId) set.add(edge.to);
      if (edge.to === focusId) set.add(edge.from);
    }
    return set;
  }, [focusId, highlightedNodeIds]);

  const matchesFilter = (node: GraphNode) => {
    if (activeCategoryFilter === "all") return true;
    return node.category === activeCategoryFilter || node.id === "jhefry";
  };

  const effectiveViewBox = reduceMotion ? targetViewBox : viewBox;

  return (
    <svg
      viewBox={`${effectiveViewBox[0].toFixed(1)} ${effectiveViewBox[1].toFixed(1)} ${effectiveViewBox[2].toFixed(1)} ${effectiveViewBox[3].toFixed(1)}`}
      className="h-full w-full select-none"
      role="img"
      aria-label="Grafo interactivo de conocimiento de Jhefry Cabanillas"
    >
      <defs>
        <clipPath id="jhefry-avatar-clip">
          <circle cx={500} cy={350} r={30} />
        </clipPath>
        <radialGradient id="core-glow" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="rgba(224, 169, 82, 0.28)" />
          <stop offset="65%" stopColor="rgba(79, 143, 247, 0.08)" />
          <stop offset="100%" stopColor="rgba(11, 15, 23, 0)" />
        </radialGradient>
      </defs>

      <circle cx={500} cy={350} r={145} fill="url(#core-glow)" pointerEvents="none" />

      {/* Edges */}
      <g>
        {GRAPH_EDGES.map((edge) => {
          const fromNode = nodeMap.get(edge.from);
          const toNode = nodeMap.get(edge.to);
          if (!fromNode || !toNode) return null;

          const visibleByFilter = matchesFilter(fromNode) && matchesFilter(toNode);
          const isFocusEdge =
            focusId !== null && (edge.from === focusId || edge.to === focusId);
          const isChapterEdge =
            focusId === null &&
            activeNeighborhood.has(edge.from) &&
            activeNeighborhood.has(edge.to);

          const active = visibleByFilter && (isFocusEdge || isChapterEdge);

          return (
            <line
              key={`${edge.from}-${edge.to}`}
              x1={fromNode.x}
              y1={fromNode.y}
              x2={toNode.x}
              y2={toNode.y}
              stroke={isFocusEdge ? "#4f8ff7" : active ? "#4f8ff7" : "#26334d"}
              strokeOpacity={!visibleByFilter ? 0.08 : isFocusEdge ? 0.85 : active ? 0.45 : 0.22}
              strokeWidth={isFocusEdge ? 2 : active ? 1.4 : 1}
              className="transition-all duration-200"
            />
          );
        })}
      </g>

      {/* Nodes */}
      <g>
        {GRAPH_NODES.map((node) => {
          const meta = CATEGORY_META[node.category];
          const isCore = node.id === "jhefry";
          const isSelected = selectedNodeId === node.id;
          const isHovered = hoveredNodeId === node.id;
          const inNeighborhood = activeNeighborhood.has(node.id);
          const visibleByFilter = matchesFilter(node);

          const opacity = !visibleByFilter
            ? 0.14
            : inNeighborhood || isCore
            ? 1
            : 0.32;

          return (
            <g
              key={node.id}
              tabIndex={0}
              role="button"
              aria-label={`${node.label} (${meta.label})`}
              onClick={() => onSelectNode(node.id)}
              onMouseEnter={() => onHoverNode(node.id)}
              onMouseLeave={() => onHoverNode(null)}
              onFocus={() => onHoverNode(node.id)}
              onBlur={() => onHoverNode(null)}
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") {
                  e.preventDefault();
                  onSelectNode(node.id);
                }
              }}
              style={{ opacity }}
              className="cursor-pointer outline-none transition-opacity duration-200 focus-visible:opacity-100"
            >
              {(isSelected || isHovered || (isCore && inNeighborhood)) && (
                <circle
                  cx={node.x}
                  cy={node.y}
                  r={node.radius + 7}
                  fill="none"
                  stroke={isCore ? "#e0a952" : meta.color}
                  strokeWidth={isSelected ? 2 : 1.2}
                  strokeOpacity={0.65}
                />
              )}

              <circle
                cx={node.x}
                cy={node.y}
                r={node.radius}
                fill={isCore ? "#131926" : "#111827"}
                stroke={isSelected || isHovered ? "#eef2f8" : meta.color}
                strokeWidth={isCore ? 2.4 : node.category === "project" ? 2 : 1.5}
              />

              {isCore ? (
                <image
                  href="/images/dev-pixel.png"
                  x={node.x - 30}
                  y={node.y - 30}
                  width={60}
                  height={60}
                  clipPath="url(#jhefry-avatar-clip)"
                  preserveAspectRatio="xMidYMid slice"
                />
              ) : (
                <circle
                  cx={node.x}
                  cy={node.y}
                  r={node.category === "project" ? 5 : 3.5}
                  fill={meta.color}
                />
              )}

              <text
                x={node.x}
                y={node.y + node.radius + 16}
                textAnchor="middle"
                fill={inNeighborhood || isSelected ? "#eef2f8" : "#9aa8bf"}
                fontSize={isCore ? 13 : node.category === "project" ? 12 : 10.5}
                fontWeight={isCore || node.category === "project" ? 600 : 500}
                className="pointer-events-none font-sans"
              >
                {node.label}
              </text>
            </g>
          );
        })}
      </g>
    </svg>
  );
}
