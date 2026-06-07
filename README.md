# DevPortfolio 2025

Portfolio web moderno para desarrolladores construido con React, TypeScript y Tailwind CSS.

## 🚀 Características

- ✨ **Hero Section** con animación typewriter
- 🎨 **Glassmorphism** effects en cards de proyectos
- 📅 **Timeline vertical** en la sección About
- 📝 **Blog integrado** con soporte para Markdown
- 🌓 **Modo oscuro/claro** con persistencia en localStorage
- 🔗 **Integración GitHub API** para mostrar repositorios
- 📱 **Diseño responsive** mobile-first
- ⚡ **Animaciones suaves** con Framer Motion
- 🎯 **Smooth scroll** entre secciones

## 🛠️ Stack Tecnológico

- **React 18** - Framework UI
- **TypeScript** - Tipado estático
- **Tailwind CSS** - Estilos utility-first
- **Framer Motion** - Animaciones
- **React Router** - Navegación
- **React Markdown** - Renderizado de Markdown
- **Vite** - Build tool

## 📦 Instalación

```bash
# Instalar dependencias
npm install

# Ejecutar en desarrollo
npm run dev

# Build para producción
npm run build

# Preview del build
npm run preview
```

## ⚙️ Configuración

### GitHub API

Para mostrar tus repositorios de GitHub, edita el archivo `src/hooks/useGitHubRepos.ts` y cambia el valor por defecto de `username`:

```typescript
export const useGitHubRepos = (
  username: string = 'tu-usuario-github', // Cambia esto
  limit: number = 6
)
```

### Links Sociales

Edita `src/components/Footer.tsx` para actualizar tus enlaces sociales.

### Blog Posts

Los posts del blog se gestionan en `src/utils/blogUtils.ts`. En producción, puedes:

1. Leer archivos Markdown desde `src/content/blog/`
2. Integrar con un CMS headless
3. Usar una API REST

## 📁 Estructura del Proyecto

```
src/
├── components/       # Componentes reutilizables
├── pages/           # Páginas de la aplicación
├── contexts/        # Context providers (Theme)
├── hooks/           # Custom hooks
├── services/        # Servicios API
├── models/          # TypeScript interfaces
├── utils/           # Utilidades y helpers
└── assets/          # Imágenes y recursos estáticos
```

## 🎨 Personalización

### Colores

Los colores se definen en `tailwind.config.js`:

```javascript
colors: {
  background: '#0a0a0a',
  foreground: '#ffffff',
  accent: '#6366f1',
  highlight: '#22d3ee',
}
```

### Contenido

- **Hero**: `src/components/Hero.tsx`
- **Proyectos**: `src/components/ProjectsSection.tsx`
- **About**: `src/components/AboutSection.tsx`
- **Blog**: `src/pages/Blog.tsx`

## 📝 Licencia

MIT
