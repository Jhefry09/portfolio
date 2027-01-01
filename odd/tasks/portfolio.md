# Plan de Implementacion — Portfolio Interactivo (Jhefry Cabanillas)

- **Ubicacion del proyecto:** `/home/jhefry/Documentos/curriculum` (raiz del repositorio; conserva los archivos de CV existentes intactos).
- **Arquitectura:** Aplicacion unificada Next.js 16 (App Router) con exportacion estatica (`output: 'export'`, `trailingSlash: true`, `images: { unoptimized: true }`).
- **Despliegue objetivo:** AWS Amplify Hosting (artefacto estatico `out/` via `amplify.yml`, servido por S3 + CloudFront sin costo de compute SSR).

## Specs

- **S1 (Arquitectura y despliegue):** Portfolio unificado (Opcion A) en `/home/jhefry/Documentos/curriculum` desplegado en AWS Amplify Hosting con exportacion estatica (`out/`).
- **S2 (Identidad visual y assets):** Reutilizar `hero-pixel.png` (Hero), `dev-pixel.png` (nodo central del grafo) y `cv_jhefry_cabanillas.pdf` (descarga directa). Paleta derivada del pixel-art: lienzo `#0b0f17`, superficie `#131926`, elevada `#1a2233`, borde `#232f45`, texto `#eef2f8` / `#9aa8bf`, acento principal `#4f8ff7` (azul monitor) y realce calido `#e0a952` (lampara, reservado al nodo central y estados activos clave).
- **S3 (Seccion firma estilo Obsidian + scroll):** Grafo interactivo de conocimiento con Jhefry en el centro y nodos relacionados por cluster (Experiencia, Proyectos, Skills, Herramientas, Certificaciones/Educacion) que avanzan automaticamente al hacer scroll mostrando los nodos activos y sus descripciones. Incluye toggle entre "Recorrido guiado" y "Explorar grafo libre", resaltado de vecinos conectados y Quick Switcher (`Ctrl+K` / `Cmd+K`).
- **S4 (Navegacion exacta a proyectos):** Hacer clic en un nodo de proyecto en el grafo abre un panel contextual con resumen y boton directo a `/demos/[slug]` (`/demos/sofi`, `/demos/sofia`, `/demos/aws`, `/demos/placavision`), complementado por una grilla directa de proyectos para reclutadores.
- **S5 (Entrega incremental por fases):** Generar primero una **demo rapida sin los proyectos** (Fase 1, con rutas placeholder y `DemoShell`) y luego acoplar progresivamente las 4 demos interactivas mockeadas (Fases 2 a 5), incluyendo una web interactiva nueva para la Infraestructura Cloud Multi-Tenant en AWS.
- **S6 (Sanitizacion y seguridad):** Ninguna demo ni archivo del repositorio puede exponer datos reales de la empresa de practicas, clientes, practicantes ni credenciales (`APM Inversiones`, `RP Soft`, `EFP`, `sublitex.pe`, `rp-software1`, DNIs, nombres reales, `JSONPE_TOKEN`, `aci-deployment.yaml`, `client_secret_*.json`, usernames reales de IAM o passwords de onboarding).
- **S7 (Calidad tecnica y UX):**
  - Idioma de UI: espanol profesional neutro (consistente con el CV), cero em-dashes (`—`) en textos visibles de UI.
  - Tema unico oscuro bloqueado en el portfolio principal; cada ruta `/demos/*` encapsula su propia paleta aislada.
  - Hero dentro de `min-h-[100dvh]` con maximo 4 elementos de texto y 2 CTAs sin desbordar el viewport; navbar de una linea (`<= 72px`).
  - Sincronizacion de scroll via `IntersectionObserver` y `motion/react` (sin `window.addEventListener('scroll')`, sin `useState` por pixel, sin scroll-hijacking).
  - Respeto estricto a `prefers-reduced-motion`, colapso movil explicito (`< 1024px`) y familia unica de iconos `@phosphor-icons/react` en el portfolio.

## Arquitectura y Estructura de Archivos

