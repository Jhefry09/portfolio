"use client";

import { useEffect, useMemo, useRef, useState, useSyncExternalStore } from "react";
import {
  motion,
  MotionValue,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
} from "motion/react";
import { MagnifyingGlassMinus, MagnifyingGlassPlus, Crosshair } from "@phosphor-icons/react";
import {
  CATEGORY_META,
  GRAPH_EDGES,
  GRAPH_NODES,
  GraphNode,
  NodeCategory,
  WAYPOINTS,
  WORLD_HEIGHT,
  WORLD_WIDTH,
} from "@/data/graph";

interface SpatialCanvasProps {
  scrollYProgress: MotionValue<number>;
  mode: "guided" | "free";
  activeStopIndex: number;
  selectedNodeId: string | null;
  categoryFilter: NodeCategory | "all";
  focusTarget: { x: number; y: number; ts: number } | null;
  onSelectNode: (nodeId: string) => void;
  onChangeCategoryFilter: (cat: NodeCategory | "all") => void;
}

const FILTER_CATEGORIES: { id: NodeCategory | "all"; label: string }[] = [
  { id: "all", label: "Todos" },
  { id: "project", label: "Proyectos" },
  { id: "skill", label: "Skills" },
  { id: "tool", label: "Herramientas" },
  { id: "experience", label: "Experiencia" },
  { id: "certification", label: "Formacion" },
];

function subscribeMobile(cb: () => void) {
  const mq = window.matchMedia("(max-width: 767px)");
  mq.addEventListener("change", cb);
  return () => mq.removeEventListener("change", cb);
}

function getMobileSnapshot() {
  return window.matchMedia("(max-width: 767px)").matches;
}

function getServerSnapshot() {
  return false;
}

const JOURNEY_PATH_D = WAYPOINTS.slice(0, 5)
  .map((wp, idx) => `${idx === 0 ? "M" : "L"} ${wp.x} ${wp.y}`)
  .join(" ");

