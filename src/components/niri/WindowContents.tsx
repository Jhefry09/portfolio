"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  BellRinging,
  Camera,
  Certificate,
  ChartLineUp,
  Check,
  Copy,
  Cube,
  Database,
  EnvelopeSimple,
  FilePdf,
  Flask,
  GithubLogo,
  Globe,
  GraduationCap,
  HardDrives,
  LinkedinLogo,
  Phone,
  Robot,
  Scan,
  ShieldCheck,
  TerminalWindow,
  TextAa,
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
import { WORKSPACE_THEME_MAP, getThemeById } from "@/data/themes";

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
      <div className="flex flex-col justify-between gap-8 p-6 sm:p-8 lg:col-span-6 lg:border-r lg:border-white/10 lg:p-10">
        <div className="flex items-center gap-2 text-sm font-medium text-[var(--matugen-ink-secondary)]">
          <span className="text-[var(--matugen-ink)]">{PROFILE.name}</span>
          <span className="text-[var(--matugen-ink-muted)]">/</span>
          <span style={{ color: "var(--matugen-primary)" }}>{PROFILE.role}</span>
        </div>

        <div className="py-2">
          <h1 className="font-display text-4xl font-bold leading-[1.03] tracking-[-0.03em] text-[var(--matugen-ink)] text-balance lg:text-5xl xl:text-[3.5rem]">
            {PROFILE.heroHeadline}
          </h1>

          <p className="mt-5 max-w-[44ch] text-base leading-[1.6] text-[var(--matugen-ink-secondary)] text-pretty">
            {PROFILE.heroSubtext}
          </p>

          <div className="mt-7 flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={onGoToExperience}
              style={{
                backgroundColor: "var(--matugen-primary)",
                color: "var(--matugen-on-primary)",
              }}
              className="group inline-flex h-11 items-center gap-2 rounded-full px-6 text-sm font-semibold whitespace-nowrap transition-opacity hover:opacity-90 active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--matugen-primary)]"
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
              className="inline-flex h-11 items-center gap-2 rounded-full border border-white/18 bg-white/[0.04] px-5 text-sm font-medium text-[var(--matugen-ink)] whitespace-nowrap transition-theme hover:border-[var(--matugen-primary)] hover:text-[var(--matugen-primary)] active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--matugen-primary)]"
            >
              <FilePdf size={16} weight="regular" />
              <span>Descargar CV</span>
            </a>
          </div>
        </div>

        <nav
          aria-label="Indice de espacios de trabajo"
          className="grid grid-cols-2 gap-x-5 gap-y-3 border-t border-white/10 pt-5 sm:grid-cols-4"
        >
          {WORKSPACES.map((ws) => {
            const wsTheme = getThemeById(WORKSPACE_THEME_MAP[ws.index] ?? "carbon-lime");
            return (
              <button
                key={ws.id}
                type="button"
                onClick={() => onNavigateWorkspace(ws.index)}
                className="group text-left transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--matugen-primary)]"
              >
                <span className="flex items-center gap-2 text-sm font-semibold text-[var(--matugen-ink)] transition-colors group-hover:text-[var(--matugen-primary)]">
                  <span
                    className="h-2 w-2 shrink-0 rounded-full"
                    style={{ backgroundColor: wsTheme.primary }}
                  />
                  <span>{ws.label}</span>
                </span>
                <span className="mt-1 block text-xs leading-snug text-[var(--matugen-ink-muted)]">
                  {WORKSPACE_GUIDE[ws.id] ?? ws.title}
                </span>
              </button>
            );
          })}
        </nav>
      </div>

      <div className="flex flex-col bg-[var(--matugen-surface-deep)] lg:col-span-6">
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
        <div className="flex flex-wrap items-center justify-between gap-2 border-t border-white/10 px-6 py-3.5 text-xs text-[var(--matugen-ink-secondary)]">
          <span>{PROFILE.location}</span>
          <span style={{ color: "var(--matugen-secondary)" }}>{PROFILE.availability}</span>
        </div>
      </div>
    </div>
  );
}

/* ==================== WS 1 / W2: Stack Tecnico M3 Expressive ==================== */

const SKILL_USAGE: Record<string, string> = {
  languages:
    "SOFI (TypeScript, Python, SQL), sofIA (Java 21), scripts operativos en Bash y automatizacion Linux.",
  backend:
    "API modular de SOFI (NestJS, Prisma, RBAC, MCP, Socket.io), backend OAuth2 de sofIA (Spring Boot 3.5, Flyway) y bot asincrono.",
  "cloud-devops":
    "Migracion Multi-Tenant en AWS (CloudFormation, ECS Fargate, RDS, Secrets Manager, SSM), despliegue Azure de sofIA y VPS Debian con Traefik.",
  databases:
    "Modelado de 51 tablas en PostgreSQL para SOFI, bases privadas RDS PG16 en AWS y esquemas normalizados en J&P Perifericos.",
  frontend:
    "Dashboard en tiempo real de SOFI (Next.js, React, Tailwind) e interfaces web de sofIA y PlacaVision.",
  "ai-cv":
    "Deteccion vehicular y lectura OCR optimizada en CPU para PlacaVision (YOLOv8, PyTorch, OpenCV, Tesseract OCR).",
};

const SECONDARY_TONES = [
  { bg: "var(--matugen-primary-container)", fg: "var(--matugen-primary)" },
  { bg: "var(--matugen-secondary-container)", fg: "var(--matugen-secondary)" },
  { bg: "var(--matugen-tertiary-container)", fg: "var(--matugen-tertiary)" },
  { bg: "rgba(255, 255, 255, 0.08)", fg: "var(--matugen-ink)" },
] as const;

