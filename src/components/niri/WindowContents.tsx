"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  Certificate,
  Check,
  Copy,
  EnvelopeSimple,
  FilePdf,
  Flask,
  GithubLogo,
  GraduationCap,
  LinkedinLogo,
  Phone,
  Translate,
} from "@phosphor-icons/react";
import {
  CREDENTIALS,
  EXPERIENCES,
  LANGUAGES,
  PROFILE,
  SKILL_GROUPS,
  SOFT_SKILLS,
  SYSTEM_ENVIRONMENT,
} from "@/data/profile";
import { getProjectBySlug } from "@/data/projects";
import { WORKSPACES } from "@/data/workspaces";

/* ==================== WS 1 / W1: Hero Full-Bleed ==================== */

interface HeroWindowProps {
  onGoToExperience: () => void;
  onNavigateWorkspace: (wsIndex: number) => void;
}

const WORKSPACE_GUIDE: Record<string, string> = {
  intro: "Stack y forma de trabajo",
  experience: "SOFI y J&P Perifericos",
  projects: "sofIA, AWS y PlacaVision",
  credentials: "SENATI, AWS y contacto",
};

export function HeroWindow({ onGoToExperience, onNavigateWorkspace }: HeroWindowProps) {
  return (
    <div className="grid h-full grid-cols-1 lg:grid-cols-12">
      <div className="flex flex-col justify-between gap-8 p-6 sm:p-8 lg:col-span-6 lg:border-r lg:border-[var(--niri-border-subtle)] lg:p-10">
        <div className="text-sm font-medium text-[var(--niri-ink-secondary)]">
          {PROFILE.name}
          <span className="mx-2 text-[var(--niri-ink-muted)]">/</span>
          <span className="text-[var(--niri-ink-muted)]">{PROFILE.role}</span>
        </div>

        <div className="py-2">
          <h1 className="font-display text-4xl font-bold leading-[1.03] tracking-[-0.03em] text-[var(--niri-ink)] text-balance lg:text-5xl xl:text-[3.5rem]">
            {PROFILE.heroHeadline}
          </h1>

          <p className="mt-5 max-w-[44ch] text-base leading-[1.6] text-[var(--niri-ink-secondary)] text-pretty">
            {PROFILE.heroSubtext}
          </p>

          <div className="mt-7 flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={onGoToExperience}
              className="group inline-flex h-11 items-center gap-2 rounded-full bg-[#9dbbfd] px-6 text-sm font-semibold text-[#0b0e17] whitespace-nowrap transition-colors hover:bg-[var(--niri-accent-hover)] active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#9dbbfd]"
            >
              <span>Ver experiencia</span>
              <ArrowRight
                size={16}
                weight="bold"
                className="transition-transform duration-150 group-hover:translate-x-0.5"
              />
            </button>

            <a
              href={PROFILE.cvUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-11 items-center gap-2 rounded-full border border-[var(--niri-border)] px-5 text-sm font-medium text-[var(--niri-ink)] whitespace-nowrap transition-colors hover:border-[#9dbbfd] hover:text-[#9dbbfd] active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#9dbbfd]"
            >
              <FilePdf size={16} weight="regular" />
              <span>Descargar CV</span>
            </a>
          </div>
        </div>

        <nav
          aria-label="Indice de espacios de trabajo"
          className="grid grid-cols-2 gap-x-6 gap-y-3 border-t border-[var(--niri-border-subtle)] pt-5 sm:grid-cols-4"
        >
          {WORKSPACES.map((ws) => (
            <button
              key={ws.id}
              type="button"
              onClick={() => onNavigateWorkspace(ws.index)}
              className="group text-left transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#9dbbfd]"
            >
              <span className="block text-sm font-semibold text-[var(--niri-ink)] transition-colors group-hover:text-[#9dbbfd]">
                {ws.label}
              </span>
              <span className="mt-0.5 block text-xs leading-snug text-[var(--niri-ink-muted)]">
                {WORKSPACE_GUIDE[ws.id] ?? ws.title}
              </span>
            </button>
          ))}
        </nav>
      </div>

      <div className="flex flex-col bg-[var(--niri-surface-deep)] lg:col-span-6">
        <div className="relative min-h-[240px] flex-1 overflow-hidden">
          <Image
            src="/images/hero-pixel.png"
            alt="Espacio de trabajo de desarrollo backend y cloud en arte pixel"
            fill
            priority
            sizes="(max-width: 1024px) 92vw, 680px"
            className="object-cover"
          />
        </div>
        <div className="flex flex-wrap items-center justify-between gap-2 border-t border-[var(--niri-border-subtle)] px-6 py-3.5 text-xs text-[var(--niri-ink-secondary)]">
          <span>{PROFILE.location}</span>
          <span>{PROFILE.availability}</span>
        </div>
      </div>
    </div>
  );
}

/* ==================== WS 1 / W2: Workbench Interactivo de Stack ==================== */

const SKILL_USAGE: Record<string, string> = {
  languages: "SOFI (TypeScript, Python, SQL), sofIA (Java 21), scripts operativos en Bash y automatizacion Linux.",
  backend: "API modular de SOFI (NestJS, Prisma, RBAC, MCP, Socket.io), backend OAuth2 de sofIA (Spring Boot 3.5, Flyway) y bot asincrono.",
  "cloud-devops": "Migracion Multi-Tenant en AWS (CloudFormation, ECS Fargate, RDS, Secrets Manager, SSM), despliegue Azure de sofIA y VPS Debian con Traefik.",
  databases: "Modelado de 51 tablas en PostgreSQL para SOFI, bases privadas RDS PG16 en AWS y esquemas relacionales normalizados en J&P Perifericos.",
  frontend: "Dashboard administrativo en tiempo real de SOFI (Next.js, React, Tailwind) e interfaces web de sofIA y PlacaVision.",
  "ai-cv": "Deteccion vehicular y lectura OCR optimizada en CPU para PlacaVision (YOLOv8, PyTorch, OpenCV, Tesseract OCR).",
};

export function StackWindow() {
  const coreIds = ["backend", "cloud-devops"];
  const coreGroups = coreIds
    .map((id) => SKILL_GROUPS.find((g) => g.id === id))
    .filter((g): g is NonNullable<typeof g> => Boolean(g));
  const secondaryGroups = SKILL_GROUPS.filter((g) => !coreIds.includes(g.id));

  return (
    <div className="grid h-full grid-cols-1 lg:grid-cols-12">
      <div className="flex flex-col bg-[var(--niri-surface-committed)] lg:col-span-6 lg:border-r lg:border-[var(--niri-border-subtle)]">
        <div className="border-b border-[var(--niri-border-subtle)] p-6 sm:p-7 lg:px-9 lg:py-6">
          <h2 className="font-display text-3xl font-bold tracking-[-0.03em] text-[var(--niri-ink)] text-balance lg:text-4xl">
            Stack Tecnico
          </h2>
          <p className="mt-2 max-w-[50ch] text-sm leading-[1.6] text-[var(--niri-ink-secondary)] text-pretty">
            Tecnologias usadas en produccion, despliegues en nube e integraciones de inteligencia artificial.
          </p>
        </div>

        <div className="flex flex-1 flex-col divide-y divide-[var(--niri-border-subtle)]">
          {coreGroups.map((group) => (
            <div
              key={group.id}
              className="flex flex-1 flex-col justify-between p-6 sm:p-7 lg:px-9 lg:py-6"
            >
              <div>
                <h3 className="font-display text-xl font-bold tracking-[-0.02em] text-[var(--niri-ink)]">
                  {group.category}
                </h3>
                <p className="mt-1.5 text-xs leading-relaxed text-[var(--niri-ink-secondary)] text-pretty">
                  {SKILL_USAGE[group.id]}
                </p>
              </div>
              <div className="mt-4 flex flex-wrap gap-x-4 gap-y-2">
                {group.items.map((item) => (
                  <span key={item} className="text-sm font-medium text-[var(--niri-ink)]">
                    {item}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 divide-y divide-[var(--niri-border-subtle)] lg:col-span-6 lg:grid-rows-4">
        {secondaryGroups.map((group) => (
          <div
            key={group.id}
            className="flex flex-col justify-center gap-2 p-5 sm:p-6 lg:px-9 lg:py-5"
          >
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <h3 className="font-display text-lg font-bold tracking-[-0.02em] text-[var(--niri-ink)]">
                {group.category}
              </h3>
              <span className="text-xs text-[var(--niri-ink-muted)]">
                {group.items.length} tecnologias
              </span>
            </div>
            <p className="text-sm font-medium text-[var(--niri-ink)]">
              {group.items.join("  |  ")}
            </p>
            <p className="text-xs leading-relaxed text-[var(--niri-ink-secondary)] text-pretty">
              {SKILL_USAGE[group.id]}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}

/* ==================== WS 1 / W3: Editorial Limpio + Entorno ==================== */

export function SoftSkillsWindow() {
  return (
    <div className="flex h-full flex-col justify-between">
      <div className="grid flex-1 grid-cols-1 lg:grid-cols-12">
        <div className="flex flex-col justify-between gap-6 bg-[var(--niri-surface-committed)] p-6 sm:p-8 lg:col-span-5 lg:border-r lg:border-[var(--niri-border-subtle)] lg:p-10">
          <div>
            <div className="relative h-16 w-16 overflow-hidden rounded-full border-2 border-[#9dbbfd]/60 bg-[var(--niri-bg)]">
              <Image
                src="/images/dev-pixel.png"
                alt={PROFILE.name}
                fill
                sizes="64px"
                className="object-cover"
              />
            </div>

            <h2 className="mt-6 font-display text-3xl font-bold leading-[1.06] tracking-[-0.03em] text-[var(--niri-ink)] text-balance lg:text-4xl">
              Liderazgo tecnico y entrega completa
            </h2>

            <p className="mt-4 max-w-[42ch] text-[15px] leading-[1.6] text-[var(--niri-ink-secondary)] text-pretty">
              Cuando un proyecto necesita direccion, asumo el rol de delegado y organizo arquitectura, tiempos y entregables con el equipo. Priorizo sistemas terminados y operables en produccion sobre soluciones a medias.
            </p>
          </div>

          <p className="border-t border-[var(--niri-border)] pt-4 text-sm leading-[1.6] text-[var(--niri-ink)]">
            De la base de datos al proxy inverso SSL: prefiero entender cada capa antes de delegarla o automatizarla.
          </p>
        </div>

        <div className="flex flex-col justify-between divide-y divide-[var(--niri-border-subtle)] p-6 sm:p-8 lg:col-span-7 lg:p-10">
          {SOFT_SKILLS.map((skill) => (
            <div
              key={skill.id}
              className="flex flex-1 flex-col justify-center py-4 first:pt-0 last:pb-0"
            >
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <h3 className="font-display text-lg font-semibold text-[var(--niri-ink)] lg:text-xl">
                  {skill.title}
                </h3>
                <span className="text-xs font-medium text-[#9dbbfd]">{skill.context}</span>
              </div>
              <p className="mt-1.5 max-w-[62ch] text-[15px] leading-[1.6] text-[var(--niri-ink-secondary)] text-pretty">
                {skill.evidence}
              </p>
            </div>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-2 gap-4 border-t border-[var(--niri-border-subtle)] bg-[var(--niri-surface-deep)] px-6 py-4 sm:grid-cols-5 sm:px-8 lg:px-10">
        {SYSTEM_ENVIRONMENT.map((item) => (
          <div key={item.label}>
            <p className="text-xs text-[var(--niri-ink-muted)]">{item.label}</p>
            <p className="mt-0.5 text-sm font-medium text-[var(--niri-ink)]">{item.value}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

/* ==================== WS 2 / W1: SOFI (Inspector de 4 Capas) ==================== */

const SOFI_TABS = [
  {
    id: "api",
    label: "API y RBAC",
    headline: "API modular con control de acceso estricto",
    detail:
      "Construida con NestJS, Prisma ORM y PostgreSQL. Separa responsabilidades en 22 modulos y 51 tablas relacionales, con RBAC de 4 roles, 25 permisos y auditoria transaccional para garantizar trazabilidad en cada cambio.",
    specs: "22 modulos | 51 tablas | 4 roles | 25 permisos",
  },
  {
    id: "mcp",
    label: "Discord y MCP",
    headline: "Automatizacion sin friccion para ~94 practicantes",
    detail:
      "Autenticacion passwordless por Discord, bot asincrono en Python (discord.py, aiohttp, asyncpg), servidor MCP propio y GitHub Webhooks firmados para sincronizar Pull Requests y avanzar cursos automaticamente.",
    specs: "discord.py | aiohttp | asyncpg | GitHub Webhooks | MCP",
  },
  {
    id: "realtime",
    label: "Tiempo Real",
    headline: "Dashboard operativo actualizado en vivo",
    detail:
      "Interfaz administrativa en Next.js, React y Tailwind CSS conectada via Socket.io para asistencia y actividad en tiempo real, graficos de seguimiento en Recharts y exportacion de reportes en PDF.",
    specs: "Next.js | React | Socket.io | Recharts | PDF",
  },
  {
    id: "vps",
    label: "VPS Traefik",
    headline: "Operacion autonoma en produccion",
    detail:
      "Despliegue y mantenimiento de los 4 servicios sobre VPS Debian con Docker Compose, redes aisladas, proxy inverso Traefik con certificados SSL/TLS automaticos y respaldos programados de PostgreSQL.",
    specs: "Debian VPS | Docker Compose | Traefik SSL/TLS | Backups",
  },
] as const;

export function ApmExperienceWindow() {
  const exp = EXPERIENCES[0];
  const sofi = getProjectBySlug("sofi");

  return (
    <div className="grid h-full grid-cols-1 lg:grid-cols-12">
      <div className="flex flex-col justify-between gap-6 bg-[var(--niri-surface-committed)] p-6 sm:p-8 lg:col-span-5 lg:border-r lg:border-[var(--niri-border-subtle)] lg:p-10">
        <div>
          <h2 className="font-display text-4xl font-bold tracking-[-0.03em] text-[var(--niri-ink)] lg:text-5xl">
            {exp.projectName}
          </h2>
          <p className="mt-2.5 text-base font-medium text-[var(--niri-ink)]">
            {exp.role} en {exp.organization}
          </p>
          <p className="mt-1 font-mono text-xs tabular-nums text-[var(--niri-ink-secondary)]">
            {exp.period} | {exp.statusLabel}
          </p>

          <p className="mt-6 max-w-[44ch] text-[15px] leading-[1.6] text-[var(--niri-ink-secondary)] text-pretty">
            Automatizacion integral de asistencia, horarios y capacitacion para cerca de 94 practicantes. La carga administrativa semanal bajo de 20 a 2 horas, una reduccion del 90 %.
          </p>
        </div>

        <div className="space-y-3 border-t border-[var(--niri-border)] pt-5">
          {sofi && (
            <Link
              href={sofi.href}
              transitionTypes={["nav-forward"]}
              className="group inline-flex h-11 w-fit items-center gap-2 rounded-full bg-[#9dbbfd] px-6 text-sm font-semibold text-[#0b0e17] whitespace-nowrap transition-colors hover:bg-[var(--niri-accent-hover)] active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#9dbbfd]"
            >
              <Flask size={16} weight="bold" />
              <span>Ver demo simulada</span>
              <ArrowRight
                size={15}
                weight="bold"
                className="transition-transform duration-150 group-hover:translate-x-0.5"
              />
            </Link>
          )}
          <p className="text-xs text-[var(--niri-ink-muted)]">
            Vista previa en preparacion con datos sinteticos por confidencialidad.
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:col-span-7">
        {SOFI_TABS.map((layer, idx) => {
          const borderClasses = [
            "border-b border-[var(--niri-border-subtle)] sm:border-r",
            "border-b border-[var(--niri-border-subtle)]",
            "border-b border-[var(--niri-border-subtle)] sm:border-b-0 sm:border-r",
            "",
          ][idx];

          return (
            <div
              key={layer.id}
              className={`flex flex-col justify-between gap-4 p-6 sm:p-7 lg:p-8 ${borderClasses}`}
            >
              <div>
                <h3 className="font-display text-xl font-bold tracking-[-0.02em] text-[var(--niri-ink)]">
                  {layer.label}
                </h3>
                <p className="mt-1 text-sm font-medium text-[#9dbbfd]">{layer.headline}</p>
                <p className="mt-3 text-sm leading-[1.6] text-[var(--niri-ink-secondary)] text-pretty">
                  {layer.detail}
                </p>
              </div>
              <p className="font-mono text-xs text-[var(--niri-ink-muted)]">{layer.specs}</p>
            </div>
          );
        })}
      </div>
    </div>
  );
}

/* ==================== WS 2 / W2: J&P Perifericos (5 Roles Interactivos) ==================== */

const RESTAURANT_ROLES = [
  {
    id: "recepcionista",
    role: "Recepcionista",
    scope: "Controla la disponibilidad y asignacion de mesas segun capacidad y reserva.",
    modules: ["Mesas"],
  },
  {
    id: "mesero",
    role: "Mesero",
    scope: "Registra pedidos por mesa, envia comandas a cocina y confirma entregas.",
    modules: ["Mesas", "Comandas"],
  },
  {
    id: "cocinero",
    role: "Cocinero",
    scope: "Visualiza la cola de preparacion por orden y actualiza estados de platos.",
    modules: ["Comandas", "Inventario"],
  },
  {
    id: "cajero",
    role: "Cajero",
    scope: "Cierra consumos activos, procesa pagos y genera el comprobante final.",
    modules: ["Comandas", "Reportes"],
  },
  {
    id: "administrador",
    role: "Administrador",
    scope: "Gestiona cuentas, permisos, control de stock y reportes operativos.",
    modules: ["Usuarios", "Inventario", "Reportes"],
  },
] as const;

const RESTAURANT_MODULES = ["Mesas", "Comandas", "Usuarios", "Inventario", "Reportes"] as const;

export function JpExperienceWindow() {
  const exp = EXPERIENCES[1];
  const [hoveredModule, setHoveredModule] = useState<string | null>(null);

  return (
    <div className="grid h-full grid-cols-1 lg:grid-cols-12">
      <div className="flex flex-col justify-between gap-6 p-6 sm:p-8 lg:col-span-5 lg:border-r lg:border-[var(--niri-border-subtle)] lg:p-10">
        <div>
          <h2 className="font-display text-3xl font-bold leading-[1.06] tracking-[-0.03em] text-[var(--niri-ink)] text-balance lg:text-4xl">
            {exp.projectName}
          </h2>
          <p className="mt-2.5 text-base font-medium text-[var(--niri-ink)]">
            {exp.role} en {exp.organization}
          </p>
          <p className="mt-1 font-mono text-xs tabular-nums text-[var(--niri-ink-secondary)]">
            {exp.period} | {exp.statusLabel}
          </p>

          <p className="mt-5 max-w-[46ch] text-[15px] leading-[1.6] text-[var(--niri-ink-secondary)] text-pretty">
            {exp.summary}
          </p>
        </div>

        <div className="border-t border-[var(--niri-border-subtle)] pt-5">
          <h3 className="text-sm font-semibold text-[var(--niri-ink)]">Entregables funcionales</h3>
          <ul className="mt-3 space-y-2 text-sm leading-relaxed text-[var(--niri-ink-secondary)]">
            <li>Base de datos relacional normalizada con integridad referencial.</li>
            <li>Casos de uso y diagramas de flujo para los 5 roles operativos.</li>
            <li>Prototipos interactivos en Figma validados antes de desarrollo.</li>
            <li>Especificacion de mesas, comandas, usuarios, inventario y reportes.</li>
          </ul>
        </div>
      </div>

      <div className="flex flex-col justify-between bg-[var(--niri-surface-deep)] lg:col-span-7">
        <div className="flex flex-1 flex-col divide-y divide-[var(--niri-border-subtle)] p-6 sm:p-8 lg:p-10">
          {RESTAURANT_ROLES.map((item) => {
            const highlighted =
              hoveredModule !== null && (item.modules as readonly string[]).includes(hoveredModule);
            const dimmed = hoveredModule !== null && !highlighted;

            return (
              <div
                key={item.id}
                className={`flex flex-1 flex-col justify-center gap-1.5 py-3.5 transition-opacity first:pt-0 last:pb-0 sm:flex-row sm:items-center sm:justify-between sm:gap-6 ${
                  dimmed ? "opacity-45" : "opacity-100"
                }`}
              >
                <div>
                  <p
                    className={`font-display text-lg font-semibold transition-colors ${
                      highlighted ? "text-[#9dbbfd]" : "text-[var(--niri-ink)]"
                    }`}
                  >
                    {item.role}
                  </p>
                  <p className="mt-0.5 max-w-[46ch] text-sm leading-relaxed text-[var(--niri-ink-secondary)]">
                    {item.scope}
                  </p>
                </div>
                <span className="shrink-0 font-mono text-xs text-[#9dbbfd] sm:text-right">
                  {item.modules.join(" · ")}
                </span>
              </div>
            );
          })}
        </div>

        <div className="border-t border-[var(--niri-border-subtle)] bg-[var(--niri-surface-committed)]/55 px-6 py-4 sm:px-8 lg:px-10">
          <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
            <span className="text-xs text-[var(--niri-ink-muted)]">Modulos del sistema:</span>
            {RESTAURANT_MODULES.map((mod) => (
              <span
                key={mod}
                onMouseEnter={() => setHoveredModule(mod)}
                onMouseLeave={() => setHoveredModule(null)}
                className={`cursor-default text-sm font-medium transition-colors ${
                  hoveredModule === mod ? "text-[#9dbbfd]" : "text-[var(--niri-ink)]"
                }`}
              >
                {mod}
              </span>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

/* ==================== WS 3 / W1: sofIA (Conmutador Tutor vs Agile) ==================== */

export function SofiaProjectWindow() {
  const project = getProjectBySlug("sofia");
  if (!project) return null;

  return (
    <div className="grid h-full grid-cols-1 lg:grid-cols-12">
      <div className="flex flex-col justify-between gap-6 p-6 sm:p-8 lg:col-span-5 lg:border-r lg:border-[var(--niri-border-subtle)] lg:p-10">
        <div>
          <h2 className="font-display text-4xl font-bold tracking-[-0.03em] text-[var(--niri-ink)] lg:text-5xl">
            {project.title}
          </h2>
          <p className="mt-2.5 text-base font-medium text-[var(--niri-ink)]">
            {project.subtitle}
          </p>
          <p className="mt-1 text-xs text-[var(--niri-ink-secondary)]">
            {project.organization} | {project.impactMetric}
          </p>

          <p className="mt-5 max-w-[46ch] text-[15px] leading-[1.6] text-[var(--niri-ink-secondary)] text-pretty">
            {project.summary}
          </p>

          <div className="mt-6 border-t border-[var(--niri-border-subtle)] pt-4 text-sm leading-relaxed text-[var(--niri-ink-secondary)]">
            <span className="font-semibold text-[var(--niri-ink)]">Backend y nube:</span>{" "}
            Spring Boot 3.5, Java 21, OAuth2, JPA, Flyway, Azure ACI, ACR, PostgreSQL con Managed Identity y Nginx.
          </div>
        </div>

        <div className="space-y-2.5">
          <Link
            href={project.href}
            transitionTypes={["nav-forward"]}
            className="group inline-flex h-11 w-fit items-center gap-2 rounded-full bg-[#9dbbfd] px-6 text-sm font-semibold text-[#0b0e17] whitespace-nowrap transition-colors hover:bg-[var(--niri-accent-hover)] active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#9dbbfd]"
          >
            <Flask size={16} weight="bold" />
            <span>Ver demo simulada</span>
            <ArrowRight
              size={15}
              weight="bold"
              className="transition-transform duration-150 group-hover:translate-x-0.5"
            />
          </Link>
          <p className="text-xs text-[var(--niri-ink-muted)]">
            {project.demoStatus} ({project.phaseLabel}).
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 divide-y divide-[var(--niri-border-subtle)] bg-[var(--niri-surface-deep)] lg:col-span-7 lg:grid-rows-2">
        <div className="flex flex-col justify-between gap-4 p-6 sm:p-8 lg:px-10 lg:py-7">
          <div>
            <h3 className="font-display text-2xl font-bold tracking-[-0.02em] text-[#9dbbfd]">
              sofIA Tutor
            </h3>
            <p className="mt-2 max-w-[60ch] text-sm leading-[1.6] text-[var(--niri-ink-secondary)] text-pretty">
              Acompanamiento tecnico guiado para practicantes: explicaciones paso a paso, validacion de avance en cursos y diagramas arquitectonicos renderizados con Mermaid.
            </p>
          </div>

          <dl className="grid grid-cols-1 gap-4 border-t border-[var(--niri-border-subtle)] pt-4 sm:grid-cols-3">
            <div>
              <dt className="text-xs font-semibold text-[var(--niri-ink)]">Diagnostico</dt>
              <dd className="mt-1 text-xs leading-relaxed text-[var(--niri-ink-secondary)]">
                Resuelve dudas del stack y progreso en SOFI
              </dd>
            </div>
            <div>
              <dt className="text-xs font-semibold text-[var(--niri-ink)]">Diagramas</dt>
              <dd className="mt-1 text-xs leading-relaxed text-[var(--niri-ink-secondary)]">
                Flujos Mermaid en vista tipo cuaderno
              </dd>
            </div>
            <div>
              <dt className="text-xs font-semibold text-[var(--niri-ink)]">Integracion</dt>
              <dd className="mt-1 text-xs leading-relaxed text-[var(--niri-ink-secondary)]">
                Consultas de solo lectura via MCP
              </dd>
            </div>
          </dl>
        </div>

        <div className="flex flex-col justify-between gap-4 p-6 sm:p-8 lg:px-10 lg:py-7">
          <div>
            <h3 className="font-display text-2xl font-bold tracking-[-0.02em] text-[#9dbbfd]">
              sofIA Agile
            </h3>
            <p className="mt-2 max-w-[60ch] text-sm leading-[1.6] text-[var(--niri-ink-secondary)] text-pretty">
              Flujo de ejecucion con tablero Kanban WIP=1, planes tecnicos Mini-SDD y function calling estructurado contra el servidor MCP de SOFI.
            </p>
          </div>

          <div>
            <p className="mb-2 text-xs text-[var(--niri-ink-muted)]">
              Traza sintetica de function calling (ejemplo ilustrativo)
            </p>
            <pre className="overflow-x-auto bg-[var(--niri-bg)] px-4 py-3 font-mono text-xs leading-relaxed text-[var(--niri-ink-secondary)]">
{`call   sofi_mcp.get_sprint_summary({ team: "demo-squad" })
result { wip: 1, blocked: 0, openPullRequests: 3 }
plan   generar Mini-SDD con criterios verificables`}
            </pre>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ==================== WS 3 / W2: AWS CloudFormation (6 Stacks) ==================== */

const CF_TEMPLATES = [
  {
    file: "01-networking.yaml",
    title: "VPC Multi-AZ",
    services: "VPC, Subredes publicas/privadas/aisladas, NAT Gateway, Route Tables",
    detail:
      "Segmenta el trafico entre la capa publica (balanceador), la capa de computo privado (ECS) y las bases de datos completamente aisladas de internet en multiples zonas de disponibilidad.",
  },
  {
    file: "02-security.yaml",
    title: "IAM, Security Groups y NACLs",
    services: "IAM Roles, Security Groups encadenados, NACLs",
    detail:
      "Aplica minimo privilegio por servicio y restringe comunicacion interna unicamente a los puertos necesarios entre ALB, contenedores y RDS.",
  },
  {
    file: "03-database.yaml",
    title: "3x RDS PostgreSQL 16 y almacenamiento",
    services: "RDS PG16, Secrets Manager, S3, EFS",
    detail:
      "Aprovisiona 3 bases de datos privadas (una por tenant migrado) con credenciales gestionadas en Secrets Manager y almacenamiento compartido/objetos.",
  },
  {
    file: "04-compute.yaml",
    title: "ECS Fargate y ECR",
    services: "ECS Cluster, Fargate Tasks, ECR Repositories",
    detail:
      "Ejecuta las 3 aplicaciones en contenedores serverless sin administrar servidores EC2 de aplicacion, desplegando imagenes versionadas desde ECR.",
  },
  {
    file: "05-alb-monitoring.yaml",
    title: "ALB HTTPS, Auto Scaling y observabilidad",
    services: "ALB, ACM TLS, Target Tracking Auto Scaling, CloudWatch",
    detail:
      "Enruta trafico HTTPS multi-tenant por host header, escala tareas automaticamente segun carga y dispara alertas operativas en CloudWatch.",
  },
  {
    file: "06-onboarding-practicante.yaml",
    title: "Onboarding ABAC, Graviton SSM y FinOps",
    services: "IAM ABAC, EC2 Graviton, SSM Session Manager, EventBridge",
    detail:
      "Crea en un solo despliegue el entorno aislado de cada practicante con acceso seguro via SSM sin abrir SSH, 2 subdominios HTTPS de prueba y apagado programado para reducir costos.",
  },
] as const;

export function AwsProjectWindow() {
  const project = getProjectBySlug("aws");
  if (!project) return null;

  return (
    <div className="flex h-full flex-col justify-between">
      <div className="grid grid-cols-1 items-end gap-6 border-b border-[var(--niri-border-subtle)] bg-[var(--niri-surface-committed)] p-6 sm:p-8 lg:grid-cols-12 lg:px-10 lg:py-7">
        <div className="lg:col-span-8">
          <h2 className="font-display text-3xl font-bold tracking-[-0.03em] text-[var(--niri-ink)] text-balance lg:text-4xl">
            {project.title}
          </h2>
          <p className="mt-2 max-w-[68ch] text-sm leading-[1.6] text-[var(--niri-ink-secondary)] text-pretty">
            Proyecto final SENATI. Lidere un equipo de 6 para migrar 3 aplicaciones con 6 plantillas CloudFormation, incluyendo Secrets Manager, Auto Scaling y onboarding de practicantes en un solo despliegue con apagado FinOps.
          </p>
        </div>

        <div className="flex flex-col items-start gap-2 lg:col-span-4 lg:items-end">
          <Link
            href={project.href}
            transitionTypes={["nav-forward"]}
            className="group inline-flex h-11 items-center gap-2 rounded-full bg-[#9dbbfd] px-6 text-sm font-semibold text-[#0b0e17] whitespace-nowrap transition-colors hover:bg-[var(--niri-accent-hover)] active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#9dbbfd]"
          >
            <Flask size={16} weight="bold" />
            <span>Ver demo simulada</span>
            <ArrowRight
              size={15}
              weight="bold"
              className="transition-transform duration-150 group-hover:translate-x-0.5"
            />
          </Link>
          <span className="text-xs text-[var(--niri-ink-muted)]">
            {project.demoStatus} ({project.phaseLabel})
          </span>
        </div>
      </div>

      <div className="grid flex-1 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3">
        {CF_TEMPLATES.map((tpl, idx) => {
          const borderClasses = [
            "border-b border-[var(--niri-border-subtle)]",
            idx % 2 === 0 ? "sm:border-r" : "sm:border-r-0",
            idx < 4 ? "sm:border-b" : "sm:border-b-0",
            idx % 3 !== 2 ? "lg:border-r" : "lg:border-r-0",
            idx < 3 ? "lg:border-b" : "lg:border-b-0",
            idx === 5 ? "border-b-0" : "",
          ].join(" ");

          return (
            <div
              key={tpl.file}
              className={`flex flex-col justify-between gap-4 p-5 sm:p-6 lg:px-8 lg:py-6 ${borderClasses}`}
            >
              <div>
                <p className="font-mono text-xs text-[#9dbbfd]">{tpl.file}</p>
                <h3 className="mt-2 font-display text-lg font-bold tracking-[-0.02em] text-[var(--niri-ink)]">
                  {tpl.title}
                </h3>
                <p className="mt-2 text-xs leading-[1.6] text-[var(--niri-ink-secondary)] text-pretty">
                  {tpl.detail}
                </p>
              </div>
              <p className="text-xs font-medium text-[var(--niri-ink-muted)]">{tpl.services}</p>
            </div>
          );
        })}
      </div>
    </div>
  );
}

/* ==================== WS 3 / W3: PlacaVision (Pipeline 4 Etapas Flush) ==================== */

const VISION_PIPELINE = [
  {
    id: "capture",
    step: "Captura",
    tech: "OpenCV",
    detail: "Ingesta de video y preprocesado de cuadros para mejorar contraste, escala y nitidez antes de inferir.",
  },
  {
    id: "detect",
    step: "Deteccion",
    tech: "YOLOv8 + PyTorch CPU",
    detail: "Localizacion de vehiculos y region exacta de la matricula optimizada para ejecucion predecible en CPU.",
  },
  {
    id: "ocr",
    step: "Lectura",
    tech: "Tesseract OCR",
    detail: "Extraccion y normalizacion de caracteres de la placa con validacion de formato.",
  },
  {
    id: "alerts",
    step: "Alertas",
    tech: "WebSockets + React",
    detail: "Publicacion en tiempo real de coincidencias en lista negra e historial consultable en web.",
  },
] as const;

export function PlacaVisionProjectWindow() {
  const project = getProjectBySlug("placavision");
  if (!project) return null;

  return (
    <div className="flex h-full flex-col justify-between">
      <div className="grid grid-cols-1 items-end gap-6 border-b border-[var(--niri-border-subtle)] p-6 sm:p-8 lg:grid-cols-12 lg:p-10">
        <div className="lg:col-span-8">
          <h2 className="font-display text-4xl font-bold tracking-[-0.03em] text-[var(--niri-ink)] lg:text-5xl">
            {project.title}
          </h2>
          <p className="mt-2.5 max-w-[60ch] text-[15px] leading-[1.6] text-[var(--niri-ink-secondary)] text-pretty">
            {project.summary}
          </p>
        </div>

        <div className="flex flex-col items-start gap-2 lg:col-span-4 lg:items-end">
          <Link
            href={project.href}
            transitionTypes={["nav-forward"]}
            className="group inline-flex h-11 items-center gap-2 rounded-full bg-[#9dbbfd] px-6 text-sm font-semibold text-[#0b0e17] whitespace-nowrap transition-colors hover:bg-[var(--niri-accent-hover)] active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#9dbbfd]"
          >
            <Flask size={16} weight="bold" />
            <span>Ver demo simulada</span>
            <ArrowRight
              size={15}
              weight="bold"
              className="transition-transform duration-150 group-hover:translate-x-0.5"
            />
          </Link>
          <span className="text-xs text-[var(--niri-ink-muted)]">
            {project.organization} | {project.phaseLabel}
          </span>
        </div>
      </div>

      <div className="grid flex-1 grid-cols-1 divide-y divide-[var(--niri-border-subtle)] sm:grid-cols-2 sm:divide-y-0 lg:grid-cols-4 lg:divide-x">
        {VISION_PIPELINE.map((stage) => (
          <div
            key={stage.id}
            className="flex flex-col justify-between p-6 transition-colors hover:bg-[var(--niri-surface-committed)]/50 sm:p-8 lg:p-9"
          >
            <div>
              <h3 className="font-display text-2xl font-bold tracking-[-0.02em] text-[var(--niri-ink)]">
                {stage.step}
              </h3>
              <p className="mt-2 font-mono text-xs text-[#9dbbfd]">{stage.tech}</p>
            </div>
            <p className="mt-6 text-sm leading-[1.6] text-[var(--niri-ink-secondary)] text-pretty">
              {stage.detail}
            </p>
          </div>
        ))}
      </div>

      <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[var(--niri-border-subtle)] bg-[var(--niri-surface-deep)] px-6 py-4 text-xs text-[var(--niri-ink-secondary)] sm:px-8 lg:px-10">
        <span>Empaquetado en Docker Multi-Stage con Nginx SSL y stream WebSocket.</span>
        <span>Inferencia optimizada para ejecucion en CPU sin GPU dedicada.</span>
      </div>
    </div>
  );
}

/* ==================== WS 4 / W1: Formacion y Certificaciones ==================== */

export function EducationWindow() {
  const education = CREDENTIALS[0];
  const certs = CREDENTIALS.slice(1);

  return (
    <div className="grid h-full grid-cols-1 lg:grid-cols-12">
      <div className="flex flex-col justify-between gap-8 bg-[var(--niri-surface-committed)] p-6 sm:p-8 lg:col-span-5 lg:border-r lg:border-[var(--niri-border-subtle)] lg:p-10">
        <div>
          <GraduationCap size={28} weight="regular" className="text-[#9dbbfd]" />
          <h2 className="mt-5 font-display text-3xl font-bold leading-[1.06] tracking-[-0.03em] text-[var(--niri-ink)] text-balance lg:text-4xl">
            {education.title}
          </h2>
          <p className="mt-3 text-base font-medium text-[var(--niri-ink)]">{education.issuer}</p>
          <p className="mt-1 font-mono text-xs tabular-nums text-[var(--niri-ink-secondary)]">
            {education.period}
          </p>
          <p className="mt-5 max-w-[44ch] text-[15px] leading-[1.6] text-[var(--niri-ink-secondary)] text-pretty">
            {education.detail}
          </p>
        </div>

        <div className="border-t border-[var(--niri-border)] pt-5">
          <div className="flex items-center gap-2 text-sm font-semibold text-[var(--niri-ink)]">
            <Translate size={18} weight="regular" className="text-[#9dbbfd]" />
            <span>Idiomas</span>
          </div>
          <div className="mt-3 grid grid-cols-2 gap-4">
            {LANGUAGES.map((lang) => (
              <div key={lang.name}>
                <p className="text-sm font-semibold text-[var(--niri-ink)]">{lang.name}</p>
                <p className="text-xs text-[var(--niri-ink-secondary)]">{lang.level}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="grid grid-rows-2 divide-y divide-[var(--niri-border-subtle)] lg:col-span-7">
        {certs.map((cert) => (
          <div key={cert.id} className="flex flex-col justify-between p-6 sm:p-8 lg:p-10">
            <div className="flex flex-wrap items-start justify-between gap-4">
              <div className="flex items-start gap-3">
                <Certificate size={24} weight="regular" className="mt-1 shrink-0 text-[#9dbbfd]" />
                <div>
                  <h3 className="font-display text-2xl font-bold tracking-[-0.02em] text-[var(--niri-ink)] text-balance">
                    {cert.title}
                  </h3>
                  <p className="mt-1 text-sm text-[var(--niri-ink-secondary)]">{cert.issuer}</p>
                </div>
              </div>
              <span className="font-mono text-xs tabular-nums text-[#9dbbfd] whitespace-nowrap">
                {cert.period}
              </span>
            </div>

            <p className="mt-6 max-w-[58ch] text-[15px] leading-[1.6] text-[var(--niri-ink-secondary)] text-pretty">
              {cert.detail}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}

/* ==================== WS 4 / W2: Contacto Directo Flush 2x2 ==================== */

export function ContactWindow() {
  const [copiedField, setCopiedField] = useState<"email" | "phone" | null>(null);

  const copyValue = (field: "email" | "phone", value: string) => {
    navigator.clipboard?.writeText(value);
    setCopiedField(field);
    setTimeout(() => setCopiedField(null), 1600);
  };

  return (
    <div className="grid h-full grid-cols-1 lg:grid-cols-12">
      <div className="flex flex-col justify-between gap-8 p-6 sm:p-8 lg:col-span-5 lg:border-r lg:border-[var(--niri-border-subtle)] lg:p-10">
        <div>
          <div className="relative h-16 w-16 overflow-hidden rounded-full border-2 border-[#9dbbfd]/60 bg-[var(--niri-bg)]">
            <Image
              src="/images/dev-pixel.png"
              alt={PROFILE.fullName}
              fill
              sizes="64px"
              className="object-cover"
            />
          </div>

          <h2 className="mt-6 font-display text-3xl font-bold leading-[1.06] tracking-[-0.03em] text-[var(--niri-ink)] text-balance lg:text-4xl">
            Conversemos sobre tu equipo o proyecto
          </h2>
          <p className="mt-4 max-w-[40ch] text-[15px] leading-[1.6] text-[var(--niri-ink-secondary)] text-pretty">
            {PROFILE.fullName}. {PROFILE.location}. {PROFILE.availability}.
          </p>
        </div>

        <a
          href={PROFILE.cvUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex h-11 w-fit items-center gap-2 rounded-full bg-[#9dbbfd] px-6 text-sm font-semibold text-[#0b0e17] whitespace-nowrap transition-colors hover:bg-[var(--niri-accent-hover)] active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#9dbbfd]"
        >
          <FilePdf size={17} weight="bold" />
          <span>Descargar CV</span>
        </a>
      </div>

      <div className="grid grid-cols-1 bg-[var(--niri-surface-deep)] sm:grid-cols-2 lg:col-span-7">
        <div className="flex flex-col justify-between border-b border-[var(--niri-border-subtle)] p-6 sm:border-r sm:p-8">
          <div className="flex items-center justify-between gap-2">
            <span className="inline-flex items-center gap-2 text-xs font-medium text-[var(--niri-ink-secondary)]">
              <EnvelopeSimple size={16} weight="regular" className="text-[#9dbbfd]" />
              <span>Correo</span>
            </span>
            <button
              type="button"
              onClick={() => copyValue("email", PROFILE.email)}
              aria-label="Copiar correo electronico"
              className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-[var(--niri-border)] text-[var(--niri-ink)] transition-colors hover:border-[#9dbbfd] hover:text-[#9dbbfd] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#9dbbfd]"
            >
              {copiedField === "email" ? (
                <Check size={15} weight="bold" className="text-[var(--niri-success)]" />
              ) : (
                <Copy size={15} weight="regular" />
              )}
            </button>
          </div>
          <a
            href={`mailto:${PROFILE.email}`}
            className="mt-8 break-all text-base font-semibold text-[var(--niri-ink)] hover:text-[#9dbbfd]"
          >
            {PROFILE.email}
          </a>
        </div>

        <div className="flex flex-col justify-between border-b border-[var(--niri-border-subtle)] p-6 sm:p-8">
          <div className="flex items-center justify-between gap-2">
            <span className="inline-flex items-center gap-2 text-xs font-medium text-[var(--niri-ink-secondary)]">
              <Phone size={16} weight="regular" className="text-[#9dbbfd]" />
              <span>Telefono</span>
            </span>
            <button
              type="button"
              onClick={() => copyValue("phone", PROFILE.phone)}
              aria-label="Copiar numero de telefono"
              className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-[var(--niri-border)] text-[var(--niri-ink)] transition-colors hover:border-[#9dbbfd] hover:text-[#9dbbfd] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#9dbbfd]"
            >
              {copiedField === "phone" ? (
                <Check size={15} weight="bold" className="text-[var(--niri-success)]" />
              ) : (
                <Copy size={15} weight="regular" />
              )}
            </button>
          </div>
          <a
            href={PROFILE.phoneHref}
            className="mt-8 font-mono text-lg font-semibold tabular-nums text-[var(--niri-ink)] hover:text-[#9dbbfd]"
          >
            {PROFILE.phone}
          </a>
        </div>

        <a
          href={PROFILE.github}
          target="_blank"
          rel="noopener noreferrer"
          className="group flex flex-col justify-between border-b border-[var(--niri-border-subtle)] p-6 transition-colors hover:bg-[var(--niri-surface-committed)]/55 sm:border-r sm:border-b-0 sm:p-8"
        >
          <div className="flex items-center justify-between gap-2">
            <span className="inline-flex items-center gap-2 text-xs font-medium text-[var(--niri-ink-secondary)]">
              <GithubLogo size={16} weight="regular" className="text-[#9dbbfd]" />
              <span>GitHub</span>
            </span>
            <ArrowUpRight
              size={17}
              weight="bold"
              className="text-[#9dbbfd] transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
            />
          </div>
          <p className="mt-8 truncate text-base font-semibold text-[var(--niri-ink)]">
            {PROFILE.githubLabel}
          </p>
        </a>

        <a
          href={PROFILE.linkedin}
          target="_blank"
          rel="noopener noreferrer"
          className="group flex flex-col justify-between p-6 transition-colors hover:bg-[var(--niri-surface-committed)]/55 sm:p-8"
        >
          <div className="flex items-center justify-between gap-2">
            <span className="inline-flex items-center gap-2 text-xs font-medium text-[var(--niri-ink-secondary)]">
              <LinkedinLogo size={16} weight="regular" className="text-[#9dbbfd]" />
              <span>LinkedIn</span>
            </span>
            <ArrowUpRight
              size={17}
              weight="bold"
              className="text-[#9dbbfd] transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
            />
          </div>
          <p className="mt-8 truncate text-base font-semibold text-[var(--niri-ink)]">
            {PROFILE.linkedinLabel}
          </p>
        </a>
      </div>
    </div>
  );
}