export function SpatialCanvas({
  scrollYProgress,
  mode,
  activeStopIndex,
  selectedNodeId,
  categoryFilter,
  focusTarget,
  onSelectNode,
  onChangeCategoryFilter,
}: SpatialCanvasProps) {
  const reduceMotion = useReducedMotion();
  const isMobile = useSyncExternalStore(subscribeMobile, getMobileSnapshot, getServerSnapshot);
  const [hoveredNodeId, setHoveredNodeId] = useState<string | null>(null);
  const [isDragging, setIsDragging] = useState(false);

  const progressStops = useMemo(() => WAYPOINTS.map((w) => w.progress), []);
  const scaleStops = useMemo(
    () => WAYPOINTS.map((w) => (isMobile ? w.mobileScale : w.scale)),
    [isMobile]
  );
  const xStops = useMemo(
    () => WAYPOINTS.map((w, i) => (WORLD_WIDTH / 2 - w.x) * scaleStops[i]),
    [scaleStops]
  );
  const yStops = useMemo(
    () => WAYPOINTS.map((w, i) => (WORLD_HEIGHT / 2 - w.y) * scaleStops[i]),
    [scaleStops]
  );

  // Scroll-driven guided camera
  const guidedXRaw = useTransform(scrollYProgress, progressStops, xStops);
  const guidedYRaw = useTransform(scrollYProgress, progressStops, yStops);
  const guidedScaleRaw = useTransform(scrollYProgress, progressStops, scaleStops);

  const springConfig = reduceMotion
    ? { stiffness: 1000, damping: 100 }
    : { stiffness: 90, damping: 24, mass: 0.6 };

  const guidedX = useSpring(guidedXRaw, springConfig);
  const guidedY = useSpring(guidedYRaw, springConfig);
  const guidedScale = useSpring(guidedScaleRaw, springConfig);

  // Free exploration camera
  const freeX = useMotionValue(0);
  const freeY = useMotionValue(0);
  const freeScale = useMotionValue(isMobile ? 0.42 : 0.72);

  const freeXSpring = useSpring(freeX, springConfig);
  const freeYSpring = useSpring(freeY, springConfig);
  const freeScaleSpring = useSpring(freeScale, springConfig);

  const dragRef = useRef<{
    active: boolean;
    startX: number;
    startY: number;
    originX: number;
    originY: number;
    moved: boolean;
  }>({ active: false, startX: 0, startY: 0, originX: 0, originY: 0, moved: false });

  // Sync free camera when entering free mode or focusing a specific node
  useEffect(() => {
    if (mode !== "free") return;
    if (focusTarget) {
      const targetS = isMobile ? 0.65 : 1.05;
      freeScale.set(targetS);
      freeX.set((WORLD_WIDTH / 2 - focusTarget.x) * targetS);
      freeY.set((WORLD_HEIGHT / 2 - focusTarget.y) * targetS);
    } else {
      const wp = WAYPOINTS[activeStopIndex] ?? WAYPOINTS[0];
      const targetS = isMobile ? wp.mobileScale : Math.min(wp.scale, 0.85);
      freeScale.set(targetS);
      freeX.set((WORLD_WIDTH / 2 - wp.x) * targetS);
      freeY.set((WORLD_HEIGHT / 2 - wp.y) * targetS);
    }
  }, [mode, focusTarget, activeStopIndex, isMobile, freeScale, freeX, freeY]);

  const nodeMap = useMemo(() => {
    const map = new Map<string, GraphNode>();
    for (const node of GRAPH_NODES) {
      map.set(node.id, node);
    }
    return map;
  }, []);

  const activeWaypoint = WAYPOINTS[activeStopIndex] ?? WAYPOINTS[0];
  const focusId = hoveredNodeId ?? selectedNodeId;

  const activeNeighborhood = useMemo(() => {
    const set = new Set<string>();
    if (!focusId) {
      for (const id of activeWaypoint.highlightNodeIds) set.add(id);
      return set;
    }
    set.add(focusId);
    for (const edge of GRAPH_EDGES) {
      if (edge.from === focusId) set.add(edge.to);
      if (edge.to === focusId) set.add(edge.from);
    }
    return set;
  }, [focusId, activeWaypoint]);

  const matchesFilter = (node: GraphNode) => {
    if (mode !== "free" || categoryFilter === "all") return true;
    return node.category === categoryFilter || node.id === "jhefry";
  };

  const handleZoom = (delta: number) => {
    const current = freeScale.get();
    const next = Math.min(1.6, Math.max(0.28, current + delta));
    const ratio = next / current;
    freeX.set(freeX.get() * ratio);
    freeY.set(freeY.get() * ratio);
    freeScale.set(next);
  };

  const handleResetView = () => {
    const baseScale = isMobile ? 0.34 : 0.62;
    freeScale.set(baseScale);
    freeX.set(0);
    freeY.set(0);
  };

  return (
    <div
      className={`obsidian-grid fixed inset-0 z-10 overflow-hidden select-none ${
        mode === "free" ? (isDragging ? "cursor-grabbing" : "cursor-grab") : ""
      }`}
      onPointerDown={(e) => {
        if (mode !== "free") return;
        const target = e.target as HTMLElement;
        if (target.closest("[data-node-interactive='true']")) return;
        dragRef.current = {
          active: true,
          startX: e.clientX,
          startY: e.clientY,
          originX: freeX.get(),
          originY: freeY.get(),
          moved: false,
        };
        setIsDragging(true);
      }}
      onPointerMove={(e) => {
        if (!dragRef.current.active || mode !== "free") return;
        const dx = e.clientX - dragRef.current.startX;
        const dy = e.clientY - dragRef.current.startY;
        if (Math.abs(dx) > 3 || Math.abs(dy) > 3) dragRef.current.moved = true;
        freeX.set(dragRef.current.originX + dx);
        freeY.set(dragRef.current.originY + dy);
      }}
      onPointerUp={() => {
        dragRef.current.active = false;
        setIsDragging(false);
      }}
      onPointerCancel={() => {
        dragRef.current.active = false;
        setIsDragging(false);
      }}
    >
      {/* Ambient radial glow */}
      <div
        className="pointer-events-none fixed inset-0"
        style={{
          background:
            "radial-gradient(circle at 50% 45%, rgba(79, 143, 247, 0.08), transparent 62%)",
        }}
      />

      {/* Free mode toolbar */}
      {mode === "free" && (
        <div className="fixed top-18 left-4 right-4 z-30 flex flex-wrap items-center justify-between gap-2 pointer-events-none">
          <div className="pointer-events-auto flex flex-wrap items-center gap-1.5 rounded-xl border border-[#232f45] bg-[#0b0f17]/85 p-1.5 backdrop-blur-md">
            {FILTER_CATEGORIES.map((cat) => (
              <button
                key={cat.id}
                type="button"
                onClick={() => onChangeCategoryFilter(cat.id)}
                className={`rounded-md px-2.5 py-1 font-mono text-[11px] transition-colors ${
                  categoryFilter === cat.id
                    ? "bg-[#4f8ff7] font-semibold text-[#0b0f17]"
                    : "text-[#9aa8bf] hover:bg-[#131926] hover:text-[#eef2f8]"
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>

          <div className="pointer-events-auto flex items-center gap-1 rounded-xl border border-[#232f45] bg-[#0b0f17]/85 p-1 backdrop-blur-md">
            <button
              type="button"
              onClick={() => handleZoom(0.2)}
              className="rounded-lg p-1.5 text-[#9aa8bf] hover:bg-[#131926] hover:text-[#eef2f8]"
              aria-label="Acercar grafo"
            >
              <MagnifyingGlassPlus size={16} weight="bold" />
            </button>
            <button
              type="button"
              onClick={() => handleZoom(-0.2)}
              className="rounded-lg p-1.5 text-[#9aa8bf] hover:bg-[#131926] hover:text-[#eef2f8]"
              aria-label="Alejar grafo"
            >
              <MagnifyingGlassMinus size={16} weight="bold" />
            </button>
            <button
              type="button"
              onClick={handleResetView}
              className="rounded-lg p-1.5 text-[#9aa8bf] hover:bg-[#131926] hover:text-[#eef2f8]"
              aria-label="Centrar grafo completo"
            >
              <Crosshair size={16} weight="bold" />
            </button>
          </div>
        </div>
      )}

      {/* World Stage anchored at viewport center */}
      <motion.div
        style={{
          width: WORLD_WIDTH,
          height: WORLD_HEIGHT,
          marginLeft: -WORLD_WIDTH / 2,
          marginTop: -WORLD_HEIGHT / 2,
          transformOrigin: "center center",
          x: mode === "guided" ? guidedX : freeXSpring,
          y: mode === "guided" ? guidedY : freeYSpring,
          scale: mode === "guided" ? guidedScale : freeScaleSpring,
        }}
        className="absolute left-1/2 top-1/2 will-change-transform"
      >
        <svg
          width={WORLD_WIDTH}
          height={WORLD_HEIGHT}
          viewBox={`0 0 ${WORLD_WIDTH} ${WORLD_HEIGHT}`}
          className="overflow-visible"
          role="img"
          aria-label="Mapa espacial interactivo de conocimiento"
        >
          <defs>
            <clipPath id="spatial-jhefry-clip">
              <circle cx={1200} cy={900} r={42} />
            </clipPath>
            <radialGradient id="spatial-core-glow" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="rgba(224, 169, 82, 0.28)" />
              <stop offset="60%" stopColor="rgba(79, 143, 247, 0.1)" />
              <stop offset="100%" stopColor="rgba(11, 15, 23, 0)" />
            </radialGradient>
          </defs>

          <circle cx={1200} cy={900} r={240} fill="url(#spatial-core-glow)" pointerEvents="none" />

          {/* Subtle cluster region rings */}
          <circle
            cx={500}
            cy={540}
            r={230}
            fill="none"
            stroke="#f59e0b"
            strokeOpacity={0.07}
            strokeDasharray="6 10"
          />
          <circle
            cx={1875}
            cy={775}
            r={310}
            fill="none"
            stroke="#4f8ff7"
            strokeOpacity={0.09}
            strokeDasharray="6 10"
          />
          <circle
            cx={820}
            cy={1380}
            r={470}
            fill="none"
            stroke="#38bdf8"
            strokeOpacity={0.06}
            strokeDasharray="6 10"
          />
          <circle
            cx={1230}
            cy={290}
            r={270}
            fill="none"
            stroke="#cbd5e1"
            strokeOpacity={0.07}
            strokeDasharray="6 10"
          />

          {/* Scroll Journey Trail */}
          <path
            d={JOURNEY_PATH_D}
            fill="none"
            stroke="#232f45"
            strokeWidth={2}
            strokeDasharray="6 8"
            opacity={0.55}
          />
          <motion.path
            d={JOURNEY_PATH_D}
            fill="none"
            stroke="#4f8ff7"
            strokeWidth={2.5}
            strokeOpacity={0.55}
            style={{ pathLength: scrollYProgress }}
          />

          {/* Graph Edges */}
          <g>
            {GRAPH_EDGES.map((edge) => {
              const fromNode = nodeMap.get(edge.from);
              const toNode = nodeMap.get(edge.to);
              if (!fromNode || !toNode) return null;

              const visibleByFilter = matchesFilter(fromNode) && matchesFilter(toNode);
              const isFocusEdge =
                focusId !== null && (edge.from === focusId || edge.to === focusId);
              const isWaypointEdge =
                focusId === null &&
                activeNeighborhood.has(edge.from) &&
                activeNeighborhood.has(edge.to);
              const active = visibleByFilter && (isFocusEdge || isWaypointEdge);

              return (
                <line
                  key={`${edge.from}-${edge.to}`}
                  x1={fromNode.x}
                  y1={fromNode.y}
                  x2={toNode.x}
                  y2={toNode.y}
                  stroke={isFocusEdge ? "#4f8ff7" : active ? "#4f8ff7" : "#26334d"}
                  strokeOpacity={
                    !visibleByFilter ? 0.08 : isFocusEdge ? 0.9 : active ? 0.55 : 0.22
                  }
                  strokeWidth={isFocusEdge ? 2.6 : active ? 1.8 : 1.1}
                  className="transition-all duration-200"
                />
              );
            })}
          </g>

          {/* Graph Nodes */}
          <g>
            {GRAPH_NODES.map((node) => {
              const meta = CATEGORY_META[node.category];
              const isCore = node.id === "jhefry";
              const isProject = node.category === "project";
              const isSelected = selectedNodeId === node.id;
              const isHovered = hoveredNodeId === node.id;
              const inNeighborhood = activeNeighborhood.has(node.id);
              const visibleByFilter = matchesFilter(node);

              const opacity = !visibleByFilter
                ? 0.14
                : inNeighborhood || isCore
                ? 1
                : 0.38;

              return (
                <g
                  key={node.id}
                  data-node-interactive="true"
                  tabIndex={0}
                  role="button"
                  aria-label={`${node.label} (${meta.label})`}
                  onClick={() => onSelectNode(node.id)}
                  onMouseEnter={() => setHoveredNodeId(node.id)}
                  onMouseLeave={() => setHoveredNodeId(null)}
                  onFocus={() => setHoveredNodeId(node.id)}
                  onBlur={() => setHoveredNodeId(null)}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" || e.key === " ") {
                      e.preventDefault();
                      onSelectNode(node.id);
                    }
                  }}
                  style={{ opacity }}
                  className="cursor-pointer outline-none transition-opacity duration-200 focus-visible:opacity-100"
                >
                  {(isSelected || isHovered || isProject || (isCore && inNeighborhood)) && (
                    <circle
                      cx={node.x}
                      cy={node.y}
                      r={node.radius + 9}
                      fill="none"
                      stroke={isCore ? "#e0a952" : meta.color}
                      strokeWidth={isSelected || isHovered ? 2.2 : 1.2}
                      strokeOpacity={isSelected || isHovered ? 0.85 : 0.35}
                    />
                  )}

                  <circle
                    cx={node.x}
                    cy={node.y}
                    r={node.radius}
                    fill={isCore ? "#131926" : "#111827"}
                    stroke={isSelected || isHovered ? "#eef2f8" : meta.color}
                    strokeWidth={isCore ? 3 : isProject ? 2.4 : 1.8}
                  />

                  {isCore ? (
                    <image
                      href="/images/dev-pixel.png"
                      x={node.x - 42}
                      y={node.y - 42}
                      width={84}
                      height={84}
                      clipPath="url(#spatial-jhefry-clip)"
                      preserveAspectRatio="xMidYMid slice"
                    />
                  ) : (
                    <circle
                      cx={node.x}
                      cy={node.y}
                      r={isProject ? 7 : 5}
                      fill={meta.color}
                    />
                  )}

                  <text
                    x={node.x}
                    y={node.y + node.radius + 22}
                    textAnchor="middle"
                    fill={inNeighborhood || isSelected ? "#eef2f8" : "#9aa8bf"}
                    fontSize={isCore ? 18 : isProject ? 16 : 14}
                    fontWeight={isCore || isProject ? 600 : 500}
                    className="pointer-events-none font-sans"
                  >
                    {node.label}
                  </text>

                  {isProject && node.meta && (
                    <text
                      x={node.x}
                      y={node.y + node.radius + 40}
                      textAnchor="middle"
                      fill="#4f8ff7"
                      fontSize={11.5}
                      className="pointer-events-none font-mono"
                    >
                      {node.meta}
                    </text>
                  )}
                </g>
              );
            })}
          </g>
        </svg>
      </motion.div>
    </div>
  );
}
