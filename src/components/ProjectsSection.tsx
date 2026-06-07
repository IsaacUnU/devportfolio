import React from 'react'
import { motion } from 'framer-motion'
import ProjectCard from './ProjectCard'
import { FEATURED_PROJECTS } from '../config/constants'

const ProjectsSection: React.FC = () => {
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
          Una selección de mis proyectos reales, de aplicaciones full-stack a herramientas de IA
        </p>
      </motion.div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {FEATURED_PROJECTS.map((project, index) => (
          <ProjectCard key={project.id} project={project} index={index} />
        ))}
      </div>

      <div className="text-center mt-12">
        <a
          href="https://github.com/IsaacUnU?tab=repositories"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-block px-6 py-3 glass rounded-lg font-semibold hover:bg-white/20 transition-all"
        >
          Ver todos en GitHub →
        </a>
      </div>
    </section>
  )
}

export default ProjectsSection
