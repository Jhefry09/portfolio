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

export type WaypointId =
  | "core"
  | "experience"
  | "projects"
  | "stack"
  | "credentials"
  | "overview";

export interface Waypoint {
  id: WaypointId;
  navLabel: string;
  stepLabel: string;
  title: string;
  summary: string;
  points: string[];
  progress: number;
  x: number;
  y: number;
  scale: number;
  mobileScale: number;
  highlightNodeIds: string[];
}

export const WORLD_WIDTH = 2400;
export const WORLD_HEIGHT = 1800;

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
  // Core (Center)
  {
    id: "jhefry",
    label: "Jhefry Cabanillas",
    category: "core",
    x: 1200,
    y: 900,
    radius: 48,
    meta: "Backend & Cloud Developer",
    summary:
      "Desarrollador Backend y Cloud enfocado en APIs robustas, automatizacion operativa, infraestructura IaC en AWS e integraciones con agentes IA.",
  },

  // Experience (Northwest)
  {
    id: "exp-fullstack",
    label: "Full-Stack (Practicas)",
    category: "experience",
    x: 580,
    y: 470,
    radius: 28,
    meta: "Feb 2026 - Actualidad",
    summary:
      "Reduccion del 90 % en trabajo administrativo (~94 practicantes) con NestJS, PostgreSQL, bot en Python, Next.js y Docker.",
  },
  {
    id: "exp-systems",
    label: "Analisis de Sistemas",
    category: "experience",
    x: 390,
    y: 620,
    radius: 24,
    meta: "Ago 2025 - Dic 2025",
    summary:
      "Levantamiento de requerimientos, modelado relacional y prototipos funcionales en Figma para gestion de restaurantes.",
  },

  // Projects (East)
  {
    id: "proj-sofi",
    label: "SOFI",
    category: "project",
    x: 1790,
    y: 560,
    radius: 34,
    meta: "90 % menos carga operativa",
    summary:
      "Plataforma integral de asistencia, capacitacion y proyectos con API NestJS (22 modulos, 51 tablas), RBAC, Discord bot y servidor MCP.",
    href: "/demos/sofi/",
  },
  {
    id: "proj-aws",
    label: "AWS Multi-Tenant",
    category: "project",
    x: 2040,
    y: 710,
    radius: 34,
    meta: "6 stacks CloudFormation",
    summary:
      "Infraestructura Multi-AZ para 3 aplicaciones con VPC aislada, RDS PG16, ECS Fargate, ALB HTTPS y onboarding de practicantes por SSM.",
    href: "/demos/aws/",
  },
  {
    id: "proj-sofia",
    label: "sofIA",
    category: "project",
    x: 1970,
    y: 920,
    radius: 32,
    meta: "Agentes IA + MCP",
    summary:
      "Backend Spring Boot 3.5 / Java 21 con OAuth2 y Flyway que conecta 2 agentes de Azure AI Foundry con herramientas MCP.",
    href: "/demos/sofia/",
  },
  {
    id: "proj-placa",
    label: "PlacaVision",
    category: "project",
    x: 1740,
    y: 980,
    radius: 31,
    meta: "YOLOv8 + OCR + WS",
    summary:
      "Sistema de vision artificial en tiempo real para deteccion vehicular y lectura OCR con alertas WebSocket sobre Docker CPU.",
    href: "/demos/placavision/",
  },

  // Skills (Southwest)
  {
    id: "skill-nestjs",
    label: "NestJS / TS",
    category: "skill",
    x: 420,
    y: 1180,
    radius: 24,
    meta: "Backend API",
    summary:
      "Arquitectura modular en TypeScript con Prisma ORM, RBAC granular, Swagger/Scalar y WebSockets.",
  },
  {
    id: "skill-spring",
    label: "Java 21 / Spring",
    category: "skill",
    x: 340,
    y: 1370,
    radius: 23,
    meta: "Spring Boot 3.5",
    summary:
      "Servicios REST con Spring Security, OAuth2, JPA/Hibernate y migraciones versionadas con Flyway.",
  },
  {
    id: "skill-python",
    label: "Python Async",
    category: "skill",
    x: 575,
    y: 1295,
    radius: 23,
    meta: "aiohttp / asyncpg",
    summary:
      "Automatizacion asincrona con discord.py, aiohttp y asyncpg, ademas de pipelines de inferencia ML.",
  },
  {
    id: "skill-postgres",
    label: "PostgreSQL",
    category: "skill",
    x: 785,
    y: 1205,
    radius: 26,
    meta: "Modelado y SQL",
    summary:
      "Diseno relacional (51 tablas en produccion), indices parciales, vistas, respaldos y RDS encriptado.",
  },
  {
    id: "skill-nextjs",
    label: "Next.js / React",
    category: "skill",
    x: 540,
    y: 1500,
    radius: 23,
    meta: "Frontend & UI",
    summary:
      "Interfaces administrativas y dashboards en tiempo real con Tailwind CSS, Recharts y Socket.io.",
  },
  {
    id: "skill-vision",
    label: "YOLOv8 / PyTorch",
    category: "skill",
    x: 775,
    y: 1475,
    radius: 22,
    meta: "Vision Artificial",
    summary:
      "Deteccion de objetos en CPU, OpenCV y lectura de matriculas con Tesseract OCR.",
  },
  {
    id: "skill-mcp",
    label: "MCP / Agentes",
    category: "skill",
    x: 960,
    y: 1320,
    radius: 25,
    meta: "Model Context Protocol",
    summary:
      "Servidores MCP stateless con autenticacion PAT y function calling seguro para agentes IA.",
  },

  // Tools & Cloud (South / Southeast)
  {
    id: "tool-aws",
    label: "AWS CloudFormation",
    category: "tool",
    x: 1185,
    y: 1470,
    radius: 26,
    meta: "VPC · ECS · RDS · SSM",
    summary:
      "Infraestructura como codigo modular en 6 capas: redes Multi-AZ, IAM ABAC, ECS Fargate, ALB y alertas.",
  },
  {
    id: "tool-azure",
    label: "Azure AI Foundry",
    category: "tool",
    x: 1380,
    y: 1530,
    radius: 23,
    meta: "ACI · ACR · Managed ID",
    summary:
      "Orquestacion de agentes con File Search y despliegue en contenedores con Managed Identity.",
  },
  {
    id: "tool-docker",
    label: "Docker / Compose",
    category: "tool",
    x: 1150,
    y: 1265,
    radius: 25,
    meta: "Multi-Stage & Redes",
    summary:
      "Empaquetado ligero multi-stage y orquestacion de servicios aislados en VPS Linux.",
  },
  {
    id: "tool-proxy",
    label: "Traefik / Nginx",
    category: "tool",
    x: 1390,
    y: 1230,
    radius: 23,
    meta: "SSL/TLS & Reverse Proxy",
    summary:
      "Enrutamiento HTTPS, terminacion TLS y soporte WebSocket en produccion.",
  },
  {
    id: "tool-webhooks",
    label: "GitHub Webhooks",
    category: "tool",
    x: 975,
    y: 1550,
    radius: 22,
    meta: "HMAC-SHA256",
    summary:
      "Sincronizacion automatica de Pull Requests firmados para trazabilidad y avance de cursos.",
  },

  // Certifications & Education (North)
  {
    id: "cert-senati",
    label: "SENATI (Ing. IA)",
    category: "certification",
    x: 1000,
    y: 310,
    radius: 25,
    meta: "Ago 2024 - Dic 2026",
    summary:
      "Carrera de Ingenieria de Software con Inteligencia Artificial (ultimo semestre).",
  },
  {
    id: "cert-aws-ops",
    label: "AWS Cloud Ops",
    category: "certification",
    x: 1230,
    y: 230,
    radius: 25,
    meta: "Nov 2026",
    summary:
      "Certificacion AWS Academy Graduate en operaciones, automatizacion y observabilidad.",
  },
  {
    id: "cert-aws-found",
    label: "AWS Foundations",
    category: "certification",
    x: 1460,
    y: 310,
    radius: 24,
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

export const WAYPOINTS: Waypoint[] = [
  {
    id: "core",
    navLabel: "Inicio",
    stepLabel: "01 · Nucleo",
    title: "Arquitectura Backend, Cloud e IA en produccion",
    summary:
      "Construyo plataformas con NestJS, Spring Boot, PostgreSQL y AWS. Desplazate para volar por el mapa conectado.",
    points: [
      "APIs transaccionales en TypeScript, Java 21 y Python asincrono.",
      "Infraestructura declarativa en AWS CloudFormation y contenedores Docker.",
    ],
    progress: 0,
    x: 1200,
    y: 900,
    scale: 1.05,
    mobileScale: 0.56,
    highlightNodeIds: ["jhefry", "proj-sofi", "proj-aws", "skill-postgres", "skill-mcp", "cert-aws-ops"],
  },
  {
    id: "experience",
    navLabel: "Experiencia",
    stepLabel: "02 · Experiencia",
    title: "Impacto operativo medible en practicas",
    summary:
      "Automatizacion de asistencia, capacitacion y seguimiento tecnico para ~94 practicantes con arquitectura real en produccion.",
    points: [
      "Reduccion del 90 % en trabajo administrativo semanal (de 20 a 2 horas).",
      "Modelado relacional, RBAC granular de 25 permisos y auditoria transaccional.",
    ],
    progress: 0.2,
    x: 560,
    y: 540,
    scale: 1.15,
    mobileScale: 0.62,
    highlightNodeIds: ["jhefry", "exp-fullstack", "exp-systems", "proj-sofi", "skill-nestjs", "skill-postgres"],
  },
  {
    id: "projects",
    navLabel: "Proyectos",
    stepLabel: "03 · Proyectos",
    title: "Cuatro sistemas listos para explorar en demo",
    summary:
      "Haz clic en cualquier nodo de proyecto en el lienzo o abre directamente su simulacion interactiva desde aqui.",
    points: [
      "SOFI: plataforma operativa, bot Discord y servidor MCP.",
      "AWS Multi-Tenant: 6 plantillas CloudFormation y onboarding ABAC/SSM.",
      "sofIA y PlacaVision: agentes IA en Azure y vision artificial con YOLOv8.",
    ],
    progress: 0.42,
    x: 1860,
    y: 760,
    scale: 1.08,
    mobileScale: 0.52,
    highlightNodeIds: ["jhefry", "proj-sofi", "proj-aws", "proj-sofia", "proj-placa"],
  },
  {
    id: "stack",
    navLabel: "Stack",
    stepLabel: "04 · Stack y Herramientas",
    title: "Base tecnica multi-lenguaje y DevOps",
    summary:
      "APIs tipadas, bases de datos relacionales, servidores MCP, contenedores multi-stage y automatizacion con Webhooks.",
    points: [
      "Backend y DB: NestJS, Spring Boot 3.5, Python aiohttp/asyncpg, PostgreSQL.",
      "Cloud e IA: CloudFormation, ECS Fargate, Traefik, Nginx, Azure AI Foundry y YOLOv8.",
    ],
    progress: 0.64,
    x: 780,
    y: 1360,
    scale: 0.96,
    mobileScale: 0.48,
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
  },
  {
    id: "credentials",
    navLabel: "Formacion",
    stepLabel: "05 · Formacion",
    title: "SENATI y certificaciones AWS Academy",
    summary:
      "Formacion en Ingenieria de Software con IA respaldada por certificaciones oficiales en operaciones y arquitectura cloud.",
    points: [
      "SENATI: Ingenieria de Software con IA (Ago 2024 - Dic 2026).",
      "AWS Academy Graduate: Cloud Operations (Nov 2026) y Cloud Foundations (Oct 2026).",
    ],
    progress: 0.82,
    x: 1230,
    y: 310,
    scale: 1.12,
    mobileScale: 0.58,
    highlightNodeIds: ["jhefry", "cert-senati", "cert-aws-ops", "cert-aws-found", "tool-aws", "proj-aws"],
  },
  {
    id: "overview",
    navLabel: "Contacto",
    stepLabel: "06 · Mapa Completo",
    title: "Todo el ecosistema conectado y contacto",
    summary:
      "Vista panoramica del grafo completo. Cambia a modo libre para explorar nodos o contactame directamente.",
    points: [
      "Disponible para roles Backend, Cloud e integracion de IA en Lima o remoto.",
      "Descarga mi CV o abre cualquiera de las 4 demos interactivas.",
    ],
    progress: 1.0,
    x: 1200,
    y: 900,
    scale: 0.52,
    mobileScale: 0.26,
    highlightNodeIds: GRAPH_NODES.map((n) => n.id),
  },
];

export const STORY_CHAPTERS = WAYPOINTS;
