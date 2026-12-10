export type NodeCategory =
  | "core"
  | "experience"
  | "project"
  | "skill"
  | "tool"
  | "certification";

export interface GraphNode {
  id: string;
  label: string;
  shortLabel?: string;
  category: NodeCategory;
  x: number;
  y: number;
  radius: number;
  summary: string;
  meta?: string;
  href?: string;
}

export interface GraphEdge {
  from: string;
  to: string;
}

export type ChapterId = "core" | "experience" | "projects" | "stack" | "credentials";

export interface StoryChapter {
  id: ChapterId;
  label: string;
  title: string;
  summary: string;
  points: string[];
  highlightNodeIds: string[];
  viewBox: [number, number, number, number];
}

export const CATEGORY_META: Record<
  NodeCategory,
  { label: string; color: string; ring: string; badgeBg: string }
> = {
  core: {
    label: "Centro",
    color: "#e0a952",
    ring: "rgba(224, 169, 82, 0.35)",
    badgeBg: "rgba(224, 169, 82, 0.14)",
  },
  experience: {
    label: "Experiencia",
    color: "#f59e0b",
    ring: "rgba(245, 158, 11, 0.28)",
    badgeBg: "rgba(245, 158, 11, 0.14)",
  },
  project: {
    label: "Proyecto",
    color: "#4f8ff7",
    ring: "rgba(79, 143, 247, 0.35)",
    badgeBg: "rgba(79, 143, 247, 0.16)",
  },
  skill: {
    label: "Skill",
    color: "#38bdf8",
    ring: "rgba(56, 189, 248, 0.28)",
    badgeBg: "rgba(56, 189, 248, 0.14)",
  },
  tool: {
    label: "Herramienta",
    color: "#5bb386",
    ring: "rgba(91, 179, 134, 0.28)",
    badgeBg: "rgba(91, 179, 134, 0.14)",
  },
  certification: {
    label: "Formacion",
    color: "#cbd5e1",
    ring: "rgba(203, 213, 225, 0.28)",
    badgeBg: "rgba(203, 213, 225, 0.12)",
  },
};

