import React from 'react'
import { motion } from 'framer-motion'
import ProjectCard from './ProjectCard'
import { useGitHubRepos } from '../hooks/useGitHubRepos'
import { Project } from '../models/Project'

const ProjectsSection: React.FC = () => {
  const { repos, loading } = useGitHubRepos()

  // Proyectos estáticos de ejemplo (puedes combinarlos con los de GitHub)
  const staticProjects: Project[] = [
    {
      id: '1',
      title: 'E-commerce Platform',
      description: 'Plataforma completa de comercio electrónico con carrito de compras, pagos y panel de administración.',
      techStack: ['React', 'TypeScript', 'Node.js', 'PostgreSQL'],
      liveUrl: 'https://example.com',
      githubUrl: 'https://github.com',
      image: null,
    },
    {
      id: '2',
      title: 'Task Management App',
      description: 'Aplicación de gestión de tareas con drag & drop, filtros avanzados y sincronización en tiempo real.',
      techStack: ['React', 'Tailwind', 'Firebase'],
      liveUrl: 'https://example.com',
      githubUrl: 'https://github.com',
      image: null,
    },
  ]

  // Combinar proyectos estáticos con repos de GitHub
  const allProjects: Project[] = [
    ...staticProjects,
    ...repos.map((repo) => ({
      id: repo.id.toString(),
      title: repo.name,
      description: repo.description || 'Proyecto de código abierto',
      techStack: repo.topics || [],
      liveUrl: repo.homepage || null,
      githubUrl: repo.html_url,
      image: null,
    })),
  ]

  return (
    <section id="projects" className="py-20 container mx-auto px-4">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="text-center mb-12"
      >
        <h2 className="text-4xl md:text-5xl font-bold mb-4">
          <span className="text-gradient">Proyectos</span>
        </h2>
        <p className="text-foreground/70 text-lg max-w-2xl mx-auto">
          Una selección de mis proyectos más recientes y destacados
        </p>
      </motion.div>

      {loading ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {[...Array(6)].map((_, i) => (
            <div
              key={i}
              className="glass rounded-xl p-6 h-64 animate-pulse"
            />
          ))}
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {allProjects.map((project, index) => (
            <ProjectCard key={project.id} project={project} index={index} />
          ))}
        </div>
      )}
    </section>
  )
}

export default ProjectsSection
