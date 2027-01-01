import type { ProjectSlug } from "./projects";

export interface ExperienceItem {
  id: string;
  role: string;
  organization: string;
  period: string;
  location: string;
  statusLabel: string;
  projectName: string;
  projectSlug?: ProjectSlug;
  impactMetric: string;
  summary: string;
  highlights: string[];
  stack: string[];
}

export interface CredentialItem {
  id: string;
  title: string;
  issuer: string;
  period: string;
  detail: string;
}

export interface SkillGroup {
  id: string;
  category: string;
  items: string[];
}

export interface SoftSkillItem {
  id: string;
  title: string;
  evidence: string;
  context: string;
}

export interface LanguageItem {
  name: string;
  level: string;
}

export interface EnvironmentItem {
  label: string;
  value: string;
}

export const PROFILE = {
  name: "Jhefry Cabanillas",
  fullName: "Jhefry Jamir Cabanillas Casana",
  role: "Desarrollador Backend y Cloud",
  location: "Lima, Peru",
  phone: "+51 935 788 784",
  phoneHref: "tel:+51935788784",
  email: "jhefrycabanillas@gmail.com",
  github: "https://github.com/Jhefry09",
  githubLabel: "github.com/Jhefry09",
  linkedin: "https://www.linkedin.com/in/jhefry-cabanillas",
  linkedinLabel: "linkedin.com/in/jhefry-cabanillas",
  cvUrl: "/cv/cv_jhefry_cabanillas.pdf",
  heroHeadline: "Arquitectura Backend, Cloud e IA en produccion",
  heroSubtext:
    "Construyo plataformas con NestJS, Spring Boot, PostgreSQL y AWS. Automatizo procesos e integro agentes IA mediante MCP.",
  availability: "Disponible para oportunidades Backend y Cloud",
} as const;

export const EXPERIENCES: ExperienceItem[] = [
  {
    id: "exp-fullstack",
    role: "Desarrollador de Software Full-Stack",
    organization: "APM Inversiones E.I.R.L.",
    period: "Feb 2026 - Dic 2026",
    location: "Lima, Peru",
    statusLabel: "Practicas finalizadas",
    projectName: "SOFI",
    projectSlug: "sofi",
    impactMetric: "90 % menos carga administrativa (20 a 2 h/sem)",
    summary:
      "Automatizacion del registro de asistencia, horarios y capacitacion para ~94 practicantes en SOFI, con operacion integral en produccion.",
    highlights: [
      "API en NestJS, Prisma y PostgreSQL con 22 modulos, 51 tablas, RBAC de 4 roles, 25 permisos y auditoria transaccional.",
      "Autenticacion passwordless por Discord, servidor MCP, GitHub Webhooks firmados para sincronizar Pull Requests y avanzar cursos, y bot asincrono en Python con discord.py, aiohttp y asyncpg.",
      "Dashboard administrativo en Next.js, React y Tailwind CSS con metricas en tiempo real via Socket.io, graficos en Recharts y reportes en PDF.",
      "Despliegue y operacion de 4 servicios en VPS Debian con Docker Compose, proxy inverso Traefik con SSL/TLS, redes aisladas y respaldos de PostgreSQL.",
    ],
    stack: [
      "NestJS",
      "Prisma",
      "PostgreSQL",
      "Next.js",
      "Socket.io",
      "Recharts",
      "Python",
      "discord.py",
      "MCP",
      "Docker Compose",
      "Traefik",
    ],
  },
  {
    id: "exp-systems",
    role: "Practicante de Analisis de Sistemas",
    organization: "J&P Perifericos",
    period: "Ago 2025 - Dic 2025",
    location: "Lima, Peru",
    statusLabel: "Practicas finalizadas",
    projectName: "Sistema de Gestion de Restaurantes",
    impactMetric: "5 roles operativos coordinados",
    summary:
      "Levantamiento de requerimientos, modelado relacional y documentacion funcional para un sistema integral de gestion de restaurantes.",
    highlights: [
      "Alineacion de flujos para 5 roles: recepcionista, mesero, cocinero, cajero y administrador.",
      "Diseno de base de datos relacional normalizada, casos de uso y diagramas de flujo para el equipo de desarrollo.",
      "Prototipos interactivos en Figma validados antes de la etapa de implementacion.",
      "Definicion funcional de modulos de mesas, comandas, usuarios, inventario y reportes.",
    ],
    stack: ["Analisis Funcional", "Modelado Relacional", "SQL", "Figma", "Diagramas de Flujo"],
  },
];