### Stack tecnico (Fase 1)
- **Runtime local verificado:** Node `v22.23.1`, npm `10.9.8`.
- **Framework:** Next.js 16 (App Router, static export), React 19, TypeScript 5.
- **Estilos y animacion:** Tailwind CSS v4 (`@tailwindcss/postcss`), `motion` (`motion/react`), `@phosphor-icons/react`.
- **Tipografia (`next/font`):** `Space Grotesk` (display/UI) + `JetBrains Mono` (datos tecnicos, badges, Quick Switcher).
- **Librerias adicionales por fase:** `recharts` (Fase 2 SOFI y Fase 5 PlacaVision), `mermaid` (Fase 3 sofIA).

### Estructura de carpetas prevista
```text
/home/jhefry/Documentos/curriculum/
├── amplify.yml
├── next.config.ts
├── package.json
├── public/
│   ├── cv/cv_jhefry_cabanillas.pdf
│   └── images/
│       ├── hero-pixel.png
│       └── dev-pixel.png
├── src/
│   ├── app/
│   │   ├── layout.tsx
│   │   ├── globals.css
│   │   ├── page.tsx                    # Portfolio principal (Hero + Obsidian Graph + Proyectos + Contacto)
│   │   └── demos/
│   │       ├── layout.tsx              # Contenedor limpio para demos
│   │       ├── sofi/page.tsx           # Placeholder Fase 1 -> Demo SOFI Fase 2
│   │       ├── sofia/page.tsx          # Placeholder Fase 1 -> Demo sofIA Fase 3
│   │       ├── aws/page.tsx            # Placeholder Fase 1 -> Explorador AWS Fase 4
│   │       └── placavision/page.tsx    # Placeholder Fase 1 -> Demo PlacaVision Fase 5
│   ├── data/
│   │   ├── profile.ts                  # Perfil, contacto, experiencia, educacion, certificaciones
│   │   ├── projects.ts                 # Catalogo de los 4 proyectos, metricas del CV y slugs
│   │   └── graph.ts                    # Nodos (~22), aristas, coordenadas deterministas por cluster y 5 capitulos
│   ├── components/
│   │   ├── layout/
│   │   │   ├── Navbar.tsx              # Una linea <= 72px, enlaces directos + boton Ctrl+K
│   │   │   └── CommandPalette.tsx      # Quick Switcher estilo Obsidian (Ctrl+K / Cmd+K)
│   │   ├── portfolio/
│   │   │   ├── Hero.tsx                # Split min-h-[100dvh] con hero-pixel.png y 2 CTAs
│   │   │   ├── ProjectsGrid.tsx        # Grilla asimetrica directa hacia /demos/*
│   │   │   └── ContactFooter.tsx       # Contacto, copia de email, GitHub, LinkedIn y CV
│   │   ├── graph/
│   │   │   ├── ObsidianSection.tsx     # Contenedor responsive (split sticky desktop / stack movil)
│   │   │   ├── KnowledgeGraph.tsx      # SVG determinista, zoom/pan de viewBox, dev-pixel.png central, hover/click
│   │   │   ├── StoryRail.tsx           # 5 capitulos sincronizados por IntersectionObserver
│   │   │   └── NodeInspector.tsx       # Tarjeta/drawer contextual al seleccionar nodo o proyecto
│   │   └── demos/
│   │       ├── DemoShell.tsx           # Barra superior fija (Volver al portfolio + aviso de datos simulados)
│   │       ├── sofi/                   # Fase 2
│   │       ├── sofia/                  # Fase 3
│   │       ├── aws/                    # Fase 4
│   │       └── placavision/            # Fase 5
└── odd/tasks/portfolio.md              # Este documento de seguimiento
```

