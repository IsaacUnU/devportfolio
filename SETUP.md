# Guía de Configuración - DevPortfolio 2025

## 🚀 Inicio Rápido

1. **Instalar dependencias:**
   ```bash
   npm install
   ```

2. **Configurar tu información personal:**

   - **GitHub Username**: Edita `src/config/constants.ts` y cambia `GITHUB_USERNAME`
   - **Links Sociales**: Actualiza `SOCIAL_LINKS` en el mismo archivo
   - **Información del sitio**: Modifica `SITE_CONFIG` con tus datos

3. **Personalizar contenido:**

   - **Hero Section**: `src/components/Hero.tsx`
   - **Proyectos**: `src/components/ProjectsSection.tsx` (puedes agregar proyectos estáticos)
   - **About/Timeline**: `src/components/AboutSection.tsx`
   - **Footer**: `src/components/Footer.tsx`

4. **Ejecutar en desarrollo:**
   ```bash
   npm run dev
   ```

## 📝 Configuración del Blog

El blog actualmente usa datos estáticos en `src/utils/blogUtils.ts`. Para usar archivos Markdown:

1. Coloca tus archivos `.md` en `src/content/blog/`
2. Cada archivo debe tener frontmatter:
   ```markdown
   ---
   title: Título
   excerpt: Descripción breve
   date: 2025-01-15
   readTime: 5 min
   ---
   
   Contenido...
   ```
3. Modifica `blogUtils.ts` para leer archivos del sistema

## 🎨 Personalización de Colores

Los colores se definen en `tailwind.config.js`:

```javascript
colors: {
  background: '#0a0a0a',    // Fondo oscuro
  foreground: '#ffffff',   // Texto principal
  accent: '#6366f1',        // Color de acento (indigo)
  highlight: '#22d3ee',    // Highlight (cyan)
}
```

## 🔧 Variables de Entorno (Opcional)

Si necesitas variables de entorno, crea un archivo `.env`:

```env
VITE_GITHUB_USERNAME=tu-usuario
VITE_GITHUB_TOKEN=tu-token-opcional
```

Luego úsalas en el código:
```typescript
const username = import.meta.env.VITE_GITHUB_USERNAME
```

## 📦 Build para Producción

```bash
npm run build
```

Los archivos se generarán en la carpeta `dist/`.

## 🌐 Deploy

### Vercel
```bash
npm install -g vercel
vercel
```

### Netlify
1. Conecta tu repositorio
2. Build command: `npm run build`
3. Publish directory: `dist`

### GitHub Pages
1. Instala `gh-pages`: `npm install --save-dev gh-pages`
2. Agrega script: `"deploy": "gh-pages -d dist"`
3. Ejecuta: `npm run deploy`

## ✅ Checklist Pre-Deploy

- [ ] Configurar GitHub username
- [ ] Actualizar links sociales
- [ ] Personalizar contenido (Hero, About, Proyectos)
- [ ] Agregar proyectos reales
- [ ] Crear posts del blog
- [ ] Probar modo oscuro/claro
- [ ] Verificar responsive en móvil
- [ ] Optimizar imágenes
- [ ] Revisar SEO (meta tags)

## 🐛 Troubleshooting

### GitHub API no funciona
- Verifica que el username sea correcto
- Si tienes muchos repos privados, considera usar un token de GitHub

### Estilos no se aplican
- Verifica que Tailwind esté configurado correctamente
- Asegúrate de que `index.css` importe Tailwind

### Animaciones no funcionan
- Verifica que Framer Motion esté instalado
- Revisa la consola por errores

## 📚 Recursos

- [React Docs](https://react.dev)
- [Tailwind CSS](https://tailwindcss.com)
- [Framer Motion](https://www.framer.com/motion/)
- [React Router](https://reactrouter.com)
- [GitHub API](https://docs.github.com/en/rest)
