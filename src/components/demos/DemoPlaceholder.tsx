import { ViewTransition } from "react";
import Link from "next/link";
import { ArrowLeft, CheckCircle, Flask, Stack } from "@phosphor-icons/react/dist/ssr";
import { type ProjectSlug, getProjectBySlug } from "@/data/projects";
import { DemoShell } from "./DemoShell";

interface DemoPlaceholderProps {
  slug: ProjectSlug;
}

export function DemoPlaceholder({ slug }: DemoPlaceholderProps) {
  const project = getProjectBySlug(slug);
  if (!project) return null;

  return (
    <ViewTransition
      enter={{
        "nav-forward": "nav-forward",
        "nav-back": "nav-back",
        default: "none",
      }}
      exit={{
        "nav-forward": "nav-forward",
        "nav-back": "nav-back",
        default: "none",
      }}
      default="none"
    >
      <DemoShell currentSlug={slug} title={project.title}>
        <div className="mx-auto max-w-4xl px-4 py-12 sm:px-6 lg:px-8">
          <div className="niri-window-shape niri-glass-active overflow-hidden border-2 border-[var(--matugen-primary)] bg-[var(--matugen-surface-active)]">
            <div className="p-6 sm:p-10">
              <div className="flex flex-wrap items-start justify-between gap-4">
                <div>
                  <h1 className="font-display text-3xl font-bold tracking-[-0.03em] text-[var(--niri-ink)] text-balance sm:text-4xl">
                    {project.title}
                  </h1>
                  <p className="mt-2 text-base font-medium text-[var(--niri-ink)]">
                    {project.subtitle}
                  </p>
                  <p className="mt-1 text-xs text-[var(--niri-ink-secondary)]">
                    {project.organization} | {project.category}
                  </p>
                </div>

                <span className="inline-flex items-center gap-1.5 text-xs font-medium text-[var(--matugen-primary)]">
                  <Flask size={14} weight="regular" />
                  <span>{project.demoStatus}</span>
                </span>
              </div>

              <p className="mt-5 max-w-[66ch] text-[15px] leading-[1.6] text-[var(--niri-ink-secondary)] text-pretty">
                {project.summary}
              </p>

              <p className="mt-5 text-sm font-medium text-[var(--niri-ink)]">
                {project.stack.join("  |  ")}
              </p>
            </div>

            <div className="border-t border-[var(--niri-border-subtle)] bg-[var(--niri-surface-deep)] p-6 sm:p-10">
              <div className="flex items-center gap-2 text-sm font-semibold text-[var(--niri-ink)]">
                <Stack size={18} weight="regular" className="text-[var(--matugen-primary)]" />
                <h2>Alcance previsto para la version mockeada ({project.phaseLabel})</h2>
              </div>

              <p className="mt-2 max-w-[66ch] text-sm leading-[1.6] text-[var(--niri-ink-secondary)]">
                Mientras se implementa la simulacion interactiva con datos sinteticos, este enlace actua como vista previa del proyecto sin exponer entornos privados.
              </p>

              <ul className="mt-5 divide-y divide-[var(--niri-border-subtle)]">
                {project.plannedDemoFeatures.map((item) => (
                  <li key={item} className="flex items-start gap-2.5 py-3 text-sm text-[var(--niri-ink)]">
                    <CheckCircle
                      size={17}
                      weight="regular"
                      className="mt-0.5 shrink-0 text-[var(--niri-success)]"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-7">
                <Link
                  href="/"
                  transitionTypes={["nav-back"]}
                  className="inline-flex h-10 items-center gap-2 rounded-full bg-[var(--matugen-primary)] px-5 text-sm font-semibold text-[var(--matugen-on-primary)] whitespace-nowrap transition-opacity hover:opacity-90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--matugen-primary)]"
                >
                  <ArrowLeft size={15} weight="bold" />
                  <span>Volver al portfolio</span>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </DemoShell>
    </ViewTransition>
  );
}