### Diseno del Grafo Obsidian (`src/data/graph.ts`)
- **Nodos (~22 nodos curados, sin saturacion visual):**
  - `core` (1): `Jhefry Cabanillas` (centro `(500, 350)` con `dev-pixel.png`, anillo ambar `#e0a952`).
  - `experience` (2): `Plataforma Operativa (Full-Stack)` y `Analisis de Sistemas (Restaurantes)`.
  - `project` (4): `SOFI`, `Infraestructura AWS Multi-Tenant`, `sofIA`, `PlacaVision` (enlazados a `/demos/*`).
  - `skill` (7): `NestJS`, `Spring Boot / Java 21`, `Python Async`, `PostgreSQL`, `Next.js / React`, `IA / Vision (YOLOv8)`, `MCP / Agentes IA`.
  - `tool` (5): `AWS CloudFormation / ECS`, `Azure AI Foundry`, `Docker / Compose`, `Traefik / Nginx`, `GitHub Webhooks`.
  - `certification` (3): `SENATI (Ing. Software con IA)`, `AWS Cloud Operations`, `AWS Cloud Foundations`.
- **Capitulos del scrollytelling (5):**
  1. `core`: Perfil Backend & Cloud y enfoque en sistemas conectados.
  2. `experience`: Experiencia profesional e impacto medible (90 % menos trabajo administrativo).
  3. `projects`: Los 4 proyectos destacados con sus conexiones tecnicas y salto directo a demos.
  4. `stack`: Skills y herramientas interconectadas (filtrables por clic en nodo).
  5. `credentials`: Formacion en SENATI y certificaciones AWS Academy.
- **Comportamiento responsive:**
  - Desktop (`>= 1024px`): Split `lg:grid-cols-12` (`col-span-7` grafo sticky `top-20 h-[calc(100dvh-6rem)]` + `col-span-5` rail de capitulos).
  - Movil (`< 1024px`): Selector compacto de capitulos + grafo SVG reducido interactivo encima de las tarjetas narrativas verticales, sin scroll-jacking.

### Configuracion AWS Amplify Hosting
- `next.config.ts`: `output: 'export'`, `trailingSlash: true`, `images: { unoptimized: true }`.
- `amplify.yml`: `preBuild: npm ci`, `build: npm run build`, `artifacts.baseDirectory: out`, `cache: node_modules/**/*`.
- `.gitignore`: incluir `.next/`, `out/`, `node_modules/`, `*.aux`, `*.log`, `*.out`, `.env*.local`, `.engram/` (si se decide no versionar config local).

### Plan de Sanitizacion por Demo (Fases 2 a 5)
| Demo | Fuente inspeccionada | Elementos privados a reemplazar / excluir |
|---|---|---|
| `/demos/sofi` | `SOFI-WEB`, `sofi-backend`, `Bot-Asistencia-RPsoft` | Quitar `SOFI-APM`, `RP Soft`, `APM Inversiones`, `botbk.sublitex.pe`, logos originales, nombres/DNIs reales y dumps SQL. Usar organizacion ficticia (`SOFI Demo Org`) y datos sinteticos. |
| `/demos/sofia` | `seminario/semana15` | Quitar `Tutor-APM`, `Proyectos-APM`, `EFP`, `rp-software1`, `sofia.cabanillas.net.pe`. Nunca copiar `aci-deployment.yaml` ni `client_secret_*.json`. Simular respuestas y tool calls MCP en cliente. |
| `/demos/aws` | `aws/proyectoFinal` + `sofi-platform`, `arte-ideas`, `reflexo-peru` | Reemplazar `apm-sofi-prod`, dominios/emails reales, usernames IAM del equipo y password de onboarding. Renombrar tenants B2B de muestra a marcas genericas (`SOFI Sandbox`, `Studio Lumina`, `Clinica Bienestar`). |
| `/demos/placavision` | `La-hermandad-del-codigo/deteccion-de-placas` (privado) | Nunca copiar `JSONPE_TOKEN` ni `.env`. Usar imagenes/vehiculos sinteticos y simulador client-side de bounding boxes, OCR y alertas blacklist. |

## Tasks

