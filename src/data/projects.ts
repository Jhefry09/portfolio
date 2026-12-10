export type ProjectSlug = "sofi" | "aws" | "sofia" | "placavision";

export interface ProjectItem {
  slug: ProjectSlug;
  href: string;
  title: string;
  subtitle: string;
  category: string;
  impactMetric: string;
  summary: string;
  stack: string[];
  accentColor: string;
  phaseLabel: string;
  plannedDemoFeatures: string[];
}

export const PROJECTS: ProjectItem[] = [
  {
    slug: "sofi",
    href: "/demos/sofi/",
    title: "SOFI",
    subtitle: "Plataforma de Gestion Operativa y Asistencia",
    category: "Full-Stack · Backend & Tiempo Real",
    impactMetric: "90 % menos carga administrativa",
    summary:
      "Sistema integral para control de asistencia, capacitacion y seguimiento de ~94 practicantes con API NestJS (22 modulos, 51 tablas), RBAC, bot Discord y servidor MCP.",
    stack: ["NestJS", "Prisma", "PostgreSQL", "Next.js", "Socket.io", "Python", "MCP", "Traefik"],
    accentColor: "#e0a952",
    phaseLabel: "Fase 2",
    plannedDemoFeatures: [
      "Dashboard operativo con KPIs de asistencia, grafico de bloques en Recharts y ranking.",
      "Selector de rol RBAC (Owner, Admin, Practicante) para visualizar permisos en vivo.",
      "Inspector de herramientas MCP sin efectos destructivos y simulador de comandos Discord (/asistencia).",
      "Datos 100 % sinteticos con identidad visual calida/obsidiana y JetBrains Mono.",
    ],
  },
  {
    slug: "aws",
    href: "/demos/aws/",
    title: "Infraestructura Cloud Multi-Tenant en AWS",
    subtitle: "Migracion de 3 aplicaciones y onboarding en 1 despliegue",
    category: "Cloud · IaC & FinOps",
    impactMetric: "6 plantillas CloudFormation · Equipo de 6",
    summary:
      "Arquitectura Multi-AZ en AWS con VPC aislada, 3 RDS PostgreSQL privadas, ECS Fargate, ALB HTTPS, alertas CloudWatch y sandbox EC2 Graviton por SSM sin SSH.",
    stack: ["CloudFormation", "VPC Multi-AZ", "ECS Fargate", "RDS PG16", "ALB HTTPS", "IAM ABAC", "SSM"],
    accentColor: "#4f8ff7",
    phaseLabel: "Fase 4",
    plannedDemoFeatures: [
      "Mapa interactivo de los 6 stacks de CloudFormation (red, IAM/SG/NACL, RDS/S3/EFS, ECS, ALB y onboarding).",
      "Simulador de despliegue de estacion de practicante (ABAC, EC2 Graviton via SSM y apagado FinOps 18:00).",
      "Vista previa de los 3 tenants migrados con marcas e informacion anonimizadas.",
    ],
  },
  {
    slug: "sofia",
    href: "/demos/sofia/",
    title: "sofIA",
    subtitle: "Plataforma de Agentes IA con Azure AI Foundry y MCP",
    category: "IA · Java 21 & Agentes",
    impactMetric: "2 agentes conectados via function calling",
    summary:
      "Backend en Spring Boot 3.5, Java 21, OAuth2 y Flyway que conecta 2 agentes especializados en Azure AI Foundry con herramientas MCP y UI dual adaptativa.",
    stack: ["Java 21", "Spring Boot 3.5", "Azure AI Foundry", "Next.js", "OAuth2", "Flyway", "MCP"],
    accentColor: "#5bb386",
    phaseLabel: "Fase 3",
    plannedDemoFeatures: [
      "Cambio visual dual entre sofIA Tutor (cuaderno punteado + diagramas Mermaid) y sofIA Agile (editorial oscuro).",
      "Tablero Kanban WIP=1 y generador de planes tecnicos Mini-SDD descargables.",
      "Simulador de trazas function calling contra herramientas MCP sin requerir credenciales externas.",
    ],
  },
  {
    slug: "placavision",
    href: "/demos/placavision/",
    title: "PlacaVision",
    subtitle: "Deteccion de Placas Vehiculares en Tiempo Real",
    category: "Computer Vision · Edge & WebSockets",
    impactMetric: "Inferencia PyTorch CPU + alertas en vivo",
    summary:
      "Sistema de vision artificial con YOLOv8 y Tesseract OCR para deteccion de matriculas, consulta vehicular y alertas WebSocket desplegado en Docker Multi-Stage.",
    stack: ["Python", "YOLOv8", "PyTorch", "OpenCV", "Tesseract OCR", "React", "WebSockets", "Docker"],
    accentColor: "#38bdf8",
    phaseLabel: "Fase 5",
    plannedDemoFeatures: [
      "Simulador visual de deteccion con bounding boxes y lectura OCR sobre vehiculos de muestra.",
      "Consulta manual mockeada, gestion de lista negra y stream simulado de alertas en tiempo real.",
      "Historial de detecciones y estadisticas de precision en tema dark azul/esmeralda.",
    ],
  },
];

export function getProjectBySlug(slug: ProjectSlug): ProjectItem | undefined {
  return PROJECTS.find((p) => p.slug === slug);
}
