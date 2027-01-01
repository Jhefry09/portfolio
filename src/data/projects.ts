export type ProjectSlug = "sofi" | "aws" | "sofia" | "placavision";
export type ProjectOrigin = "experience" | "senati";

export interface ProjectItem {
  slug: ProjectSlug;
  href: string;
  title: string;
  subtitle: string;
  category: string;
  origin: ProjectOrigin;
  organization: string;
  impactMetric: string;
  summary: string;
  highlights: string[];
  stack: string[];
  accentColor: string;
  phaseLabel: string;
  demoStatus: string;
  plannedDemoFeatures: string[];
}

export const PROJECTS: ProjectItem[] = [
  {
    slug: "sofi",
    href: "/demos/sofi/",
    title: "SOFI",
    subtitle: "Plataforma de Gestion Operativa y Asistencia",
    category: "Full-Stack | Backend y Tiempo Real",
    origin: "experience",
    organization: "APM Inversiones E.I.R.L.",
    impactMetric: "90 % menos carga administrativa",
    summary:
      "Sistema integral para control de asistencia, horarios y seguimiento de ~94 practicantes con API NestJS (22 modulos, 51 tablas), RBAC, bot Discord y servidor MCP.",
    highlights: [
      "Auditoria transaccional, RBAC de 4 roles y 25 permisos sobre PostgreSQL y Prisma ORM.",
      "Autenticacion passwordless por Discord, bot asincrono (discord.py, aiohttp, asyncpg) y GitHub Webhooks firmados.",
      "Dashboard Next.js con Socket.io, Recharts y reportes PDF bajo Docker Compose y Traefik SSL/TLS.",
    ],
    stack: ["NestJS", "Prisma", "PostgreSQL", "Next.js", "Socket.io", "Python", "MCP", "Traefik"],
    accentColor: "#9dbbfd",
    phaseLabel: "Fase 2",
    demoStatus: "Demo simulada en preparacion",
    plannedDemoFeatures: [
      "Dashboard operativo con KPIs de asistencia, grafico de bloques en Recharts y ranking.",
      "Selector de rol RBAC (Owner, Admin, Practicante) para visualizar permisos en vivo.",
      "Inspector de herramientas MCP sin efectos destructivos y simulador de comandos Discord (/asistencia).",
      "Datos 100 % sinteticos con identidad visual calida/obsidiana y JetBrains Mono.",
    ],
  },
  {
    slug: "sofia",
    href: "/demos/sofia/",
    title: "sofIA",
    subtitle: "Plataforma de Agentes IA con Azure AI Foundry y MCP",
    category: "IA | Java 21 y Agentes",
    origin: "senati",
    organization: "SENATI",
    impactMetric: "2 agentes conectados via function calling",
    summary:
      "Proyecto desarrollado en SENATI para aportar 2 agentes IA especializados a la empresa de practicas, conectados al servidor MCP de SOFI mediante Spring Boot 3.5 y Azure AI Foundry.",
    highlights: [
      "Backend en Spring Boot 3.5, Java 21, OAuth2, JPA y migraciones con Flyway.",
      "Orquestacion de 2 agentes en Azure AI Foundry consumiendo herramientas MCP via function calling.",
      "Despliegue en Azure ACI, ACR, PostgreSQL con Managed Identity y proxy inverso Nginx.",
    ],
    stack: [
      "Java 21",
      "Spring Boot 3.5",
      "Azure AI Foundry",
      "Azure ACI / ACR",
      "Next.js",
      "OAuth2",
      "Flyway",
      "MCP",
    ],
    accentColor: "#7efd91",
    phaseLabel: "Fase 3",
    demoStatus: "Demo simulada en preparacion",
    plannedDemoFeatures: [
      "Cambio visual dual entre sofIA Tutor (cuaderno punteado + diagramas Mermaid) y sofIA Agile (editorial oscuro).",
      "Tablero Kanban WIP=1 y generador de planes tecnicos Mini-SDD descargables.",
      "Simulador de trazas function calling contra herramientas MCP sin requerir credenciales externas.",
    ],
  },
  {
    slug: "aws",
    href: "/demos/aws/",
    title: "Infraestructura Cloud Multi-Tenant en AWS",
    subtitle: "Migracion de 3 aplicaciones y onboarding en 1 despliegue",
    category: "Cloud | IaC y FinOps",
    origin: "senati",
    organization: "SENATI",
    impactMetric: "6 plantillas CloudFormation | Equipo de 6",
    summary:
      "Proyecto final de SENATI: arquitectura Multi-AZ en AWS con VPC aislada, 3 RDS PostgreSQL privadas, ECS Fargate, Secrets Manager, Auto Scaling, ALB HTTPS y alertas CloudWatch.",
    highlights: [
      "Liderazgo de un equipo de 6 en el diseno e implementacion de 6 plantillas CloudFormation para migrar 3 aplicaciones.",
      "Alta disponibilidad con subredes aisladas para 3 instancias RDS PostgreSQL, Secrets Manager y Auto Scaling.",
      "Onboarding de practicantes en un solo despliegue: IAM ABAC, estacion EC2 Graviton via SSM sin SSH, 2 subdominios HTTPS de prueba y apagado FinOps programado.",
    ],
    stack: [
      "CloudFormation",
      "VPC Multi-AZ",
      "ECS Fargate",
      "RDS PG16",
      "Secrets Manager",
      "ALB HTTPS",
      "Auto Scaling",
      "IAM ABAC",
      "SSM",
    ],
    accentColor: "#9dbbfd",
    phaseLabel: "Fase 4",
    demoStatus: "Demo simulada en preparacion",
    plannedDemoFeatures: [
      "Mapa interactivo de los 6 stacks de CloudFormation (red, IAM/SG/NACL, RDS/S3/EFS, ECS, ALB y onboarding).",
      "Simulador de despliegue de estacion de practicante (ABAC, EC2 Graviton via SSM y apagado FinOps 18:00).",
      "Vista previa de los 3 tenants migrados con marcas e informacion anonimizadas.",
    ],
  },
  {
    slug: "placavision",
    href: "/demos/placavision/",
    title: "PlacaVision",
    subtitle: "Deteccion de Placas Vehiculares en Tiempo Real",
    category: "Computer Vision | Edge y WebSockets",
    origin: "senati",
    organization: "SENATI",
    impactMetric: "Inferencia PyTorch CPU + alertas en vivo",
    summary:
      "Sistema de vision artificial con YOLOv8 y Tesseract OCR para deteccion de matriculas, consulta vehicular y alertas WebSocket desplegado en Docker Multi-Stage.",
    highlights: [
      "Pipeline en Python con YOLOv8, OpenCV y Tesseract OCR para lectura de placas en tiempo real.",
      "Optimizacion de inferencia PyTorch en CPU para ejecucion predecible sin GPU dedicada.",
      "Frontend React conectado por WebSockets, empaquetado en Docker Multi-Stage con Nginx SSL.",
    ],
    stack: ["Python", "YOLOv8", "PyTorch", "OpenCV", "Tesseract OCR", "React", "WebSockets", "Docker"],
    accentColor: "#82a5f0",
    phaseLabel: "Fase 5",
    demoStatus: "Demo simulada en preparacion",
    plannedDemoFeatures: [
      "Simulador visual de deteccion con bounding boxes y lectura OCR sobre vehiculos de muestra.",
      "Consulta manual mockeada, gestion de lista negra y stream simulado de alertas en tiempo real.",
      "Historial de detecciones y estadisticas de precision en tema dark azul/esmeralda.",
    ],
  },
];

export const SENATI_PROJECTS: ProjectItem[] = PROJECTS.filter((p) => p.origin === "senati");

export function getProjectBySlug(slug: ProjectSlug): ProjectItem | undefined {
  return PROJECTS.find((p) => p.slug === slug);
}