### Fase 1 — Demo rapida del Portfolio (sin proyectos)
- [x] **T1** (`S1, S2, S7`) | route: `inline` | risk: `none` | commit: `0d13e75` — Inicializar Git, `.gitignore`, Next.js 16 + Tailwind v4 + `motion` + `@phosphor-icons/react`, `next.config.ts` (`output: 'export'`, `trailingSlash: true`), `amplify.yml` y copiar `hero-pixel.png`, `dev-pixel.png` y `cv_jhefry_cabanillas.pdf` a `public/`.
- [x] **T2** (`S2, S3, S6`) | route: `inline` | risk: `none` | commit: `0d13e75` — Crear `src/data/profile.ts`, `src/data/projects.ts` y `src/data/graph.ts` con nodos tipados, coordenadas deterministas por cluster, aristas reales del CV y 5 capitulos narrativos.
- [x] **T3** (`S2, S3, S7`) | route: `inline` | risk: `none` | commit: `0d13e75` — Implementar `layout.tsx`, `globals.css` (tokens pixel-art dark), `Navbar.tsx`, `Hero.tsx` (`min-h-[100dvh]` con `hero-pixel.png`) y `CommandPalette.tsx` (`Ctrl+K`).
- [x] **T4** (`S2, S3, S4, S7`) | route: `inline` | risk: `none` | commit: `0d13e75` — Implementar `ObsidianSection.tsx`, `KnowledgeGraph.tsx` (SVG determinista + `dev-pixel.png` central + zoom/pan de `viewBox` + modo guiado/libre), `StoryRail.tsx` (`IntersectionObserver`) y `NodeInspector.tsx` con fallback movil `< 1024px`.
- [x] **T5** (`S4, S5, S7`) | route: `inline` | risk: `none` | commit: `0d13e75` — Implementar `ProjectsGrid.tsx`, `ContactFooter.tsx`, `DemoShell.tsx` y las 4 rutas placeholder (`/demos/sofi`, `/demos/sofia`, `/demos/aws`, `/demos/placavision`); verificar `npm run build` (`out/`), lint y prueba visual desktop + movil.

### Fases 2 a 5 — Acoplamiento de Demos Interactivas
- [ ] **T6** (`S4, S5, S6`) | route: `inline` | risk: `none` | commit: `-` — **Fase 2 (`/demos/sofi`):** Dashboard SOFI mockeado (tema calido/obsidiana + dorado `#b2914b`, `JetBrains Mono`, dark/light, KPIs, Recharts, ranking, cursos/PRs, RBAC switcher, notificaciones simuladas, inspector MCP y simulador de bot Discord).
- [ ] **T7** (`S4, S5, S6`) | route: `inline` | risk: `none` | commit: `-` — **Fase 3 (`/demos/sofia`):** Workspace sofIA dual adaptativo (`Tutor` cuaderno punteado + Mermaid/diagrama vs `Agile` editorial oscuro + Kanban WIP=1 + planes Mini-SDD descargables) con simulador de *function calling* MCP.
- [ ] **T8** (`S4, S5, S6`) | route: `inline` | risk: `none` | commit: `-` — **Fase 4 (`/demos/aws`):** Web interactiva de Infraestructura Cloud Multi-Tenant en AWS basada en las 6 plantillas CloudFormation (mapa topologico VPC/RDS/ECS/ALB/CloudWatch + simulador de onboarding `06-onboarding-practicante.yaml` + preview de 3 tenants anonimizados).
- [ ] **T9** (`S4, S5, S6`) | route: `inline` | risk: `none` | commit: `-` — **Fase 5 (`/demos/placavision`):** Panel dark de PlacaVision con simulador de deteccion (bounding boxes + OCR sobre muestras), consulta vehicular mockeada, alertas blacklist en vivo, historial y estadisticas.

### Cierre y Despliegue
- [ ] **T10** (`S1, S6, S7`) | route: `inline` | risk: `item 5 (delivery/environment)` | commit: `-` — Auditoria de sanitizacion (cero strings/credenciales privadas), pre-flight anti-slop, verificacion de exportacion estatica `out/` y configuracion de despliegue en AWS Amplify Hosting.

