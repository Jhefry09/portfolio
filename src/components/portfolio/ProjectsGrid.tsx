"use client";

import Link from "next/link";
import { ArrowUpRight } from "@phosphor-icons/react";
import { PROJECTS } from "@/data/projects";

export function ProjectsGrid() {
  return (
    <section id="proyectos" className="border-t border-[#232f45] py-20 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="font-mono text-xs font-medium uppercase tracking-[0.2em] text-[#4f8ff7]">
            DEMOS INTERACTIVAS
          </p>
          <h2 className="mt-3 text-3xl font-bold tracking-tight text-[#eef2f8] sm:text-4xl">
            Proyectos destacados
          </h2>
          <p className="mt-3 text-base leading-relaxed text-[#9aa8bf]">
            Acceso directo a cada arquitectura. Las aplicaciones de practicas usan entornos
            simulados con datos sinteticos para resguardar informacion privada.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2">
          {PROJECTS.map((project, index) => (
            <article
              key={project.slug}
              className="group flex flex-col justify-between rounded-xl border border-[#232f45] bg-[#131926] p-6 transition-colors hover:border-[#4f8ff7]/60"
            >
              <div>
                <div className="flex items-center justify-between gap-3 border-b border-[#232f45] pb-4">
                  <span className="font-mono text-xs text-[#9aa8bf]">{project.category}</span>
                  <span
                    className="rounded-md px-2.5 py-1 font-mono text-[11px] font-medium"
                    style={{
                      backgroundColor: `${project.accentColor}20`,
                      color: project.accentColor,
                    }}
                  >
                    {project.impactMetric}
                  </span>
                </div>

                <h3 className="mt-5 text-2xl font-bold tracking-tight text-[#eef2f8]">
                  {project.title}
                </h3>
                <p className="mt-1 text-sm font-medium text-[#cbd5e1]">{project.subtitle}</p>
                <p className="mt-3 text-sm leading-relaxed text-[#9aa8bf]">{project.summary}</p>

                <div className="mt-5 flex flex-wrap gap-1.5">
                  {project.stack.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-md border border-[#232f45] bg-[#0b0f17] px-2.5 py-1 font-mono text-[11px] text-[#9aa8bf]"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              <div className="mt-6 flex items-center justify-between border-t border-[#232f45] pt-4">
                <span className="font-mono text-xs text-[#9aa8bf]">
                  {project.phaseLabel} · Ruta {project.href}
                </span>
                <Link
                  href={project.href}
                  aria-label={`Abrir demo de ${project.title}`}
                  className={`inline-flex items-center gap-1.5 whitespace-nowrap rounded-lg px-4 py-2 text-xs font-semibold transition-all active:scale-[0.98] ${
                    index === 0
                      ? "bg-[#4f8ff7] text-[#0b0f17] hover:bg-[#6ba2ff]"
                      : "border border-[#232f45] bg-[#1a2233] text-[#eef2f8] hover:border-[#4f8ff7]/70 hover:text-[#4f8ff7]"
                  }`}
                >
                  <span>Abrir demo</span>
                  <ArrowUpRight size={15} weight="bold" />
                </Link>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
