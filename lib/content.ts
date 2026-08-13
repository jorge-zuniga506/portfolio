export type Language = "es" | "en";

export type Project = {
  id: string;
  title: string;
  year: number;
  tags: string[];
  description: { es: string; en: string };
  url: string;
  screenshot: string;
};

export type ExperienceItem = {
  id: string;
  startYear: number;
  /** `null` renders as "Hoy" / "Now". */
  endYear: number | null;
  role: string;
  company: string;
  type: { es: string; en: string };
};

export type StackCategory = {
  id: string;
  title: string;
  items: string[];
};

export const marqueeTokens = [
  "TypeScript",
  "React",
  "Next.js",
  "Node",
  "PostgreSQL",
  "GraphQL",
  "AWS",
  "Docker",
  "Prisma",
  "Tailwind",
];

export const projects: Project[] = [
  {
    id: "01",
    title: "E-Commerce Platform",
    year: 2025,
    tags: ["Next.js", "PostgreSQL", "Stripe"],
    description: {
      es: "Marketplace full-stack con inventario en tiempo real, procesamiento de pagos y panel de administración para más de 10K SKUs.",
      en: "Full-stack marketplace with real-time inventory, payment processing, and an admin dashboard for 10K+ SKUs.",
    },
    url: "https://example-ecommerce.com",
    screenshot: "/projects/project-01.svg",
  },
  {
    id: "02",
    title: "Analytics Dashboard",
    year: 2025,
    tags: ["React", "D3.js", "WebSocket"],
    description: {
      es: "Plataforma de visualización en tiempo real con más de 50 gráficos personalizables y streaming de datos en vivo.",
      en: "Real-time analytics platform with 50+ customizable charts and live data streaming.",
    },
    url: "https://example-analytics.com",
    screenshot: "/projects/project-02.svg",
  },
  {
    id: "03",
    title: "SaaS Management Tool",
    year: 2024,
    tags: ["Next.js", "Prisma", "OAuth"],
    description: {
      es: "Sistema de gestión de suscripciones con arquitectura multi-tenant, facturación y aprovisionamiento de usuarios.",
      en: "Subscription management system with multi-tenant architecture, billing, and user provisioning.",
    },
    url: "https://example-saas.com",
    screenshot: "/projects/project-03.svg",
  },
  {
    id: "04",
    title: "Mobile App Backend",
    year: 2024,
    tags: ["Node.js", "GraphQL", "AWS"],
    description: {
      es: "API GraphQL que sirve a más de 500K usuarios activos diarios con caché, autenticación y distribución geográfica.",
      en: "GraphQL API serving 500K+ daily active users with caching, authentication, and geo-distribution.",
    },
    url: "https://example-api.com",
    screenshot: "/projects/project-04.svg",
  },
  {
    id: "05",
    title: "Design System",
    year: 2023,
    tags: ["React", "TypeScript", "Storybook"],
    description: {
      es: "Librería de componentes y design system usado en más de 20 aplicaciones internas con 100+ componentes.",
      en: "Component library and design system used across 20+ internal applications with 100+ components.",
    },
    url: "https://example-design-system.com",
    screenshot: "/projects/project-05.svg",
  },
  {
    id: "06",
    title: "Video Processing Service",
    year: 2023,
    tags: ["Python", "FFmpeg", "Kubernetes"],
    description: {
      es: "Plataforma distribuida de codificación de video que procesa más de 10M de minutos al mes con 99.9% de uptime.",
      en: "Distributed video encoding platform processing 10M+ minutes per month with 99.9% uptime.",
    },
    url: "https://example-video.com",
    screenshot: "/projects/project-06.svg",
  },
];

export const experience: ExperienceItem[] = [
  {
    id: "01",
    startYear: 2022,
    endYear: null,
    role: "Senior Full Stack Developer",
    company: "TechCorp",
    type: { es: "Tiempo completo", en: "Full time" },
  },
  {
    id: "02",
    startYear: 2020,
    endYear: 2022,
    role: "Full Stack Developer",
    company: "StartupXYZ",
    type: { es: "Contrato", en: "Contract" },
  },
  {
    id: "03",
    startYear: 2018,
    endYear: 2020,
    role: "Web Developer",
    company: "DesignStudio",
    type: { es: "Freelance", en: "Freelance" },
  },
];

