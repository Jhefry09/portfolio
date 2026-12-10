import Link from "next/link";
import { ArrowLeft, Stack, CheckCircle } from "@phosphor-icons/react/dist/ssr";
import { ProjectSlug, getProjectBySlug } from "@/data/projects";
import { DemoShell } from "./DemoShell";

interface DemoPlaceholderProps {
  slug: ProjectSlug;
}

export function DemoPlaceholder({ slug }: DemoPlaceholderProps) {
  const project = getProjectBySlug(slug);
  if (!project) return null;

  return (
    <DemoShell currentSlug={slug} title={project.title}>
      <div className="mx-auto max-w-4xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="rounded-xl border border-[#232f45] bg-[#131926] p-6 sm:p-8">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <span className="font-mono text-xs text-[#4f8ff7]">{project.category}</span>
            <span className="rounded-md border border-[#232f45] bg-[#0b0f17] px-2.5 py-1 font-mono text-xs text-[#e0a952]">
              {project.phaseLabel} · Estructura lista
            </span>
          </div>

          <h1 className="mt-4 text-3xl font-bold tracking-tight text-[#eef2f8] sm:text-4xl">
            {project.title}
          </h1>
          <p className="mt-1.5 text-base font-medium text-[#cbd5e1]">{project.subtitle}</p>
          <p className="mt-4 text-sm leading-relaxed text-[#9aa8bf]">{project.summary}</p>

          <div className="mt-6 flex flex-wrap gap-2">
            {project.stack.map((tech) => (
              <span
                key={tech}
                className="rounded-md border border-[#232f45] bg-[#0b0f17] px-2.5 py-1 font-mono text-xs text-[#eef2f8]"
              >
                {tech}
              </span>
            ))}
          </div>

          <div className="mt-8 border-t border-[#232f45] pt-6">
            <div className="flex items-center gap-2 text-sm font-semibold text-[#eef2f8]">
              <Stack size={18} weight="bold" className="text-[#4f8ff7]" />
              <h2>Modulos preparados para acoplar en {project.phaseLabel}</h2>
            </div>

            <ul className="mt-4 space-y-2.5">
              {project.plannedDemoFeatures.map((item) => (
                <li key={item} className="flex items-start gap-2.5 text-sm text-[#9aa8bf]">
                  <CheckCircle size={17} weight="bold" className="mt-0.5 shrink-0 text-[#5bb386]" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <Link
              href="/#grafo"
              className="inline-flex items-center gap-2 rounded-lg bg-[#4f8ff7] px-4 py-2.5 text-xs font-semibold text-[#0b0f17] transition-colors hover:bg-[#6ba2ff]"
            >
              <ArrowLeft size={15} weight="bold" />
              <span>Volver al grafo</span>
            </Link>
          </div>
        </div>
      </div>
    </DemoShell>
  );
}
