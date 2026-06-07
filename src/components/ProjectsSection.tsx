import React from 'react'
import { motion } from 'framer-motion'
import { ArrowRight } from 'lucide-react'
import ProjectCard from './ProjectCard'
import { FEATURED_PROJECTS } from '../config/constants'

const ProjectsSection: React.FC = () => {
  return (
    <section id="projects" className="border-b-[3px] border-ink">
      <div className="container mx-auto px-4 py-16 md:py-20">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-10"
        >
          <div className="font-bold uppercase tracking-[0.2em] text-sm text-coral mb-2">
            // Portfolio
          </div>
          <h2 className="font-display uppercase text-4xl md:text-6xl leading-none">
            Proyectos
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {FEATURED_PROJECTS.map((project, index) => (
            <ProjectCard key={project.id} project={project} index={index} />
          ))}
        </div>

        <div className="mt-10">
          <a
            href="https://github.com/IsaacUnU?tab=repositories"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 font-bold uppercase text-sm px-6 py-4
                       bg-ink text-accent brutal-border shadow-brutal
                       hover:translate-x-[5px] hover:translate-y-[5px] hover:shadow-none transition-all"
          >
            Ver todos en GitHub <ArrowRight size={18} />
          </a>
        </div>
      </div>
    </section>
  )
}

export default ProjectsSection