## Verificacion por Fase
- **Build estatico:** `npm run lint && npm run build` debe completar con exit code 0 y generar `out/index.html`, `out/demos/sofi/index.html`, `out/demos/sofia/index.html`, `out/demos/aws/index.html`, `out/demos/placavision/index.html`.
- **Sanitizacion:** busqueda por grep sobre `src/` y `public/` confirmando 0 coincidencias de nombres de empresas/clientes reales, dominios privados o tokens.
- **UX y responsive:** inspeccion local sirviendo `out/` en desktop (`1280px+`) y movil (`390px`), validando Hero sin scroll, transicion de nodos por scroll, toggle modo libre, `Ctrl+K` y navegacion hacia `/demos/*`.

## Log

- **L1 (2026-12-10):** "ahora vamos a crear mi portfolio, pero antes de empezar lo que pasa es que como mis proyectos en su mayoria estan relacionados con mi empresa de practicas no puedo simplemente subir sus webs asi que vamos a crear unas webs con datos mokeados que simules esas webs y para la parte de la migracion de aws que indica mi curriculum ahi si mencionaria tendria que crear una web nueva para ello, primero revisa y lista y dime cuales son los proyectos que indica mi curriculum para pasarte las ubicaciones o links necesarios para que los revices"
- **L2 (2026-12-10):** Usuario proveyo ubicaciones de SOFI (`SOFI-WEB`, `sofi-backend`, `Bot-Asistencia-RPsoft`), sofIA (`seminario/semana15`), PlacaVision (`La-hermandad-del-codigo/deteccion-de-placas`, repo privado) y AWS (`aws/proyectoFinal` + `sofi-platform`, `arte-ideas`, `reflexo-peru`).
- **L3 (2026-12-10):** "vamos a usar la opcion a, y tambien usaremos aws amplify para el despliegue y si usaremos el pixel-art, mira estaba pensando para el diseño del portfolio seria algo asi, podriamos poner una parte como obsidian y que todo este relacionado por ejemplo yo en el centro a un lado las skills con sus nodos, los proyectos con sus nodos, herramientas con sus nodos, cerificaciones, etc., pero hay que buscar alguna forma de que pase automaticamente, por ejemplo a medida que va haciendo scroll que se vaya mostrando los nodos con la descripcion de las cosas y en la parte de los proyectos podria llevarlo al proyecto exacto cuando haga click, hay que generar una demo rapida sin los proyectos y luego ya acoplamos los proyectos. genera un plan de implementacion y dime que cosas podria agregarle o fallar en mi idea"
- **L4 (2026-12-10):** "primero aqui vamos a hacer el proyecto, segundo primero crea el plan de implementacion y guardalo"
- **L5 (2026-12-10):** "ya movi mi curriculum a otra carpeta, ahora si implementa la fase 1 todo en local y con bun" — Fase 1 (T1-T5) implementada y verificada con `bun run typecheck`, `bun run lint` y `bun run build` (exportacion estatica en `out/`).
- **L6 (2026-12-10):** "no me convence este diseño, yo estaba pensando en algo mas como que el grafo ocupa toda la web y va desde un punto a otro a medida que se hace scroll" — Redisenado a lienzo espacial full-viewport (`2400x1800` SVG + pista `600dvh` con 6 paradas y HUD flotante) en commit `dde29c1`, verificado con `bun run typecheck`, `bun run lint`, auditoria de sanitizacion y `bun run build`.
- **L7 (2027-01-01):** Redisenio completo hacia escritorio **Niri 26.04 + DankMaterialShell (DMS)** (4 workspaces, 10 ventanas `prefer-no-csd`, paleta `#0b0e17`/`#9dbbfd`, esquinas `24px` + `corner-shape: squircle` progresivo, `color-mix()`, `animation-timeline: scroll()`, View Transitions y Spotlight `Ctrl+K`). El usuario autorizo mostrar publicamente `APM Inversiones E.I.R.L.` (`Feb 2026 - Dic 2026`, finalizadas el 15/12/2026) y `J&P Perifericos`, actualizar telefono a `+51 935 788 784` en portfolio y CV, y agrupar `sofIA`, `AWS Multi-Tenant` y `PlacaVision` como proyectos de SENATI (manteniendo los enlaces `/demos/*` como vistas previas simuladas en preparacion). Se conservaron `hero-pixel.png` y `dev-pixel.png` en `public/images/` y se eliminaron los duplicados en la raiz.
