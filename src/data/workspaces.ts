export type WorkspaceId = "intro" | "experience" | "projects" | "credentials";

export interface WorkspaceWindowMeta {
  id: string;
  workspaceIndex: number;
  windowIndex: number;
  title: string;
  shortTitle: string;
  subtitle: string;
  keywords: string[];
}

export interface WorkspaceMeta {
  id: WorkspaceId;
  index: number;
  label: string;
  title: string;
  windows: WorkspaceWindowMeta[];
}

export const WORKSPACES: WorkspaceMeta[] = [
  {
    id: "intro",
    index: 0,
    label: "Perfil",
    title: "Presentacion y Habilidades",
    windows: [
      {
        id: "w1-hero",
        workspaceIndex: 0,
        windowIndex: 0,
        title: "Presentacion",
        shortTitle: "Inicio",
        subtitle: "Backend, Cloud e IA en produccion",
        keywords: ["perfil", "inicio", "hero", "jhefry", "backend", "cloud", "lima"],
      },
      {
        id: "w1-stack",
        workspaceIndex: 0,
        windowIndex: 1,
        title: "Stack Tecnico",
        shortTitle: "Stack",
        subtitle: "Lenguajes, APIs, Cloud, Datos e IA",
        keywords: [
          "skills",
          "stack",
          "typescript",
          "java",
          "python",
          "aws",
          "azure",
          "docker",
          "linux",
          "nestjs",
          "spring boot",
          "postgresql",
        ],
      },
      {
        id: "w1-soft",
        workspaceIndex: 0,
        windowIndex: 2,
        title: "Habilidades y Entorno",
        shortTitle: "Soft y SO",
        subtitle: "Liderazgo, ownership y setup Niri",
        keywords: [
          "habilidades blandas",
          "liderazgo",
          "ownership",
          "delegado",
          "niri",
          "nobara",
          "neovim",
          "kitty",
          "dms",
        ],
      },
    ],
  },
  {
    id: "experience",
    index: 1,
    label: "Experiencia",
    title: "Experiencia Laboral",
    windows: [
      {
        id: "w2-apm",
        workspaceIndex: 1,
        windowIndex: 0,
        title: "APM Inversiones - SOFI",
        shortTitle: "SOFI",
        subtitle: "Desarrollador Full-Stack | Feb 2026 - Dic 2026",
        keywords: ["apm", "sofi", "practicas", "nestjs", "prisma", "discord", "mcp", "traefik"],
      },
      {
        id: "w2-jp",
        workspaceIndex: 1,
        windowIndex: 1,
        title: "J&P Perifericos - Analisis",
        shortTitle: "J&P",
        subtitle: "Analisis de Sistemas | Ago 2025 - Dic 2025",
        keywords: ["j&p", "perifericos", "restaurantes", "analisis", "figma", "sql", "roles"],
      },
    ],
  },
  {
    id: "projects",
    index: 2,
    label: "Proyectos",
    title: "Proyectos Destacados (SENATI)",
    windows: [
      {
        id: "w3-sofia",
        workspaceIndex: 2,
        windowIndex: 0,
        title: "sofIA - Agentes IA",
        shortTitle: "sofIA",
        subtitle: "Azure AI Foundry, Spring Boot y MCP",
        keywords: ["sofia", "senati", "azure", "agentes", "ia", "spring boot", "mcp", "flyway"],
      },
      {
        id: "w3-aws",
        workspaceIndex: 2,
        windowIndex: 1,
        title: "AWS Multi-Tenant",
        shortTitle: "AWS IaC",
        subtitle: "6 plantillas CloudFormation y FinOps",
        keywords: [
          "aws",
          "cloudformation",
          "ecs",
          "fargate",
          "rds",
          "secrets manager",
          "abac",
          "ssm",
          "senati",
        ],
      },
      {
        id: "w3-placavision",
        workspaceIndex: 2,
        windowIndex: 2,
        title: "PlacaVision - Vision IA",
        shortTitle: "PlacaVision",
        subtitle: "YOLOv8, PyTorch y Tesseract OCR",
        keywords: ["placavision", "yolov8", "pytorch", "opencv", "ocr", "websockets", "senati"],
      },
    ],
  },
  {
    id: "credentials",
    index: 3,
    label: "Contacto",
    title: "Formacion, Certificaciones y Contacto",
    windows: [
      {
        id: "w4-education",
        workspaceIndex: 3,
        windowIndex: 0,
        title: "Formacion y Certificaciones",
        shortTitle: "Formacion",
        subtitle: "SENATI, AWS Academy e Idiomas",
        keywords: ["senati", "educacion", "certificaciones", "aws academy", "idiomas", "ingles"],
      },
      {
        id: "w4-contact",
        workspaceIndex: 3,
        windowIndex: 1,
        title: "Contacto Directo",
        shortTitle: "Contacto",
        subtitle: "Telefono, correo, redes y CV",
        keywords: ["contacto", "telefono", "correo", "email", "github", "linkedin", "cv", "pdf"],
      },
    ],
  },
];

export const ALL_WINDOWS: WorkspaceWindowMeta[] = WORKSPACES.flatMap((ws) => ws.windows);