export function StackWindow() {
  const coreIds = ["backend", "cloud-devops"];
  const coreGroups = coreIds
    .map((id) => SKILL_GROUPS.find((g) => g.id === id))
    .filter((g): g is NonNullable<typeof g> => Boolean(g));
  const secondaryGroups = SKILL_GROUPS.filter((g) => !coreIds.includes(g.id));

  return (
    <div className="grid h-full grid-cols-1 lg:grid-cols-12">
      <div className="flex flex-col bg-[var(--matugen-surface-committed)] transition-theme lg:col-span-6 lg:border-r lg:border-white/10">
        <div className="border-b border-white/10 p-6 sm:p-7 lg:px-9 lg:py-6">
          <h2 className="font-display text-3xl font-bold tracking-[-0.03em] text-[var(--matugen-ink)] text-balance lg:text-4xl">
            Stack Tecnico
          </h2>
          <p className="mt-2 max-w-[50ch] text-sm leading-[1.6] text-[var(--matugen-ink-secondary)] text-pretty">
            Tecnologias usadas en produccion, despliegues en nube e integraciones de inteligencia artificial.
          </p>
        </div>

        <div className="flex flex-1 flex-col divide-y divide-white/10">
          {coreGroups.map((group, idx) => {
            const isPrimary = idx === 0;
            const chipBg = isPrimary
              ? "var(--matugen-primary-container)"
              : "var(--matugen-secondary-container)";
            const chipFg = isPrimary ? "var(--matugen-primary)" : "var(--matugen-secondary)";

            return (
              <div
                key={group.id}
                className="flex flex-1 flex-col justify-between p-6 sm:p-7 lg:px-9 lg:py-5"
              >
                <div>
                  <h3
                    className="font-display text-xl font-bold tracking-[-0.02em]"
                    style={{ color: chipFg }}
                  >
                    {group.category}
                  </h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-[var(--matugen-ink-secondary)] text-pretty">
                    {SKILL_USAGE[group.id]}
                  </p>
                </div>
                <div className="mt-4 flex flex-wrap gap-1.5">
                  {group.items.map((item) => (
                    <span
                      key={item}
                      style={{ backgroundColor: chipBg, color: "var(--matugen-ink)" }}
                      className="rounded-full border border-white/10 px-2.5 py-1 text-xs font-medium"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      <div className="grid grid-cols-1 divide-y divide-white/10 lg:col-span-6 lg:grid-rows-4">
        {secondaryGroups.map((group, idx) => {
          const tone = SECONDARY_TONES[idx % SECONDARY_TONES.length];
          return (
            <div
              key={group.id}
              className="flex flex-col justify-center gap-2 p-5 sm:p-6 lg:px-9 lg:py-4"
            >
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <h3
                  className="font-display text-lg font-bold tracking-[-0.02em]"
                  style={{ color: tone.fg }}
                >
                  {group.category}
                </h3>
                <span className="font-mono text-[11px] tabular-nums text-[var(--matugen-ink-muted)]">
                  {group.items.length}
                </span>
              </div>
              <div className="flex flex-wrap gap-1.5">
                {group.items.map((item) => (
                  <span
                    key={item}
                    style={{ backgroundColor: tone.bg, color: "var(--matugen-ink)" }}
                    className="rounded-full px-2.5 py-0.5 text-xs font-medium"
                  >
                    {item}
                  </span>
                ))}
              </div>
              <p className="text-xs leading-relaxed text-[var(--matugen-ink-secondary)] text-pretty">
                {SKILL_USAGE[group.id]}
              </p>
            </div>
          );
        })}
      </div>
    </div>
  );
}

/* ==================== WS 1 / W3: Habilidades y Entorno ==================== */

export function SoftSkillsWindow() {
  return (
    <div className="flex h-full flex-col justify-between">
      <div className="grid flex-1 grid-cols-1 lg:grid-cols-12">
        <div className="flex flex-col justify-between gap-6 bg-[var(--matugen-surface-committed)] p-6 transition-theme sm:p-8 lg:col-span-5 lg:border-r lg:border-white/10 lg:p-10">
          <div>
            <div className="relative h-16 w-16 overflow-hidden rounded-full border-2 border-[var(--matugen-primary)] bg-[var(--matugen-bg)]">
              <Image
                src="/images/dev-pixel.png"
                alt={PROFILE.name}
                fill
                sizes="64px"
                className="object-cover"
              />
            </div>

            <h2 className="mt-6 font-display text-3xl font-bold leading-[1.06] tracking-[-0.03em] text-[var(--matugen-ink)] text-balance lg:text-4xl">
              Liderazgo tecnico y entrega completa
            </h2>

            <p className="mt-4 max-w-[42ch] text-[15px] leading-[1.6] text-[var(--matugen-ink-secondary)] text-pretty">
              Cuando un proyecto necesita direccion, asumo el rol de delegado y organizo arquitectura, tiempos y entregables con el equipo. Priorizo sistemas terminados y operables en produccion sobre soluciones a medias.
            </p>
          </div>

          <p className="border-t border-white/14 pt-4 text-sm leading-[1.6] text-[var(--matugen-ink)]">
            De la base de datos al proxy inverso SSL: prefiero entender cada capa antes de delegarla o automatizarla.
          </p>
        </div>

        <div className="flex flex-col justify-between divide-y divide-white/10 p-6 sm:p-8 lg:col-span-7 lg:p-10">
          {SOFT_SKILLS.map((skill, idx) => {
            const bg =
              idx % 2 === 0
                ? "var(--matugen-primary-container)"
                : "var(--matugen-tertiary-container)";
            const fg =
              idx % 2 === 0 ? "var(--matugen-primary)" : "var(--matugen-tertiary)";
            return (
              <div
                key={skill.id}
                className="flex flex-1 flex-col justify-center py-4 first:pt-0 last:pb-0"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h3 className="font-display text-lg font-semibold text-[var(--matugen-ink)] lg:text-xl">
                    {skill.title}
                  </h3>
                  <span
                    style={{ backgroundColor: bg, color: fg }}
                    className="rounded-full px-2.5 py-0.5 text-xs font-medium"
                  >
                    {skill.context}
                  </span>
                </div>
                <p className="mt-1.5 max-w-[62ch] text-[15px] leading-[1.6] text-[var(--matugen-ink-secondary)] text-pretty">
                  {skill.evidence}
                </p>
              </div>
            );
          })}
        </div>
      </div>

      <div className="grid grid-cols-2 gap-4 border-t border-white/10 bg-[var(--matugen-surface-deep)] px-6 py-4 sm:grid-cols-5 sm:px-8 lg:px-10">
        {SYSTEM_ENVIRONMENT.map((item) => (
          <div key={item.label}>
            <p className="text-xs text-[var(--matugen-ink-muted)]">{item.label}</p>
            <p
              className="mt-0.5 text-sm font-semibold"
              style={{ color: "var(--matugen-secondary)" }}
            >
              {item.value}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}

/* ==================== WS 2 / W1: SOFI (Barra Impacto + 2x2 Flush) ==================== */

const SOFI_LAYERS = [
  {
    id: "api",
    icon: Database,
    label: "API y RBAC",
    headline: "API modular con control de acceso estricto",
    detail:
      "NestJS, Prisma ORM y PostgreSQL con 22 modulos, 51 tablas, RBAC de 4 roles, 25 permisos y auditoria transaccional.",
    specs: "22 modulos | 51 tablas | 4 roles | 25 permisos",
  },
  {
    id: "mcp",
    icon: Robot,
    label: "Discord y MCP",
    headline: "Automatizacion sin friccion para ~94 practicantes",
    detail:
      "Auth passwordless por Discord, bot Python (discord.py, aiohttp, asyncpg), servidor MCP y GitHub Webhooks firmados para sincronizar PRs y cursos.",
    specs: "discord.py | aiohttp | asyncpg | MCP",
  },
  {
    id: "realtime",
    icon: ChartLineUp,
    label: "Tiempo Real",
    headline: "Dashboard operativo actualizado en vivo",
    detail:
      "Next.js, React y Tailwind CSS conectados via Socket.io para asistencia en vivo, graficos Recharts y reportes en PDF.",
    specs: "Next.js | Socket.io | Recharts | PDF",
  },
  {
    id: "vps",
    icon: HardDrives,
    label: "VPS Traefik",
    headline: "Operacion autonoma en produccion",
    detail:
      "4 servicios sobre VPS Debian con Docker Compose, redes aisladas, Traefik SSL/TLS automatico y respaldos de PostgreSQL.",
    specs: "Debian VPS | Docker Compose | Traefik SSL",
  },
] as const;

export function ApmExperienceWindow() {
  const exp = EXPERIENCES[0];
  const sofi = getProjectBySlug("sofi");

  return (
    <div className="grid h-full grid-cols-1 lg:grid-cols-12">
      <div className="flex flex-col justify-between gap-6 bg-[var(--matugen-surface-committed)] p-6 transition-theme sm:p-8 lg:col-span-5 lg:border-r lg:border-white/10 lg:p-9">
        <div>
          <h2 className="font-display text-4xl font-bold tracking-[-0.03em] text-[var(--matugen-ink)] lg:text-5xl">
            {exp.projectName}
          </h2>
          <p className="mt-2 text-base font-medium text-[var(--matugen-ink)]">
            {exp.role} en {exp.organization}
          </p>
          <p
            className="mt-1 font-mono text-xs tabular-nums"
            style={{ color: "var(--matugen-primary)" }}
          >
            {exp.period} | {exp.statusLabel}
          </p>

          <p className="mt-5 max-w-[44ch] text-sm leading-[1.6] text-[var(--matugen-ink-secondary)] text-pretty">
            Automatizacion integral de asistencia, horarios y capacitacion para cerca de 94 practicantes en produccion.
          </p>

          {/* Visual proporcional real: 20 h/sem -> 2 h/sem */}
          <div className="mt-6 space-y-3 border-t border-white/14 pt-5">
            <div>
              <div className="mb-1.5 flex items-center justify-between text-xs">
                <span className="text-[var(--matugen-ink-secondary)]">Antes (manual)</span>
                <span className="font-mono tabular-nums text-[var(--matugen-ink-secondary)]">
                  20 h/sem
                </span>
              </div>
              <div className="h-2 w-full overflow-hidden rounded-full bg-white/10">
                <div className="h-full w-full rounded-full bg-white/30" />
              </div>
            </div>

            <div>
              <div className="mb-1.5 flex items-center justify-between text-xs">
                <span className="font-semibold text-[var(--matugen-ink)]">Con SOFI (-90 %)</span>
                <span
                  className="font-mono font-semibold tabular-nums"
                  style={{ color: "var(--matugen-primary)" }}
                >
                  2 h/sem
                </span>
              </div>
              <div className="h-2 w-full overflow-hidden rounded-full bg-white/10">
                <div
                  className="h-full w-[10%] rounded-full transition-theme"
                  style={{ backgroundColor: "var(--matugen-primary)" }}
                />
              </div>
            </div>
          </div>

          <div className="mt-5 flex flex-wrap gap-1.5">
            {["~94 practicantes", "22 modulos", "51 tablas"].map((pill) => (
              <span
                key={pill}
                style={{
                  backgroundColor: "var(--matugen-secondary-container)",
                  color: "var(--matugen-secondary)",
                }}
                className="rounded-full px-2.5 py-1 font-mono text-[11px] font-medium tabular-nums"
              >
                {pill}
              </span>
            ))}
          </div>
        </div>

        <div className="space-y-2.5 border-t border-white/14 pt-5">
          {sofi && (
            <Link
              href={sofi.href}
              transitionTypes={["nav-forward"]}
              style={{
                backgroundColor: "var(--matugen-primary)",
                color: "var(--matugen-on-primary)",
              }}
              className="group inline-flex h-11 w-fit items-center gap-2 rounded-full px-6 text-sm font-semibold whitespace-nowrap transition-opacity hover:opacity-90 active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--matugen-primary)]"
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
          <p className="text-xs text-[var(--matugen-ink-muted)]">
            Vista previa en preparacion con datos sinteticos por confidencialidad.
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:col-span-7">
        {SOFI_LAYERS.map((layer, idx) => {
          const Icon = layer.icon;
          const borderClasses = [
            "border-b border-white/10 sm:border-r",
            "border-b border-white/10",
            "border-b border-white/10 sm:border-b-0 sm:border-r",
            "",
          ][idx];

          return (
            <div
              key={layer.id}
              className={`flex flex-col justify-between gap-4 p-6 transition-colors hover:bg-white/[0.03] sm:p-7 lg:p-8 ${borderClasses}`}
            >
              <div>
                <div className="flex items-center gap-2.5">
                  <span
                    className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-xl"
                    style={{
                      backgroundColor: "var(--matugen-primary-container)",
                      color: "var(--matugen-primary)",
                    }}
                  >
                    <Icon size={17} weight="regular" />
                  </span>
                  <h3 className="font-display text-xl font-bold tracking-[-0.02em] text-[var(--matugen-ink)]">
                    {layer.label}
                  </h3>
                </div>
                <p
                  className="mt-3 text-sm font-medium"
                  style={{ color: "var(--matugen-primary)" }}
                >
                  {layer.headline}
                </p>
                <p className="mt-2 text-sm leading-[1.6] text-[var(--matugen-ink-secondary)] text-pretty">
                  {layer.detail}
                </p>
              </div>
              <p
                className="font-mono text-xs"
                style={{ color: "var(--matugen-secondary)" }}
              >
                {layer.specs}
              </p>
            </div>
          );
        })}
      </div>
    </div>
  );
}

/* ==================== WS 2 / W2: J&P Perifericos (Flujo 1-5) ==================== */

const RESTAURANT_ROLES = [
  {
    step: 1,
    id: "recepcionista",
    role: "Recepcionista",
    scope: "Controla la disponibilidad y asignacion de mesas segun capacidad y reserva.",
    modules: ["Mesas"],
  },
  {
    step: 2,
    id: "mesero",
    role: "Mesero",
    scope: "Registra pedidos por mesa, envia comandas a cocina y confirma entregas.",
    modules: ["Mesas", "Comandas"],
  },
  {
    step: 3,
    id: "cocinero",
    role: "Cocinero",
    scope: "Visualiza la cola de preparacion por orden y actualiza estados de platos.",
    modules: ["Comandas", "Inventario"],
  },
  {
    step: 4,
    id: "cajero",
    role: "Cajero",
    scope: "Cierra consumos activos, procesa pagos y genera el comprobante final.",
    modules: ["Comandas", "Reportes"],
  },
  {
    step: 5,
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
      <div className="flex flex-col justify-between gap-6 p-6 sm:p-8 lg:col-span-5 lg:border-r lg:border-white/10 lg:p-10">
        <div>
          <h2 className="font-display text-3xl font-bold leading-[1.06] tracking-[-0.03em] text-[var(--matugen-ink)] text-balance lg:text-4xl">
            {exp.projectName}
          </h2>
          <p className="mt-2.5 text-base font-medium text-[var(--matugen-ink)]">
            {exp.role} en {exp.organization}
          </p>
          <p
            className="mt-1 font-mono text-xs tabular-nums"
            style={{ color: "var(--matugen-primary)" }}
          >
            {exp.period} | {exp.statusLabel}
          </p>

          <p className="mt-5 max-w-[46ch] text-[15px] leading-[1.6] text-[var(--matugen-ink-secondary)] text-pretty">
            {exp.summary}
          </p>
        </div>

        <div className="border-t border-white/10 pt-5">
          <h3 className="text-sm font-semibold text-[var(--matugen-ink)]">Entregables funcionales</h3>
          <ul className="mt-3 space-y-2 text-sm leading-relaxed text-[var(--matugen-ink-secondary)]">
            <li>Base de datos relacional normalizada con integridad referencial.</li>
            <li>Casos de uso y diagramas de flujo para los 5 roles operativos.</li>
            <li>Prototipos interactivos en Figma validados antes de desarrollo.</li>
            <li>Especificacion de mesas, comandas, usuarios, inventario y reportes.</li>
          </ul>
        </div>
      </div>

      <div className="flex flex-col justify-between bg-[var(--matugen-surface-deep)] lg:col-span-7">
        <div className="flex flex-1 flex-col divide-y divide-white/10 p-6 sm:p-8 lg:px-10 lg:py-6">
          {RESTAURANT_ROLES.map((item) => {
            const highlighted =
              hoveredModule !== null && (item.modules as readonly string[]).includes(hoveredModule);
            const dimmed = hoveredModule !== null && !highlighted;

            return (
              <div
                key={item.id}
                className={`flex flex-1 flex-col justify-center gap-2 py-3 transition-opacity first:pt-0 last:pb-0 sm:flex-row sm:items-center sm:justify-between sm:gap-5 ${
                  dimmed ? "opacity-40" : "opacity-100"
                }`}
              >
                <div className="flex items-start gap-3">
                  <span
                    className="mt-0.5 inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full font-mono text-xs font-semibold tabular-nums"
                    style={{
                      backgroundColor: highlighted
                        ? "var(--matugen-primary)"
                        : "var(--matugen-primary-container)",
                      color: highlighted
                        ? "var(--matugen-on-primary)"
                        : "var(--matugen-primary)",
                    }}
                  >
                    {item.step}
                  </span>
                  <div>
                    <p
                      className="font-display text-lg font-semibold transition-colors"
                      style={{
                        color: highlighted ? "var(--matugen-primary)" : "var(--matugen-ink)",
                      }}
                    >
                      {item.role}
                    </p>
                    <p className="mt-0.5 max-w-[44ch] text-sm leading-relaxed text-[var(--matugen-ink-secondary)]">
                      {item.scope}
                    </p>
                  </div>
                </div>
                <div className="flex shrink-0 flex-wrap gap-1.5 pl-9 sm:justify-end sm:pl-0">
                  {item.modules.map((mod) => (
                    <span
                      key={mod}
                      style={{
                        backgroundColor:
                          hoveredModule === mod
                            ? "var(--matugen-primary-container)"
                            : "var(--matugen-secondary-container)",
                        color:
                          hoveredModule === mod
                            ? "var(--matugen-primary)"
                            : "var(--matugen-secondary)",
                      }}
                      className="rounded-full px-2.5 py-0.5 text-[11px] font-medium"
                    >
                      {mod}
                    </span>
                  ))}
                </div>
              </div>
            );
          })}
        </div>

        <div className="border-t border-white/10 bg-[var(--matugen-surface-committed)]/55 px-6 py-4 sm:px-8 lg:px-10">
          <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
            <span className="text-xs text-[var(--matugen-ink-muted)]">Filtrar por modulo:</span>
            {RESTAURANT_MODULES.map((mod) => (
              <span
                key={mod}
                onMouseEnter={() => setHoveredModule(mod)}
                onMouseLeave={() => setHoveredModule(null)}
                style={{
                  color: hoveredModule === mod ? "var(--matugen-primary)" : "var(--matugen-ink)",
                }}
                className="cursor-default text-sm font-medium transition-colors"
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

/* ==================== WS 3 / W1: sofIA (Cuaderno vs Kanban WIP=1) ==================== */

const TUTOR_STEPS = ["Consulta", "Analisis", "Diagrama Mermaid", "Guia"];

export function SofiaProjectWindow() {
  const project = getProjectBySlug("sofia");
  if (!project) return null;

  return (
    <div className="grid h-full grid-cols-1 lg:grid-cols-12">
      <div className="flex flex-col justify-between gap-6 p-6 sm:p-8 lg:col-span-5 lg:border-r lg:border-white/10 lg:p-10">
        <div>
          <h2 className="font-display text-4xl font-bold tracking-[-0.03em] text-[var(--matugen-ink)] lg:text-5xl">
            {project.title}
          </h2>
          <p className="mt-2.5 text-base font-medium text-[var(--matugen-ink)]">
            {project.subtitle}
          </p>
          <p className="mt-1 text-xs" style={{ color: "var(--matugen-primary)" }}>
            {project.organization} | {project.impactMetric}
          </p>

          <p className="mt-5 max-w-[46ch] text-[15px] leading-[1.6] text-[var(--matugen-ink-secondary)] text-pretty">
            {project.summary}
          </p>

          <div className="mt-6 flex flex-wrap gap-1.5 border-t border-white/10 pt-4">
            {project.stack.map((tech) => (
              <span
                key={tech}
                style={{
                  backgroundColor: "var(--matugen-secondary-container)",
                  color: "var(--matugen-ink)",
                }}
                className="rounded-full px-2.5 py-0.5 text-xs font-medium"
              >
                {tech}
              </span>
            ))}
          </div>
        </div>

        <div className="space-y-2.5">
          <Link
            href={project.href}
            transitionTypes={["nav-forward"]}
            style={{
              backgroundColor: "var(--matugen-primary)",
              color: "var(--matugen-on-primary)",
            }}
            className="group inline-flex h-11 w-fit items-center gap-2 rounded-full px-6 text-sm font-semibold whitespace-nowrap transition-opacity hover:opacity-90 active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--matugen-primary)]"
          >
            <Flask size={16} weight="bold" />
            <span>Ver demo simulada</span>
            <ArrowRight
              size={15}
              weight="bold"
              className="transition-transform duration-150 group-hover:translate-x-0.5"
            />
          </Link>
          <p className="text-xs text-[var(--matugen-ink-muted)]">
            {project.demoStatus} ({project.phaseLabel}).
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 divide-y divide-white/10 lg:col-span-7 lg:grid-rows-2">
        {/* Arriba: sofIA Tutor sobre cuaderno punteado */}
        <div className="sofia-tutor-dots flex flex-col justify-between gap-4 bg-[var(--matugen-surface-committed)]/70 p-6 transition-theme sm:p-8 lg:px-10 lg:py-6">
          <div>
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h3
                className="font-display text-2xl font-bold tracking-[-0.02em]"
                style={{ color: "var(--matugen-primary)" }}
              >
                sofIA Tutor
              </h3>
              <span
                style={{
                  backgroundColor: "var(--matugen-primary-container)",
                  color: "var(--matugen-primary)",
                }}
                className="rounded-full px-2.5 py-0.5 text-xs font-medium"
              >
                Cuaderno punteado + Mermaid
              </span>
            </div>
            <p className="mt-2 max-w-[60ch] text-sm leading-[1.6] text-[var(--matugen-ink-secondary)] text-pretty">
              Acompanamiento tecnico guiado para practicantes: explicaciones paso a paso, validacion de avance en cursos y diagramas arquitectonicos.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2 pt-1">
            {TUTOR_STEPS.map((step, idx) => (
              <div key={step} className="flex items-center gap-2">
                <span className="rounded-full border border-white/15 bg-[var(--matugen-bg)]/70 px-3 py-1 text-xs font-medium text-[var(--matugen-ink)]">
                  {step}
                </span>
                {idx < TUTOR_STEPS.length - 1 && (
                  <ArrowRight
                    size={13}
                    weight="bold"
                    style={{ color: "var(--matugen-primary)" }}
                    aria-hidden="true"
                  />
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Abajo: sofIA Agile con Kanban WIP=1 + traza MCP */}
        <div className="flex flex-col justify-between gap-4 bg-[var(--matugen-surface-deep)] p-6 sm:p-8 lg:px-10 lg:py-6">
          <div>
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h3
                className="font-display text-2xl font-bold tracking-[-0.02em]"
                style={{ color: "var(--matugen-secondary)" }}
              >
                sofIA Agile
              </h3>
              <span
                style={{
                  backgroundColor: "var(--matugen-tertiary-container)",
                  color: "var(--matugen-tertiary)",
                }}
                className="rounded-full px-2.5 py-0.5 font-mono text-[11px] font-medium"
              >
                Kanban WIP=1 + Mini-SDD
              </span>
            </div>

            <div className="mt-3 grid grid-cols-3 gap-2 text-xs">
              <div className="rounded-xl border border-white/10 bg-white/[0.03] px-3 py-2">
                <span className="block text-[var(--matugen-ink-muted)]">Backlog</span>
                <span className="mt-0.5 block font-mono font-semibold tabular-nums text-[var(--matugen-ink)]">
                  2 tareas
                </span>
              </div>
              <div
                className="rounded-xl border px-3 py-2"
                style={{
                  borderColor: "var(--matugen-primary)",
                  backgroundColor: "var(--matugen-primary-container)",
                }}
              >
                <span className="block" style={{ color: "var(--matugen-primary)" }}>
                  En curso
                </span>
                <span className="mt-0.5 block font-mono font-semibold tabular-nums text-[var(--matugen-ink)]">
                  1 activa
                </span>
              </div>
              <div className="rounded-xl border border-white/10 bg-white/[0.03] px-3 py-2">
                <span className="block text-[var(--matugen-ink-muted)]">Listo</span>
                <span
                  className="mt-0.5 block font-mono font-semibold tabular-nums"
                  style={{ color: "var(--matugen-secondary)" }}
                >
                  4 cerradas
                </span>
              </div>
            </div>
          </div>

          <pre className="overflow-x-auto rounded-xl border border-white/10 bg-black/35 px-4 py-2.5 font-mono text-[11px] leading-relaxed text-[var(--matugen-ink-secondary)]">
{`call   sofi_mcp.get_sprint_summary({ team: "demo-squad" })
result { wip: 1, blocked: 0, openPullRequests: 3 }`}
          </pre>
        </div>
      </div>
    </div>
  );
}

/* ==================== WS 3 / W2: AWS Multi-Tenant (Topologia + 2x3) ==================== */

const CF_TEMPLATES = [
  {
    file: "01-networking.yaml",
    title: "VPC Multi-AZ",
    services: "VPC, Subredes aisladas, NAT, Routes",
    detail: "Segmenta trafico entre capa publica, computo privado y bases de datos aisladas.",
  },
  {
    file: "02-security.yaml",
    title: "IAM, SGs y NACLs",
    services: "IAM Roles, Security Groups, NACLs",
    detail: "Minimo privilegio por servicio y comunicacion restringida entre capas.",
  },
  {
    file: "03-database.yaml",
    title: "3x RDS PG16 + Storage",
    services: "RDS PG16, Secrets Manager, S3, EFS",
    detail: "Tres bases privadas (una por tenant) con credenciales gestionadas.",
  },
  {
    file: "04-compute.yaml",
    title: "ECS Fargate y ECR",
    services: "ECS Cluster, Fargate Tasks, ECR",
    detail: "Ejecucion serverless de las 3 apps desde imagenes versionadas.",
  },
  {
    file: "05-alb-monitoring.yaml",
    title: "ALB HTTPS y alertas",
    services: "ALB, ACM TLS, Auto Scaling, CloudWatch",
    detail: "Enrutamiento multi-tenant HTTPS, escalado automatico y alarmas.",
  },
  {
    file: "06-onboarding-practicante.yaml",
    title: "Onboarding ABAC y FinOps",
    services: "IAM ABAC, EC2 Graviton, SSM, EventBridge",
    detail: "Sandbox sin SSH en 1 deploy, 2 subdominios HTTPS y apagado programado.",
  },
] as const;

const AWS_FLOW_NODES = [
  { icon: Globe, label: "Internet HTTPS" },
  { icon: ShieldCheck, label: "ALB + ACM" },
  { icon: Cube, label: "ECS Fargate (3)" },
  { icon: Database, label: "3x RDS PG16" },
] as const;

export function AwsProjectWindow() {
  const project = getProjectBySlug("aws");
  if (!project) return null;

  return (
    <div className="flex h-full flex-col justify-between">
      <div className="grid grid-cols-1 items-end gap-5 border-b border-white/10 bg-[var(--matugen-surface-committed)] p-6 transition-theme sm:p-7 lg:grid-cols-12 lg:px-10 lg:py-6">
        <div className="lg:col-span-8">
          <h2 className="font-display text-3xl font-bold tracking-[-0.03em] text-[var(--matugen-ink)] text-balance lg:text-4xl">
            {project.title}
          </h2>
          <p className="mt-2 max-w-[68ch] text-sm leading-[1.6] text-[var(--matugen-ink-secondary)] text-pretty">
            Proyecto final SENATI. Lidere un equipo de 6 para migrar 3 aplicaciones con 6 plantillas CloudFormation, Secrets Manager, Auto Scaling y onboarding FinOps en un solo despliegue.
          </p>
        </div>

        <div className="flex flex-col items-start gap-2 lg:col-span-4 lg:items-end">
          <Link
            href={project.href}
            transitionTypes={["nav-forward"]}
            style={{
              backgroundColor: "var(--matugen-primary)",
              color: "var(--matugen-on-primary)",
            }}
            className="group inline-flex h-10 items-center gap-2 rounded-full px-5 text-sm font-semibold whitespace-nowrap transition-opacity hover:opacity-90 active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--matugen-primary)]"
          >
            <Flask size={16} weight="bold" />
            <span>Ver demo simulada</span>
            <ArrowRight
              size={15}
              weight="bold"
              className="transition-transform duration-150 group-hover:translate-x-0.5"
            />
          </Link>
          <span className="text-xs text-[var(--matugen-ink-muted)]">
            {project.demoStatus} ({project.phaseLabel})
          </span>
        </div>
      </div>

      {/* Mini topologia visual de flujo VPC */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 bg-[var(--matugen-surface-deep)] px-6 py-3 sm:px-8 lg:px-10">
        <div className="flex flex-wrap items-center gap-2">
          {AWS_FLOW_NODES.map((node, idx) => {
            const Icon = node.icon;
            return (
              <div key={node.label} className="flex items-center gap-2">
                <span className="inline-flex items-center gap-1.5 rounded-full border border-white/12 bg-white/[0.04] px-3 py-1 text-xs font-medium text-[var(--matugen-ink)]">
                  <Icon
                    size={14}
                    weight="regular"
                    style={{ color: "var(--matugen-primary)" }}
                  />
                  <span>{node.label}</span>
                </span>
                {idx < AWS_FLOW_NODES.length - 1 && (
                  <ArrowRight
                    size={12}
                    weight="bold"
                    style={{ color: "var(--matugen-secondary)" }}
                    aria-hidden="true"
                  />
                )}
              </div>
            );
          })}
        </div>

        <span
          className="inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-medium"
          style={{
            backgroundColor: "var(--matugen-tertiary-container)",
            color: "var(--matugen-tertiary)",
          }}
        >
          <TerminalWindow size={14} weight="regular" />
          <span>EC2 Graviton via SSM (ABAC + FinOps)</span>
        </span>
      </div>

      <div className="grid flex-1 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3">
        {CF_TEMPLATES.map((tpl, idx) => {
          const borderClasses = [
            "border-b border-white/10",
            idx % 2 === 0 ? "sm:border-r" : "sm:border-r-0",
            idx < 4 ? "sm:border-b" : "sm:border-b-0",
            idx % 3 !== 2 ? "lg:border-r" : "lg:border-r-0",
            idx < 3 ? "lg:border-b" : "lg:border-b-0",
            idx === 5 ? "border-b-0" : "",
          ].join(" ");

          return (
            <div
              key={tpl.file}
              className={`flex flex-col justify-between gap-3 p-5 transition-colors hover:bg-white/[0.03] sm:p-6 lg:px-8 lg:py-5 ${borderClasses}`}
            >
              <div>
                <p
                  className="font-mono text-xs font-medium"
                  style={{ color: "var(--matugen-primary)" }}
                >
                  {tpl.file}
                </p>
                <h3 className="mt-1.5 font-display text-lg font-bold tracking-[-0.02em] text-[var(--matugen-ink)]">
                  {tpl.title}
                </h3>
                <p className="mt-1.5 text-xs leading-[1.6] text-[var(--matugen-ink-secondary)] text-pretty">
                  {tpl.detail}
                </p>
              </div>
              <p
                className="text-xs font-medium"
                style={{ color: "var(--matugen-secondary)" }}
              >
                {tpl.services}
              </p>
            </div>
          );
        })}
      </div>
    </div>
  );
}

/* ==================== WS 3 / W3: PlacaVision (Visor Sintetico + Pipeline) ==================== */

const VISION_PIPELINE = [
  {
    id: "capture",
    icon: Camera,
    step: "Captura",
    tech: "OpenCV",
    detail:
      "Ingesta de video y preprocesado de cuadros para mejorar contraste, escala y nitidez antes de inferir.",
  },
  {
    id: "detect",
    icon: Scan,
    step: "Deteccion",
    tech: "YOLOv8 + PyTorch CPU",
    detail:
      "Localizacion de vehiculos y region exacta de la matricula optimizada para ejecucion predecible en CPU.",
  },
  {
    id: "ocr",
    icon: TextAa,
    step: "Lectura",
    tech: "Tesseract OCR",
    detail:
      "Extraccion y normalizacion de caracteres de la placa con validacion de formato.",
  },
  {
    id: "alerts",
    icon: BellRinging,
    step: "Alertas",
    tech: "WebSockets + React",
    detail:
      "Publicacion en tiempo real de coincidencias en lista negra e historial consultable en web.",
  },
] as const;

export function PlacaVisionProjectWindow() {
  const project = getProjectBySlug("placavision");
  if (!project) return null;

  return (
    <div className="flex h-full flex-col justify-between">
      <div className="grid grid-cols-1 items-center gap-6 border-b border-white/10 p-6 sm:p-8 lg:grid-cols-12 lg:px-10 lg:py-7">
        <div className="lg:col-span-7">
          <h2 className="font-display text-4xl font-bold tracking-[-0.03em] text-[var(--matugen-ink)] lg:text-5xl">
            {project.title}
          </h2>
          <p className="mt-2.5 max-w-[58ch] text-[15px] leading-[1.6] text-[var(--matugen-ink-secondary)] text-pretty">
            {project.summary}
          </p>
          <div className="mt-5 flex flex-wrap items-center gap-3">
            <Link
              href={project.href}
              transitionTypes={["nav-forward"]}
              style={{
                backgroundColor: "var(--matugen-primary)",
                color: "var(--matugen-on-primary)",
              }}
              className="group inline-flex h-10 items-center gap-2 rounded-full px-5 text-sm font-semibold whitespace-nowrap transition-opacity hover:opacity-90 active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--matugen-primary)]"
            >
              <Flask size={16} weight="bold" />
              <span>Ver demo simulada</span>
              <ArrowRight
                size={15}
                weight="bold"
                className="transition-transform duration-150 group-hover:translate-x-0.5"
              />
            </Link>
            <span className="text-xs text-[var(--matugen-ink-muted)]">
              {project.organization} | {project.phaseLabel}
            </span>
          </div>
        </div>

        {/* Visor compacto sintetico de deteccion OCR */}
        <div className="lg:col-span-5">
          <div className="relative flex flex-col items-center justify-center rounded-2xl border border-white/12 bg-[var(--matugen-surface-deep)] px-5 py-4">
            <div className="mb-3 flex w-full items-center justify-between text-[11px]">
              <span className="text-[var(--matugen-ink-muted)]">Muestra sintetica</span>
              <span
                className="font-mono font-medium"
                style={{ color: "var(--matugen-secondary)" }}
              >
                WebSocket activo
              </span>
            </div>

            <div className="relative px-7 py-3">
              {/* Esquinas bounding box */}
              <span
                aria-hidden="true"
                className="absolute top-0 left-0 h-3.5 w-3.5 border-t-2 border-l-2"
                style={{ borderColor: "var(--matugen-primary)" }}
              />
              <span
                aria-hidden="true"
                className="absolute top-0 right-0 h-3.5 w-3.5 border-t-2 border-r-2"
                style={{ borderColor: "var(--matugen-primary)" }}
              />
              <span
                aria-hidden="true"
                className="absolute bottom-0 left-0 h-3.5 w-3.5 border-b-2 border-l-2"
                style={{ borderColor: "var(--matugen-primary)" }}
              />
              <span
                aria-hidden="true"
                className="absolute right-0 bottom-0 h-3.5 w-3.5 border-r-2 border-b-2"
                style={{ borderColor: "var(--matugen-primary)" }}
              />
              <span className="rounded-md bg-white/95 px-4 py-1 font-mono text-2xl font-bold tracking-[0.14em] text-[#090d1a]">
                ABC-123
              </span>
            </div>

            <div className="mt-3 flex w-full items-center justify-between font-mono text-[11px]">
              <span style={{ color: "var(--matugen-primary)" }}>YOLOv8 conf 0.94</span>
              <span className="text-[var(--matugen-ink-muted)]">OCR Tesseract</span>
            </div>
          </div>
        </div>
      </div>

      <div className="grid flex-1 grid-cols-1 divide-y divide-white/10 sm:grid-cols-2 sm:divide-y-0 lg:grid-cols-4 lg:divide-x">
        {VISION_PIPELINE.map((stage) => {
          const Icon = stage.icon;
          return (
            <div
              key={stage.id}
              className="flex flex-col justify-between p-6 transition-colors hover:bg-white/[0.03] sm:p-7 lg:p-8"
            >
              <div>
                <span
                  className="inline-flex h-9 w-9 items-center justify-center rounded-xl"
                  style={{
                    backgroundColor: "var(--matugen-primary-container)",
                    color: "var(--matugen-primary)",
                  }}
                >
                  <Icon size={18} weight="regular" />
                </span>
                <h3 className="mt-4 font-display text-2xl font-bold tracking-[-0.02em] text-[var(--matugen-ink)]">
                  {stage.step}
                </h3>
                <p
                  className="mt-1.5 font-mono text-xs"
                  style={{ color: "var(--matugen-secondary)" }}
                >
                  {stage.tech}
                </p>
              </div>
              <p className="mt-5 text-sm leading-[1.6] text-[var(--matugen-ink-secondary)] text-pretty">
                {stage.detail}
              </p>
            </div>
          );
        })}
      </div>

      <div className="flex flex-wrap items-center justify-between gap-3 border-t border-white/10 bg-[var(--matugen-surface-deep)] px-6 py-4 text-xs text-[var(--matugen-ink-secondary)] sm:px-8 lg:px-10">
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
      <div className="flex flex-col justify-between gap-8 bg-[var(--matugen-surface-committed)] p-6 transition-theme sm:p-8 lg:col-span-5 lg:border-r lg:border-white/10 lg:p-10">
        <div>
          <span
            className="inline-flex h-11 w-11 items-center justify-center rounded-2xl"
            style={{
              backgroundColor: "var(--matugen-primary-container)",
              color: "var(--matugen-primary)",
            }}
          >
            <GraduationCap size={24} weight="regular" />
          </span>
          <h2 className="mt-5 font-display text-3xl font-bold leading-[1.06] tracking-[-0.03em] text-[var(--matugen-ink)] text-balance lg:text-4xl">
            {education.title}
          </h2>
          <p className="mt-3 text-base font-medium text-[var(--matugen-ink)]">{education.issuer}</p>
          <span
            style={{
              backgroundColor: "var(--matugen-primary-container)",
              color: "var(--matugen-primary)",
            }}
            className="mt-2 inline-block rounded-full px-3 py-0.5 font-mono text-xs tabular-nums"
          >
            {education.period}
          </span>
          <p className="mt-5 max-w-[44ch] text-[15px] leading-[1.6] text-[var(--matugen-ink-secondary)] text-pretty">
            {education.detail}
          </p>
        </div>

        <div className="border-t border-white/14 pt-5">
          <div className="flex items-center gap-2 text-sm font-semibold text-[var(--matugen-ink)]">
            <Translate size={18} weight="regular" style={{ color: "var(--matugen-secondary)" }} />
            <span>Idiomas</span>
          </div>
          <div className="mt-3 grid grid-cols-2 gap-4">
            {LANGUAGES.map((lang) => (
              <div key={lang.name}>
                <p className="text-sm font-semibold text-[var(--matugen-ink)]">{lang.name}</p>
                <p className="text-xs text-[var(--matugen-ink-secondary)]">{lang.level}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="grid grid-rows-2 divide-y divide-white/10 lg:col-span-7">
        {certs.map((cert, idx) => {
          const pillBg =
            idx === 0
              ? "var(--matugen-secondary-container)"
              : "var(--matugen-tertiary-container)";
          const pillFg =
            idx === 0 ? "var(--matugen-secondary)" : "var(--matugen-tertiary)";

          return (
            <div key={cert.id} className="flex flex-col justify-between p-6 sm:p-8 lg:p-10">
              <div className="flex flex-wrap items-start justify-between gap-4">
                <div className="flex items-start gap-3">
                  <span
                    className="mt-0.5 inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl"
                    style={{ backgroundColor: pillBg, color: pillFg }}
                  >
                    <Certificate size={22} weight="regular" />
                  </span>
                  <div>
                    <h3 className="font-display text-2xl font-bold tracking-[-0.02em] text-[var(--matugen-ink)] text-balance">
                      {cert.title}
                    </h3>
                    <p className="mt-1 text-sm text-[var(--matugen-ink-secondary)]">{cert.issuer}</p>
                  </div>
                </div>
                <span
                  style={{ backgroundColor: pillBg, color: pillFg }}
                  className="rounded-full px-3 py-1 font-mono text-xs tabular-nums whitespace-nowrap"
                >
                  {cert.period}
                </span>
              </div>

              <p className="mt-6 max-w-[58ch] text-[15px] leading-[1.6] text-[var(--matugen-ink-secondary)] text-pretty">
                {cert.detail}
              </p>
            </div>
          );
        })}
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
      <div className="flex flex-col justify-between gap-8 p-6 sm:p-8 lg:col-span-5 lg:border-r lg:border-white/10 lg:p-10">
        <div>
          <div className="relative h-16 w-16 overflow-hidden rounded-full border-2 border-[var(--matugen-primary)] bg-[var(--matugen-bg)]">
            <Image
              src="/images/dev-pixel.png"
              alt={PROFILE.fullName}
              fill
              sizes="64px"
              className="object-cover"
            />
          </div>

          <h2 className="mt-6 font-display text-3xl font-bold leading-[1.06] tracking-[-0.03em] text-[var(--matugen-ink)] text-balance lg:text-4xl">
            Conversemos sobre tu equipo o proyecto
          </h2>
          <p className="mt-4 max-w-[40ch] text-[15px] leading-[1.6] text-[var(--matugen-ink-secondary)] text-pretty">
            {PROFILE.fullName}. {PROFILE.location}. {PROFILE.availability}.
          </p>
        </div>

        <a
          href={PROFILE.cvUrl}
          target="_blank"
          rel="noopener noreferrer"
          style={{
            backgroundColor: "var(--matugen-primary)",
            color: "var(--matugen-on-primary)",
          }}
          className="inline-flex h-11 w-fit items-center gap-2 rounded-full px-6 text-sm font-semibold whitespace-nowrap transition-opacity hover:opacity-90 active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--matugen-primary)]"
        >
          <FilePdf size={17} weight="bold" />
          <span>Descargar CV</span>
        </a>
      </div>

      <div className="grid grid-cols-1 bg-[var(--matugen-surface-deep)] sm:grid-cols-2 lg:col-span-7">
        <div className="flex flex-col justify-between border-b border-white/10 p-6 transition-colors hover:bg-[var(--matugen-primary-container)]/35 sm:border-r sm:p-8">
          <div className="flex items-center justify-between gap-2">
            <span className="inline-flex items-center gap-2 text-xs font-medium text-[var(--matugen-ink-secondary)]">
              <EnvelopeSimple
                size={16}
                weight="regular"
                style={{ color: "var(--matugen-primary)" }}
              />
              <span>Correo</span>
            </span>
            <button
              type="button"
              onClick={() => copyValue("email", PROFILE.email)}
              aria-label="Copiar correo electronico"
              className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-white/16 text-[var(--matugen-ink)] transition-theme hover:border-[var(--matugen-primary)] hover:text-[var(--matugen-primary)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--matugen-primary)]"
            >
              {copiedField === "email" ? (
                <Check size={15} weight="bold" style={{ color: "var(--matugen-secondary)" }} />
              ) : (
                <Copy size={15} weight="regular" />
              )}
            </button>
          </div>
          <a
            href={`mailto:${PROFILE.email}`}
            className="mt-8 break-all text-base font-semibold text-[var(--matugen-ink)] hover:text-[var(--matugen-primary)]"
          >
            {PROFILE.email}
          </a>
        </div>

        <div className="flex flex-col justify-between border-b border-white/10 p-6 transition-colors hover:bg-[var(--matugen-secondary-container)]/35 sm:p-8">
          <div className="flex items-center justify-between gap-2">
            <span className="inline-flex items-center gap-2 text-xs font-medium text-[var(--matugen-ink-secondary)]">
              <Phone size={16} weight="regular" style={{ color: "var(--matugen-secondary)" }} />
              <span>Telefono</span>
            </span>
            <button
              type="button"
              onClick={() => copyValue("phone", PROFILE.phone)}
              aria-label="Copiar numero de telefono"
              className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-white/16 text-[var(--matugen-ink)] transition-theme hover:border-[var(--matugen-secondary)] hover:text-[var(--matugen-secondary)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--matugen-primary)]"
            >
              {copiedField === "phone" ? (
                <Check size={15} weight="bold" style={{ color: "var(--matugen-secondary)" }} />
              ) : (
                <Copy size={15} weight="regular" />
              )}
            </button>
          </div>
          <a
            href={PROFILE.phoneHref}
            className="mt-8 font-mono text-lg font-semibold tabular-nums text-[var(--matugen-ink)] hover:text-[var(--matugen-secondary)]"
          >
            {PROFILE.phone}
          </a>
        </div>

        <a
          href={PROFILE.github}
          target="_blank"
          rel="noopener noreferrer"
          className="group flex flex-col justify-between border-b border-white/10 p-6 transition-colors hover:bg-[var(--matugen-tertiary-container)]/40 sm:border-r sm:border-b-0 sm:p-8"
        >
          <div className="flex items-center justify-between gap-2">
            <span className="inline-flex items-center gap-2 text-xs font-medium text-[var(--matugen-ink-secondary)]">
              <GithubLogo
                size={16}
                weight="regular"
                style={{ color: "var(--matugen-tertiary)" }}
              />
              <span>GitHub</span>
            </span>
            <ArrowUpRight
              size={17}
              weight="bold"
              style={{ color: "var(--matugen-tertiary)" }}
              className="transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
            />
          </div>
          <p className="mt-8 truncate text-base font-semibold text-[var(--matugen-ink)]">
            {PROFILE.githubLabel}
          </p>
        </a>

        <a
          href={PROFILE.linkedin}
          target="_blank"
          rel="noopener noreferrer"
          className="group flex flex-col justify-between p-6 transition-colors hover:bg-[var(--matugen-primary-container)]/40 sm:p-8"
        >
          <div className="flex items-center justify-between gap-2">
            <span className="inline-flex items-center gap-2 text-xs font-medium text-[var(--matugen-ink-secondary)]">
              <LinkedinLogo
                size={16}
                weight="regular"
                style={{ color: "var(--matugen-primary)" }}
              />
              <span>LinkedIn</span>
            </span>
            <ArrowUpRight
              size={17}
              weight="bold"
              style={{ color: "var(--matugen-primary)" }}
              className="transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
            />
          </div>
          <p className="mt-8 truncate text-base font-semibold text-[var(--matugen-ink)]">
            {PROFILE.linkedinLabel}
          </p>
        </a>
      </div>
    </div>
  );
}