export const GRAPH_NODES: GraphNode[] = [
  // Core
  {
    id: "jhefry",
    label: "Jhefry Cabanillas",
    category: "core",
    x: 500,
    y: 350,
    radius: 34,
    meta: "Backend & Cloud Developer",
    summary:
      "Desarrollador Backend y Cloud enfocado en APIs robustas, automatizacion operativa, infraestructura IaC en AWS e integraciones con agentes IA.",
  },

  // Experience (upper-left)
  {
    id: "exp-fullstack",
    label: "Full-Stack (Practicas)",
    category: "experience",
    x: 245,
    y: 195,
    radius: 20,
    meta: "Feb 2026 - Actualidad",
    summary:
      "Reduccion del 90 % en trabajo administrativo (~94 practicantes) con NestJS, PostgreSQL, bot en Python, Next.js y Docker.",
  },
  {
    id: "exp-systems",
    label: "Analisis de Sistemas",
    category: "experience",
    x: 155,
    y: 285,
    radius: 17,
    meta: "Ago 2025 - Dic 2025",
    summary:
      "Levantamiento de requerimientos, modelado relacional y prototipos funcionales en Figma para gestion de restaurantes.",
  },

  // Projects (right arc)
  {
    id: "proj-sofi",
    label: "SOFI",
    category: "project",
    x: 745,
    y: 175,
    radius: 24,
    meta: "90 % menos carga operativa",
    summary:
      "Plataforma integral de asistencia, capacitacion y proyectos con API NestJS (22 modulos, 51 tablas), RBAC, Discord bot y servidor MCP.",
    href: "/demos/sofi/",
  },
  {
    id: "proj-aws",
    label: "AWS Multi-Tenant",
    category: "project",
    x: 840,
    y: 295,
    radius: 24,
    meta: "6 stacks CloudFormation",
    summary:
      "Infraestructura Multi-AZ para 3 aplicaciones con VPC aislada, RDS PG16, ECS Fargate, ALB HTTPS y onboarding de practicantes por SSM.",
    href: "/demos/aws/",
  },
  {
    id: "proj-sofia",
    label: "sofIA",
    category: "project",
    x: 800,
    y: 430,
    radius: 23,
    meta: "Agentes IA + MCP",
    summary:
      "Backend Spring Boot 3.5 / Java 21 con OAuth2 y Flyway que conecta 2 agentes de Azure AI Foundry con herramientas MCP.",
    href: "/demos/sofia/",
  },
  {
    id: "proj-placa",
    label: "PlacaVision",
    category: "project",
    x: 705,
    y: 530,
    radius: 22,
    meta: "YOLOv8 + OCR + WS",
    summary:
      "Sistema de vision artificial en tiempo real para deteccion vehicular y lectura OCR con alertas WebSocket sobre Docker CPU.",
    href: "/demos/placavision/",
  },

  // Skills (lower-left)
  {
    id: "skill-nestjs",
    label: "NestJS / TS",
    category: "skill",
    x: 205,
    y: 405,
    radius: 18,
    meta: "Backend API",
    summary:
      "Arquitectura modular en TypeScript con Prisma ORM, RBAC granular, Swagger/Scalar y WebSockets.",
  },
  {
    id: "skill-spring",
    label: "Java 21 / Spring",
    category: "skill",
    x: 135,
    y: 500,
    radius: 17,
    meta: "Spring Boot 3.5",
    summary:
      "Servicios REST con Spring Security, OAuth2, JPA/Hibernate y migraciones versionadas con Flyway.",
  },
  {
    id: "skill-python",
    label: "Python Async",
    category: "skill",
    x: 270,
    y: 495,
    radius: 17,
    meta: "aiohttp / asyncpg",
    summary:
      "Automatizacion asincrona con discord.py, aiohttp y asyncpg, ademas de pipelines de inferencia ML.",
  },
  {
    id: "skill-postgres",
    label: "PostgreSQL",
    category: "skill",
    x: 375,
    y: 455,
    radius: 19,
    meta: "Modelado y SQL",
    summary:
      "Diseno relacional (51 tablas en produccion), indices parciales, vistas, respaldos y RDS encriptado.",
  },
  {
    id: "skill-nextjs",
    label: "Next.js / React",
    category: "skill",
    x: 245,
    y: 595,
    radius: 17,
    meta: "Frontend & UI",
    summary:
      "Interfaces administrativas y dashboards en tiempo real con Tailwind CSS, Recharts y Socket.io.",
  },
  {
    id: "skill-vision",
    label: "YOLOv8 / PyTorch",
    category: "skill",
    x: 375,
    y: 575,
    radius: 16,
    meta: "Vision Artificial",
    summary:
      "Deteccion de objetos en CPU, OpenCV y lectura de matriculas con Tesseract OCR.",
  },
  {
    id: "skill-mcp",
    label: "MCP / Agentes",
    category: "skill",
    x: 475,
    y: 520,
    radius: 18,
    meta: "Model Context Protocol",
    summary:
      "Servidores MCP stateless con autenticacion PAT y function calling seguro para agentes IA.",
  },

  // Tools & Cloud (lower-right)
  {
    id: "tool-aws",
    label: "AWS CloudFormation",
    category: "tool",
    x: 595,
    y: 605,
    radius: 19,
    meta: "VPC · ECS · RDS · SSM",
    summary:
      "Infraestructura como codigo modular en 6 capas: redes Multi-AZ, IAM ABAC, ECS Fargate, ALB y alertas.",
  },
  {
    id: "tool-azure",
    label: "Azure AI Foundry",
    category: "tool",
    x: 715,
    y: 625,
    radius: 16,
    meta: "ACI · ACR · Managed ID",
    summary:
      "Orquestacion de agentes con File Search y despliegue en contenedores con Managed Identity.",
  },
  {
    id: "tool-docker",
    label: "Docker / Compose",
    category: "tool",
    x: 560,
    y: 470,
    radius: 18,
    meta: "Multi-Stage & Redes",
    summary:
      "Empaquetado ligero multi-stage y orquestacion de servicios aislados en VPS Linux.",
  },
  {
    id: "tool-proxy",
    label: "Traefik / Nginx",
    category: "tool",
    x: 645,
    y: 385,
    radius: 17,
    meta: "SSL/TLS & Reverse Proxy",
    summary:
      "Enrutamiento HTTPS, terminacion TLS y soporte WebSocket en produccion.",
  },
  {
    id: "tool-webhooks",
    label: "GitHub Webhooks",
    category: "tool",
    x: 495,
    y: 630,
    radius: 16,
    meta: "HMAC-SHA256",
    summary:
      "Sincronizacion automatica de Pull Requests firmados para trazabilidad y avance de cursos.",
  },

  // Certifications & Education (top arc)
  {
    id: "cert-senati",
    label: "SENATI (Ing. IA)",
    category: "certification",
    x: 390,
    y: 120,
    radius: 18,
    meta: "Ago 2024 - Dic 2026",
    summary:
      "Carrera de Ingenieria de Software con Inteligencia Artificial (ultimo semestre).",
  },
  {
    id: "cert-aws-ops",
    label: "AWS Cloud Ops",
    category: "certification",
    x: 525,
    y: 100,
    radius: 18,
    meta: "Nov 2026",
    summary:
      "Certificacion AWS Academy Graduate en operaciones, automatizacion y observabilidad.",
  },
  {
    id: "cert-aws-found",
    label: "AWS Foundations",
    category: "certification",
    x: 650,
    y: 120,
    radius: 17,
    meta: "Oct 2026",
    summary:
      "Certificacion AWS Academy Graduate en arquitectura base y servicios cloud.",
  },
];

