import React from 'react'
import { motion } from 'framer-motion'
import { ExternalLink, Github } from 'lucide-react'
import { Project } from '../models/Project'

interface ProjectCardProps {
  project: Project
  index: number
}

const ProjectCard: React.FC<ProjectCardProps> = ({ project, index }) => {
  const num = String(index + 1).padStart(2, '0')

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.06 }}
      className="group brutal-card p-6 flex flex-col transition-all
                 hover:shadow-brutal-lg hover:-translate-x-1 hover:-translate-y-1"
    >
      <div className="font-display text-xs mb-2 text-ink/70">
        {num} / {project.title.toUpperCase()}
      </div>
      <h3 className="font-display text-2xl uppercase mb-3 leading-tight">
        {project.title}
      </h3>
      <p className="font-medium text-sm mb-4 flex-grow">{project.description}</p>

      <div className="flex flex-wrap gap-2 mb-4">
        {project.techStack.map((tech) => (
          <span
            key={tech}
            className="text-[11px] font-bold uppercase border-2 border-ink px-2 py-0.5"
          >
            {tech}
          </span>
        ))}
      </div>

      <div className="flex items-center gap-4 mt-auto pt-2 border-t-2 border-ink/15">
        {project.githubUrl && (
          <a
            href={project.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-1.5 text-sm font-bold uppercase hover:text-coral"
          >
            <Github size={16} /> Código
          </a>
        )}
        {project.liveUrl && (
          <a
            href={project.liveUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-1.5 text-sm font-bold uppercase hover:text-coral"
          >
            <ExternalLink size={16} /> Demo
          </a>
        )}
        {!project.githubUrl && !project.liveUrl && (
          <span className="text-sm font-bold uppercase text-ink/40">Privado</span>
        )}
      </div>
    </motion.div>
  )
}

export default ProjectCard
