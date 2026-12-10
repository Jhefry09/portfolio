"use client";

import Link from "next/link";
import { ArrowUpRight, X } from "@phosphor-icons/react";
import { CATEGORY_META, GRAPH_EDGES, GRAPH_NODES } from "@/data/graph";

interface NodeInspectorProps {
  nodeId: string | null;
  onSelectNode: (nodeId: string) => void;
  onClose: () => void;
}

export function NodeInspector({ nodeId, onSelectNode, onClose }: NodeInspectorProps) {
  if (!nodeId) return null;

  const node = GRAPH_NODES.find((n) => n.id === nodeId);
  if (!node) return null;

  const meta = CATEGORY_META[node.category];

  const neighborIds = new Set<string>();
  for (const edge of GRAPH_EDGES) {
    if (edge.from === node.id) neighborIds.add(edge.to);
    if (edge.to === node.id) neighborIds.add(edge.from);
  }
  const neighbors = GRAPH_NODES.filter((n) => neighborIds.has(n.id)).slice(0, 6);

  return (
    <div className="fixed bottom-4 right-4 z-30 w-[calc(100vw-2rem)] max-w-sm rounded-xl border border-[#232f45] bg-[#0b0f17]/92 p-4 shadow-[0_24px_70px_rgba(0,0,0,0.7)] backdrop-blur-md sm:bottom-6 sm:right-6">
      <div className="flex items-start justify-between gap-3">
        <div>
          <span
            className="inline-flex items-center rounded-md px-2 py-0.5 font-mono text-[11px] font-medium"
            style={{ backgroundColor: meta.badgeBg, color: meta.color }}
          >
            {meta.label}
            {node.meta ? ` · ${node.meta}` : ""}
          </span>
          <h3 className="mt-1.5 text-base font-semibold text-[#eef2f8]">{node.label}</h3>
        </div>
        <button
          type="button"
          onClick={onClose}
          className="rounded-md p-1 text-[#9aa8bf] transition-colors hover:bg-[#1a2233] hover:text-[#eef2f8]"
          aria-label="Cerrar detalle del nodo"
        >
          <X size={16} weight="bold" />
        </button>
      </div>

      <p className="mt-2 text-xs leading-relaxed text-[#9aa8bf] sm:text-sm">{node.summary}</p>

      {neighbors.length > 0 && (
        <div className="mt-3">
          <p className="font-mono text-[11px] text-[#9aa8bf]">Conexiones directas:</p>
          <div className="mt-1.5 flex flex-wrap gap-1.5">
            {neighbors.map((neighbor) => (
              <button
                key={neighbor.id}
                type="button"
                onClick={() => onSelectNode(neighbor.id)}
                className="rounded-md border border-[#232f45] bg-[#131926] px-2 py-1 font-mono text-[11px] text-[#eef2f8] transition-colors hover:border-[#4f8ff7]/70 hover:text-[#4f8ff7]"
              >
                {neighbor.label}
              </button>
            ))}
          </div>
        </div>
      )}

      {node.href && (
        <div className="mt-4">
          <Link
            href={node.href}
            className="inline-flex items-center gap-1.5 whitespace-nowrap rounded-lg bg-[#4f8ff7] px-3.5 py-2 text-xs font-semibold text-[#0b0f17] transition-all hover:bg-[#6ba2ff] active:scale-[0.98]"
          >
            <span>Abrir demo interactiva</span>
            <ArrowUpRight size={15} weight="bold" />
          </Link>
        </div>
      )}
    </div>
  );
}