export const GRAPH_EDGES: GraphEdge[] = [
  // Core anchors
  { from: "jhefry", to: "exp-fullstack" },
  { from: "jhefry", to: "exp-systems" },
  { from: "jhefry", to: "proj-sofi" },
  { from: "jhefry", to: "proj-aws" },
  { from: "jhefry", to: "proj-sofia" },
  { from: "jhefry", to: "proj-placa" },
  { from: "jhefry", to: "skill-postgres" },
  { from: "jhefry", to: "skill-mcp" },
  { from: "jhefry", to: "tool-docker" },
  { from: "jhefry", to: "cert-senati" },
  { from: "jhefry", to: "cert-aws-ops" },

  // Experience links
  { from: "exp-fullstack", to: "proj-sofi" },
  { from: "exp-fullstack", to: "skill-nestjs" },
  { from: "exp-fullstack", to: "skill-python" },
  { from: "exp-fullstack", to: "skill-nextjs" },
  { from: "exp-systems", to: "skill-postgres" },

  // SOFI links
  { from: "proj-sofi", to: "skill-nestjs" },
  { from: "proj-sofi", to: "skill-postgres" },
  { from: "proj-sofi", to: "skill-nextjs" },
  { from: "proj-sofi", to: "skill-python" },
  { from: "proj-sofi", to: "skill-mcp" },
  { from: "proj-sofi", to: "tool-docker" },
  { from: "proj-sofi", to: "tool-proxy" },
  { from: "proj-sofi", to: "tool-webhooks" },

  // AWS Multi-Tenant links
  { from: "proj-aws", to: "tool-aws" },
  { from: "proj-aws", to: "tool-docker" },
  { from: "proj-aws", to: "skill-postgres" },
  { from: "proj-aws", to: "cert-aws-ops" },
  { from: "proj-aws", to: "cert-aws-found" },
  { from: "proj-aws", to: "proj-sofi" },

  // sofIA links
  { from: "proj-sofia", to: "skill-spring" },
  { from: "proj-sofia", to: "skill-nextjs" },
  { from: "proj-sofia", to: "skill-postgres" },
  { from: "proj-sofia", to: "skill-mcp" },
  { from: "proj-sofia", to: "tool-azure" },
  { from: "proj-sofia", to: "tool-proxy" },
  { from: "proj-sofia", to: "proj-sofi" },

  // PlacaVision links
  { from: "proj-placa", to: "skill-python" },
  { from: "proj-placa", to: "skill-vision" },
  { from: "proj-placa", to: "skill-nextjs" },
  { from: "proj-placa", to: "tool-docker" },
  { from: "proj-placa", to: "tool-proxy" },

  // Credentials links
  { from: "cert-senati", to: "proj-aws" },
  { from: "cert-senati", to: "proj-sofia" },
  { from: "cert-aws-ops", to: "cert-aws-found" },
  { from: "cert-aws-ops", to: "tool-aws" },
];