export const stack: StackCategory[] = [
  {
    id: "frontend",
    title: "Frontend",
    items: ["React", "Next.js", "TypeScript", "Tailwind", "Framer Motion"],
  },
  {
    id: "backend",
    title: "Backend",
    items: ["Node.js", "NestJS", "GraphQL", "PostgreSQL", "Prisma"],
  },
  {
    id: "infra",
    title: "Infra & Tooling",
    items: ["AWS", "Docker", "CI/CD", "Vercel", "Playwright"],
  },
];

export const social = [
  { label: "GitHub", href: "https://github.com" },
  { label: "LinkedIn", href: "https://linkedin.com" },
  { label: "X / Twitter", href: "https://twitter.com" },
];

export const email = "hola@jorgezuniga.dev";

export const copy = {
  es: {
    nav: {
      work: "Proyectos",
      about: "Sobre mí",
      stack: "Stack",
      experience: "Experiencia",
      contact: "Contacto",
    },
    langLabel: "ES / EN",
    cv: "CV",
    cvLong: "Descargar CV",
    hero: {
      available: "Disponible para nuevos proyectos",
      firstName: "JORGE",
      lastName: "ZUÑIGA",
      accent: "Blanco",
      lede: "Desarrollador full stack. Diseño y construyo productos web completos — de la base de datos al último píxel de la interfaz.",
      stats: [
        { value: "8+", label: "Años" },
        { value: "40+", label: "Proyectos" },
        { value: "99", suffix: "%", label: "Uptime" },
      ],
    },
    work: {
      title: "Proyectos seleccionados",
      hint: "Clic para previsualizar en vivo",
      preview: "Ver preview",
    },
    modal: {
      openFull: "Ver completo",
      escHint: "ESC para cerrar",
      unavailable: "Vista previa no disponible",
      close: "Cerrar",
    },
    about: {
      kicker: "Sobre mí",
      big: "Escribo código que sobrevive al roadmap: sistemas claros, interfaces rápidas y equipos que pueden avanzar sin frenarse.",
      body: "Trabajo de punta a punta: arquitectura, API, base de datos, front-end e infraestructura. Me interesa el detalle de la interacción tanto como la latencia de un query. He colaborado con startups, agencias y equipos de producto en toda LATAM y EE. UU.",
      basedLabel: "Base",
      basedValue: "Costa Rica · GMT-6",
      focusLabel: "Enfoque",
      focusValue: "Product engineering",
    },
    stackTitle: "Stack",
    experienceTitle: "Experiencia",
    now: "Hoy",
    contact: {
      kicker: "Contacto",
      title: "¿Tienes una idea? Construyámosla.",
    },
    footer: {
      copyright: "© 2026 Jorge Zuñiga Blanco",
      builtWith: "Diseñado y construido a mano",
    },
  },
  en: {
    nav: {
      work: "Work",
      about: "About",
      stack: "Stack",
      experience: "Experience",
      contact: "Contact",
    },
    langLabel: "EN / ES",
    cv: "CV",
    cvLong: "Download CV",
    hero: {
      available: "Available for new projects",
      firstName: "JORGE",
      lastName: "ZUÑIGA",
      accent: "Blanco",
      lede: "Full stack developer. I design and build complete web products — from the database up to the last pixel of the interface.",
      stats: [
        { value: "8+", label: "Years" },
        { value: "40+", label: "Shipped" },
        { value: "99", suffix: "%", label: "Uptime" },
      ],
    },
    work: {
      title: "Selected work",
      hint: "Click for a live preview",
      preview: "See preview",
    },
    modal: {
      openFull: "Open full site",
      escHint: "Press ESC to close",
      unavailable: "Preview unavailable",
      close: "Close",
    },
    about: {
      kicker: "About",
      big: "I write code that outlives the roadmap: clear systems, fast interfaces and teams that can keep shipping.",
      body: "I work end to end: architecture, APIs, databases, front-end and infrastructure. I care about interaction detail as much as query latency. I've worked with startups, agencies and product teams across LATAM and the US.",
      basedLabel: "Based",
      basedValue: "Costa Rica · GMT-6",
      focusLabel: "Focus",
      focusValue: "Product engineering",
    },
    stackTitle: "Stack",
    experienceTitle: "Experience",
    now: "Now",
    contact: {
      kicker: "Contact",
      title: "Got an idea? Let's build it.",
    },
    footer: {
      copyright: "© 2026 Jorge Zuñiga Blanco",
      builtWith: "Designed and hand-built",
    },
  },
} as const;