export const SKILL_GROUPS: SkillGroup[] = [
  {
    id: "languages",
    category: "Lenguajes",
    items: ["TypeScript", "Java 21", "Python", "SQL", "Bash", "JavaScript"],
  },
  {
    id: "backend",
    category: "Backend y APIs",
    items: [
      "NestJS",
      "Spring Boot",
      "Node.js",
      "Express",
      "aiohttp",
      "Prisma ORM",
      "JPA/Hibernate",
      "Flyway",
      "REST APIs",
      "WebSockets",
      "Socket.io",
      "JWT",
      "OAuth2",
      "RBAC",
      "OpenAPI/Swagger",
      "MCP",
    ],
  },
  {
    id: "cloud-devops",
    category: "Cloud y DevOps",
    items: [
      "AWS (VPC, ECS Fargate, EC2, RDS, S3, ALB, IAM, Secrets Manager, Auto Scaling, CloudWatch, CloudFormation)",
      "Azure (AI Foundry, ACI, ACR, PostgreSQL, Managed Identity)",
      "Docker",
      "Docker Compose",
      "Linux (Debian, Fedora)",
      "Traefik",
      "Nginx",
      "Git",
      "GitHub Webhooks",
    ],
  },
  {
    id: "databases",
    category: "Bases de Datos",
    items: ["PostgreSQL", "MySQL", "Diseno Relacional", "Optimizacion de Consultas"],
  },
  {
    id: "frontend",
    category: "Frontend",
    items: ["Next.js", "React", "Tailwind CSS"],
  },
  {
    id: "ai-cv",
    category: "IA y Vision Artificial",
    items: ["PyTorch", "YOLOv8", "OpenCV", "Tesseract OCR"],
  },
];

export const SOFT_SKILLS: SoftSkillItem[] = [
  {
    id: "leadership",
    title: "Liderazgo tecnico e iniciativa",
    context: "Equipo de 6 en AWS",
    evidence:
      "Asumo el rol de delegado y coordino entregables, arquitectura y prioridades tecnicas cuando el equipo necesita direccion clara.",
  },
  {
    id: "ownership",
    title: "Ownership y estandar de calidad",
    context: "SOFI en produccion",
    evidence:
      "No me conformo con entregas a medias: llevo cada sistema desde la base de datos hasta SSL, monitoreo y respaldos automatizados.",
  },
  {
    id: "problem-solving",
    title: "Resolucion autonoma de problemas",
    context: "Linux, Docker y Cloud",
    evidence:
      "Investigo causa raiz en servidores, redes y despliegue de forma autodidacta hasta dejar soluciones reproducibles y estables.",
  },
  {
    id: "communication",
    title: "Comunicacion y levantamiento funcional",
    context: "5 roles en J&P Perifericos",
    evidence:
      "Traduzco necesidades operativas en especificaciones, modelos de datos y prototipos claros para negocio y desarrollo.",
  },
];

export const SYSTEM_ENVIRONMENT: EnvironmentItem[] = [
  { label: "SO", value: "Nobara Linux" },
  { label: "Compositor", value: "niri 26.04 + DMS" },
  { label: "Editor", value: "Neovim" },
  { label: "Terminal", value: "Kitty + Zsh" },
  { label: "Contenedores", value: "Docker / Podman" },
];

export const CREDENTIALS: CredentialItem[] = [
  {
    id: "edu-senati",
    title: "Ingenieria de Software con IA",
    issuer: "SENATI (Ultimo semestre)",
    period: "Ago 2024 - Dic 2026",
    detail:
      "Formacion tecnica aplicada en arquitectura de software, bases de datos, cloud e inteligencia artificial.",
  },
  {
    id: "cert-aws-ops",
    title: "AWS Academy Graduate: Cloud Operations",
    issuer: "Amazon Web Services",
    period: "Nov 2026",
    detail: "Operacion, automatizacion, monitoreo y gestion de infraestructura en AWS.",
  },
  {
    id: "cert-aws-foundations",
    title: "AWS Academy Graduate: Cloud Foundations",
    issuer: "Amazon Web Services",
    period: "Oct 2026",
    detail: "Fundamentos de computo, redes, almacenamiento, seguridad y costos en la nube.",
  },
];

export const LANGUAGES: LanguageItem[] = [
  { name: "Espanol", level: "Nativo" },
  { name: "Ingles", level: "A2 - Lectura tecnica" },
];