export const STORY_CHAPTERS: StoryChapter[] = [
  {
    id: "core",
    label: "01 · Nucleo",
    title: "Ingenieria enfocada en sistemas conectados",
    summary:
      "Cada proyecto conecta backend transaccional, automatizacion y despliegue reproducible. Haz clic en cualquier nodo o avanza para recorrer el mapa.",
    points: [
      "Backend principal en TypeScript (NestJS), Java 21 (Spring Boot) y Python asincrono.",
      "Infraestructura declarativa en AWS CloudFormation y contenedores Docker en produccion.",
    ],
    highlightNodeIds: ["jhefry", "proj-sofi", "proj-aws", "skill-postgres", "skill-mcp"],
    viewBox: [0, 0, 1000, 700],
  },
  {
    id: "experience",
    label: "02 · Experiencia",
    title: "Impacto operativo medible en practicas",
    summary:
      "Automatizacion de procesos reales de asistencia, capacitacion y seguimiento tecnico para ~94 practicantes.",
    points: [
      "Reduccion del 90 % en carga administrativa semanal (de 20 a 2 horas).",
      "Modelado relacional, RBAC granular, auditoria transaccional y prototipado previo.",
    ],
    highlightNodeIds: ["jhefry", "exp-fullstack", "exp-systems", "proj-sofi", "skill-nestjs", "skill-postgres"],
    viewBox: [60, 110, 780, 500],
  },
  {
    id: "projects",
    label: "03 · Proyectos",
    title: "Cuatro sistemas listos para explorar en demo",
    summary:
      "Selecciona un proyecto del grafo o de esta lista para inspeccionar su arquitectura y abrir la simulacion interactiva.",
    points: [
      "SOFI: plataforma operativa y MCP en tiempo real.",
      "AWS Multi-Tenant: 6 plantillas CloudFormation + onboarding ABAC/SSM.",
      "sofIA y PlacaVision: agentes IA en Azure y vision artificial con YOLOv8.",
    ],
    highlightNodeIds: ["jhefry", "proj-sofi", "proj-aws", "proj-sofia", "proj-placa"],
    viewBox: [340, 85, 620, 530],
  },
  {
    id: "stack",
    label: "04 · Stack y Herramientas",
    title: "Base tecnica multi-lenguaje y DevOps",
    summary:
      "APIs tipadas, bases de datos relacionales, servidores MCP, contenedores multi-stage y automatizacion con Webhooks.",
    points: [
      "Backend & DB: NestJS, Spring Boot 3.5, Python aiohttp/asyncpg, PostgreSQL y Prisma/JPA.",
      "Cloud & IA: CloudFormation, ECS Fargate, Traefik, Nginx, Azure AI Foundry y YOLOv8.",
    ],
    highlightNodeIds: [
      "jhefry",
      "skill-nestjs",
      "skill-spring",
      "skill-python",
      "skill-postgres",
      "skill-nextjs",
      "skill-vision",
      "skill-mcp",
      "tool-aws",
      "tool-azure",
      "tool-docker",
      "tool-proxy",
      "tool-webhooks",
    ],
    viewBox: [75, 250, 850, 440],
  },
  {
    id: "credentials",
    label: "05 · Formacion",
    title: "SENATI y certificaciones AWS Academy",
    summary:
      "Base academica en Ingenieria de Software con IA respaldada por certificaciones oficiales de operaciones y arquitectura cloud.",
    points: [
      "SENATI: Ingenieria de Software con IA (Ago 2024 - Dic 2026).",
      "AWS Academy Graduate: Cloud Operations (Nov 2026) y Cloud Foundations (Oct 2026).",
    ],
    highlightNodeIds: ["jhefry", "cert-senati", "cert-aws-ops", "cert-aws-found", "tool-aws", "proj-aws"],
    viewBox: [260, 40, 640, 480],
  },
];
