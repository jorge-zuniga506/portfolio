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

export type EducationItem = {
  id: string;
  period: { es: string; en: string };
  title: { es: string; en: string };
  institution: string;
};

export type StackCategory = {
  id: string;
  title: { es: string; en: string };
  items: string[];
};

export const marqueeTokens = [
  "JavaScript",
  "Python",
  "Java",
  "PHP",
  "React",
  "Next.js",
  "Node.js",
  "Django",
  "PostgreSQL",
  "MongoDB",
];

export const projects: Project[] = [
  {
    id: "01",
    title: "FWD Marketplace",
    year: 2025,
    tags: ["Next.js", "TypeScript", "Tailwind"],
    description: {
      es: "Marketplace moderno para servicios digitales con búsqueda avanzada, pagos integrados y panel de vendedores.",
      en: "Modern marketplace for digital services with advanced search, integrated payments, and seller dashboard.",
    },
    url: "https://fwd-marketplace.vercel.app/es",
    screenshot: "/projects/project-01.svg",
  },
  {
    id: "02",
    title: "Full Stack Demo",
    year: 2025,
    tags: ["Next.js", "Prisma", "PostgreSQL", "Auth"],
    description: {
      es: "Aplicación full stack completa con autenticación, base de datos, API y frontend en una sola codebase.",
      en: "Complete full stack application with authentication, database, API, and frontend in a single codebase.",
    },
    url: "https://fullstackdemo-five.vercel.app",
    screenshot: "/projects/project-02.svg",
  },
  {
    id: "03",
    title: "Analytics Dashboard",
    year: 2025,
    tags: ["React", "D3.js", "WebSocket"],
    description: {
      es: "Plataforma de visualización en tiempo real con más de 50 gráficos personalizables y streaming de datos en vivo.",
      en: "Real-time analytics platform with 50+ customizable charts and live data streaming.",
    },
    url: "https://example-analytics.com",
    screenshot: "/projects/project-03.svg",
  },
  {
    id: "04",
    title: "SaaS Management Tool",
    year: 2024,
    tags: ["Next.js", "Prisma", "OAuth"],
    description: {
      es: "Sistema de gestión de suscripciones con arquitectura multi-tenant, facturación y aprovisionamiento de usuarios.",
      en: "Subscription management system with multi-tenant architecture, billing, and user provisioning.",
    },
    url: "https://example-saas.com",
    screenshot: "/projects/project-04.svg",
  },
  {
    id: "05",
    title: "Mobile App Backend",
    year: 2024,
    tags: ["Node.js", "GraphQL", "AWS"],
    description: {
      es: "API GraphQL que sirve a más de 500K usuarios activos diarios con caché, autenticación y distribución geográfica.",
      en: "GraphQL API serving 500K+ daily active users with caching, authentication, and geo-distribution.",
    },
    url: "https://example-api.com",
    screenshot: "/projects/project-05.svg",
  },
  {
    id: "06",
    title: "Design System",
    year: 2023,
    tags: ["React", "TypeScript", "Storybook"],
    description: {
      es: "Librería de componentes y design system usado en más de 20 aplicaciones internas con 100+ componentes.",
      en: "Component library and design system used across 20+ internal applications with 100+ components.",
    },
    url: "https://example-design-system.com",
    screenshot: "/projects/project-06.svg",
  },
  {
    id: "07",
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
    startYear: 2026,
    endYear: null,
    role: "Full-Stack Developer",
    company: "FWD Talent / FWD Marketplace",
    type: { es: "En curso", en: "Ongoing" },
  },
  {
    id: "02",
    startYear: 2026,
    endYear: 2026,
    role: "Full-Stack Developer",
    company: "Raíces del Golfo",
    type: { es: "Marzo 2026", en: "March 2026" },
  },
  {
    id: "03",
    startYear: 2026,
    endYear: 2026,
    role: "Backend Developer",
    company: "DocScan Finance CR",
    type: { es: "Mayo 2026", en: "May 2026" },
  },
  {
    id: "04",
    startYear: 2026,
    endYear: 2026,
    role: "Full-Stack Developer",
    company: "Explorador de Ecosistemas de Startups",
    type: { es: "Mayo 2026", en: "May 2026" },
  },
];

export const education: EducationItem[] = [
  {
    id: "01",
    period: { es: "Ene 2026 – Jun 2026", en: "Jan 2026 – Jun 2026" },
    title: { es: "Técnico Full-Stack", en: "Full-Stack Technician" },
    institution: "Forward Costa Rica",
  },
  {
    id: "02",
    period: { es: "2025", en: "2025" },
    title: { es: "Bachillerato en Educación Media", en: "High School Diploma" },
    institution: "Costa Rica",
  },
  {
    id: "03",
    period: { es: "Abril 2026", en: "April 2026" },
    title: { es: "Claude Certified Architect", en: "Claude Certified Architect" },
    institution: "Diseño de producción con Sistema de Multi-Agent, MCP y herramientas",
  },
];

