export interface ExperienceItem {
  id: string;
  role: string;
  organization: string;
  period: string;
  location: string;
  summary: string;
  highlights: string[];
}

export interface CredentialItem {
  id: string;
  title: string;
  issuer: string;
  period: string;
  detail: string;
}

export const PROFILE = {
  name: "Jhefry Cabanillas",
  fullName: "Jhefry Jamir Cabanillas Casana",
  role: "Desarrollador Backend y Cloud",
  location: "Lima, Peru",
  email: "jhefrycabanillas@gmail.com",
  github: "https://github.com/Jhefry09",
  linkedin: "https://www.linkedin.com/in/jhefry-cabanillas",
  cvUrl: "/cv/cv_jhefry_cabanillas.pdf",
  heroHeadline: "Arquitectura Backend, Cloud e IA en produccion",
  heroSubtext:
    "Construyo plataformas con NestJS, Spring Boot, PostgreSQL y AWS. Automatizo procesos e integro agentes IA mediante MCP.",
} as const;

export const EXPERIENCES: ExperienceItem[] = [
  {
    id: "exp-fullstack",
    role: "Desarrollador de Software Full-Stack",
    organization: "Empresa de Tecnologia (Practicas)",
    period: "Feb 2026 - Actualidad",
    location: "Lima, Peru",
    summary:
      "Automatizacion operativa para ~94 practicantes, reduciendo la carga administrativa semanal en un 90 % (de 20 a 2 horas).",
    highlights: [
      "API en NestJS, Prisma y PostgreSQL con 22 modulos, 51 tablas, RBAC de 4 roles y 25 permisos.",
      "Autenticacion passwordless por Discord, servidor MCP, GitHub Webhooks firmados y bot asincrono en Python.",
      "Dashboard administrativo en Next.js, React y Tailwind CSS con metricas en tiempo real via Socket.io.",
      "Despliegue de 4 servicios sobre VPS Debian con Docker Compose, Traefik SSL/TLS y respaldos PostgreSQL.",
    ],
  },
  {
    id: "exp-systems",
    role: "Practicante de Analisis de Sistemas",
    organization: "Estudio de Sistemas (Practicas)",
    period: "Ago 2025 - Dic 2025",
    location: "Lima, Peru",
    summary:
      "Levantamiento de requerimientos, modelado relacional y prototipado funcional para un sistema de gestion de restaurantes.",
    highlights: [
      "Diseno de base de datos relacional normalizada y especificacion funcional para el equipo de desarrollo.",
      "Prototipos interactivos en Figma validados antes de la implementacion.",
    ],
  },
];

export const CREDENTIALS: CredentialItem[] = [
  {
    id: "edu-senati",
    title: "Ingenieria de Software con IA",
    issuer: "SENATI (Ultimo semestre)",
    period: "Ago 2024 - Dic 2026",
    detail: "Formacion tecnica aplicada en arquitectura de software, bases de datos, cloud e inteligencia artificial.",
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
