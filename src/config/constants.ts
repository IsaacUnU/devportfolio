/**
 * Configuración y constantes de la aplicación
 */

import { Project } from '../models/Project'

// GitHub Configuration
export const GITHUB_USERNAME = 'IsaacUnU'
export const GITHUB_REPOS_LIMIT = 6

// Social Links
export const SOCIAL_LINKS = {
  github: 'https://github.com/IsaacUnU',
  email: 'mailto:lopezturisaac4@gmail.com',
  linkedin: '', // pendiente
}

// Site Configuration
export const SITE_CONFIG = {
  title: 'Isaac López Tur · Desarrollador Full-Stack & IA',
  description: 'Portfolio de Isaac López Tur, desarrollador full-stack y entusiasta de la IA.',
  author: 'Isaac López Tur',
  email: 'lopezturisaac4@gmail.com',
  location: 'Pedreguer, Alicante (España)',
  roles: ['Desarrollador Full-Stack', 'Entusiasta de la IA', 'Estudiante de DAW'],
}

// Skills agrupadas por categoría
export interface SkillGroup {
  category: string
  skills: string[]
}

export const SKILLS: SkillGroup[] = [
  { category: 'Lenguajes', skills: ['TypeScript', 'JavaScript', 'Python', 'Java'] },
  { category: 'Frontend', skills: ['React', 'Next.js', 'Angular', 'Tailwind CSS', 'Framer Motion'] },
  { category: 'Backend & DB', skills: ['Node.js', 'Prisma', 'PostgreSQL', 'Supabase', 'Firebase'] },
  { category: 'IA & Automatización', skills: ['APIs LLM (Claude, Gemini)', 'Streamlit', 'Prompting', 'Automatización'] },
  { category: 'Móvil & Tooling', skills: ['Ionic', 'Capacitor', 'Git', 'Playwright', 'Vite'] },
]

// Proyectos destacados (curados a mano)
export const FEATURED_PROJECTS: Project[] = [
  {
    id: 'devora',
    title: 'Devora',
    description:
      'Red social full-stack para desarrolladores: feed, clips de vídeo, mensajería en tiempo real, grupos y tablón de empleo. Incluye tests E2E y unitarios.',
    techStack: ['Next.js 14', 'Prisma', 'PostgreSQL', 'Supabase', 'NextAuth', 'Playwright'],
    liveUrl: null,
    githubUrl: 'https://github.com/IsaacUnU/devcircle',
    image: null,
  },
  {
    id: 'kira',
    title: 'Kira — Asistente de voz',
    description:
      'Asistente personal de escritorio local-first para Windows: parser de comandos, memoria persistente, wake word y cerebro conversacional con Gemini. +35 tests.',
    techStack: ['Python', 'Gemini', 'Voz / VAD', 'OpenRouter'],
    liveUrl: null,
    githubUrl: 'https://github.com/IsaacUnU/kira-assistant',
    image: null,
  },
  {
    id: 'inversionia',
    title: 'InversionIA',
    description:
      'Herramienta de análisis de inversiones value investing: valor intrínseco con DCF, screener del S&P 500, gestión de carteras y señales de compra/venta.',
    techStack: ['Python', 'Streamlit', 'yfinance', 'pandas'],
    liveUrl: null,
    githubUrl: 'https://github.com/IsaacUnU/inversion-ia',
    image: null,
  },
  {
    id: 'saaspilot',
    title: 'SaaSPilot',
    description:
      'Plataforma de reviews y comparativas de herramientas SaaS, con arquitectura SEO programática y modelo de monetización orientado a tráfico de alta intención.',
    techStack: ['Next.js', 'TypeScript', 'SEO', 'Tailwind'],
    liveUrl: null,
    githubUrl: 'https://github.com/IsaacUnU/saaspilot',
    image: null,
  },
  {
    id: 'elune',
    title: 'Elune Connections (colaboración)',
    description:
      'App móvil multiplataforma con panel de administración y backend propio, preparada para publicación en Google Play. Colaboración en el equipo de desarrollo.',
    techStack: ['Ionic 7', 'Angular 17', 'Capacitor 8'],
    liveUrl: null,
    githubUrl: null,
    image: null,
  },
  {
    id: 'prod-genie',
    title: 'Prod Genie Suite',
    description:
      'Suite de productividad construida con React y un sistema de componentes accesibles basado en Radix UI / shadcn.',
    techStack: ['React', 'TypeScript', 'shadcn/ui', 'Vite'],
    liveUrl: null,
    githubUrl: 'https://github.com/IsaacUnU/prod-genie-suite',
    image: null,
  },
]

// Trayectoria (más reciente primero)
export interface TimelineEntry {
  id: string
  type: 'work' | 'education' | 'project'
  title: string
  organization: string
  period: string
  description: string
}

export const TIMELINE: TimelineEntry[] = [
  {
    id: '1',
    type: 'project',
    title: 'Colaborador de desarrollo',
    organization: 'Elune Connections',
    period: '2025 — Actualidad',
    description:
      'Apoyo en el desarrollo de una app móvil real (Ionic + Angular + Capacitor) junto al equipo fundador: funcionalidades, incidencias y preparación para Google Play.',
  },
  {
    id: '2',
    type: 'work',
    title: 'Instalador de fibra óptica',
    organization: 'FoxTelecom',
    period: '2024 · 3 meses',
    description:
      'Instalación y configuración de redes de fibra en domicilios, trato directo con cliente y resolución de incidencias técnicas.',
  },
  {
    id: '3',
    type: 'education',
    title: 'CFGS Desarrollo de Aplicaciones Web (DAW)',
    organization: 'IES La Mar — Jávea',
    period: '2025 — 2027',
    description:
      '1er curso completado, 2º curso desde septiembre de 2026. Programación, bases de datos y desarrollo web cliente/servidor.',
  },
]