export const stack: StackCategory[] = [
  {
    id: "languages",
    title: { es: "Lenguajes", en: "Languages" },
    items: ["JavaScript", "Python", "Java", "PHP"],
  },
  {
    id: "frontend",
    title: { es: "Frontend", en: "Frontend" },
    items: ["React", "Next.js", "HTML5", "CSS3"],
  },
  {
    id: "backend",
    title: { es: "Backend", en: "Backend" },
    items: ["Node.js", "Django", "CakePHP", "APIs REST", "Autenticación"],
  },
  {
    id: "database",
    title: { es: "Bases de Datos", en: "Databases" },
    items: ["PostgreSQL", "MySQL", "MongoDB", "Oracle DB"],
  },
  {
    id: "tools",
    title: { es: "Herramientas", en: "Tools" },
    items: ["Git", "GitHub", "Metodologías Ágiles", "Desarrollo con IA"],
  },
];

export const social = [
  { label: "GitHub", href: "https://github.com/jorge-zuniga506" },
  { label: "LinkedIn", href: "https://www.linkedin.com/in/jorge-luis-z" },
];

export const email = "jorgeluiszb2@gmail.com";
export const phone = "+506 7292-2828";
export const phoneHref = "+50672922828";

export const copy = {
  es: {
    nav: {
      work: "Proyectos",
      about: "Sobre mí",
      stack: "Stack",
      experience: "Experiencia",
      education: "Educación",
      contact: "Contacto",
    },
    langLabel: "ES / EN",
    cv: "CV",
    cvLong: "Descargar CV",
    brandRole: "Desarrollador Full-Stack",
    hero: {
      available: "Disponible para nuevos proyectos",
      firstName: "JORGE LUIS",
      lastName: "ZUÑIGA",
      accent: "Blanco",
      lede: "Desarrollador full stack. Diseño y construyo productos web completos — de la base de datos al último píxel de la interfaz.",
      stats: [
        { value: "4", label: "Proyectos" },
        { value: "5+", label: "Tecnologías" },
        { value: "2026", label: "Cert. Claude" },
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
      loading: "Cargando preview…",
      close: "Cerrar",
    },
    about: {
      kicker: "Sobre mí",
      big: "Escribo código que resuelve problemas reales: interfaces claras, backends sólidos y automatizaciones que ahorran tiempo.",
      body: "Soy desarrollador Full-Stack con experiencia práctica construyendo plataformas web escalables y automatizando procesos. Trabajo de punta a punta — JavaScript, Python, Java y PHP en el backend; React y Next.js en el frontend — con bases de datos relacionales y no relacionales como PostgreSQL, MySQL, MongoDB y Oracle DB. Formado en Forward Costa Rica y certificado como Claude Certified Architect.",
      basedLabel: "Base",
      basedValue: "San José, Costa Rica · GMT-6",
      focusLabel: "Enfoque",
      focusValue: "Desarrollo Full-Stack",
    },
    stackTitle: "Stack",
    experienceTitle: "Experiencia",
    educationTitle: "Educación",
    now: "Hoy",
    contact: {
      kicker: "Contacto",
      title: "¿Tienes una idea? Construyámosla.",
      phoneLabel: "Teléfono",
    },
    footer: {
      copyright: "© 2026 Jorge Luis Zuñiga Blanco",
      builtWith: "Diseñado y construido a mano",
    },
  },
  en: {
    nav: {
      work: "Work",
      about: "About",
      stack: "Stack",
      experience: "Experience",
      education: "Education",
      contact: "Contact",
    },
    langLabel: "EN / ES",
    cv: "CV",
    cvLong: "Download CV",
    brandRole: "Full-Stack Developer",
    hero: {
      available: "Available for new projects",
      firstName: "JORGE LUIS",
      lastName: "ZUÑIGA",
      accent: "Blanco",
      lede: "Full stack developer. I design and build complete web products — from the database up to the last pixel of the interface.",
      stats: [
        { value: "4", label: "Projects" },
        { value: "5+", label: "Technologies" },
        { value: "2026", label: "Claude Cert." },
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
      loading: "Loading preview…",
      close: "Close",
    },
    about: {
      kicker: "About",
      big: "I write code that solves real problems: clear interfaces, solid backends, and automations that save time.",
      body: "I'm a Full-Stack Developer with hands-on experience building scalable web platforms and automating processes. I work end to end — JavaScript, Python, Java and PHP on the backend; React and Next.js on the frontend — with relational and non-relational databases like PostgreSQL, MySQL, MongoDB and Oracle DB. Trained at Forward Costa Rica and certified as a Claude Certified Architect.",
      basedLabel: "Based",
      basedValue: "San José, Costa Rica · GMT-6",
      focusLabel: "Focus",
      focusValue: "Full-Stack Development",
    },
    stackTitle: "Stack",
    experienceTitle: "Experience",
    educationTitle: "Education",
    now: "Now",
    contact: {
      kicker: "Contact",
      title: "Got an idea? Let's build it.",
      phoneLabel: "Phone",
    },
    footer: {
      copyright: "© 2026 Jorge Luis Zuñiga Blanco",
      builtWith: "Designed and hand-built",
    },
  },
} as const;
