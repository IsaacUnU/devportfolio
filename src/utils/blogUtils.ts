import { BlogPost } from '../models/BlogPost'

/**
 * Obtiene todos los posts del blog
 * En producción, esto podría leer de una API o archivos estáticos
 */
export const getBlogPosts = (): BlogPost[] => {
  // Por ahora retornamos posts de ejemplo
  // En producción, podrías leer archivos markdown desde src/content/blog
  return [
    {
      slug: 'introduccion-react-2025',
      title: 'Introducción a React 2025',
      excerpt: 'Una guía completa sobre las nuevas características de React y cómo aprovecharlas en tus proyectos.',
      date: '2025-01-15',
      readTime: '5 min',
      content: `# Introducción a React 2025

React sigue evolucionando y en 2025 trae nuevas características emocionantes.

## Nuevas Características

### Server Components
Los Server Components permiten renderizar componentes directamente en el servidor, mejorando el rendimiento.

\`\`\`tsx
async function ServerComponent() {
  const data = await fetch('https://api.example.com/data')
  return <div>{data}</div>
}
\`\`\`

### Mejoras en el Compilador
El nuevo compilador de React optimiza automáticamente el código, reduciendo el tamaño del bundle.

## Conclusión
React 2025 trae mejoras significativas en rendimiento y experiencia de desarrollo.`,
    },
    {
      slug: 'typescript-mejores-practicas',
      title: 'TypeScript: Mejores Prácticas',
      excerpt: 'Aprende las mejores prácticas para escribir código TypeScript limpio y mantenible.',
      date: '2025-01-10',
      readTime: '8 min',
      content: `# TypeScript: Mejores Prácticas

TypeScript es una herramienta poderosa para escribir código JavaScript más seguro.

## Tipado Estricto

Siempre usa el modo estricto en tu tsconfig.json:

\`\`\`json
{
  "compilerOptions": {
    "strict": true
  }
}
\`\`\`

## Interfaces vs Types

Usa interfaces para objetos y types para uniones y tipos más complejos.

\`\`\`ts
interface User {
  name: string
  email: string
}

type Status = 'active' | 'inactive'
\`\`\`

## Conclusión
Seguir estas prácticas te ayudará a escribir código más robusto y mantenible.`,
    },
  ]
}

/**
 * Obtiene un post específico por su slug
 */
export const getBlogPost = (slug: string): BlogPost | null => {
  const posts = getBlogPosts()
  return posts.find((post) => post.slug === slug) || null
}
