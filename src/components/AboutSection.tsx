import React from 'react'
import { motion } from 'framer-motion'
import { Briefcase, GraduationCap, Code } from 'lucide-react'

interface TimelineItem {
  id: string
  type: 'work' | 'education' | 'project'
  title: string
  organization: string
  period: string
  description: string
  icon: React.ReactNode
}

const AboutSection: React.FC = () => {
  const timelineItems: TimelineItem[] = [
    {
      id: '1',
      type: 'work',
      title: 'Desarrollador Full Stack',
      organization: 'Empresa Tech',
      period: '2023 - Presente',
      description: 'Desarrollo de aplicaciones web escalables usando React, Node.js y arquitecturas cloud.',
      icon: <Briefcase size={20} />,
    },
    {
      id: '2',
      type: 'work',
      title: 'Desarrollador Frontend',
      organization: 'Startup Innovadora',
      period: '2021 - 2023',
      description: 'Creación de interfaces de usuario modernas y responsivas con React y TypeScript.',
      icon: <Code size={20} />,
    },
    {
      id: '3',
      type: 'education',
      title: 'Ingeniería en Sistemas',
      organization: 'Universidad',
      period: '2017 - 2021',
      description: 'Especialización en desarrollo de software y arquitecturas distribuidas.',
      icon: <GraduationCap size={20} />,
    },
  ]

  return (
    <section id="about" className="py-20 container mx-auto px-4">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="text-center mb-12"
      >
        <h2 className="text-4xl md:text-5xl font-bold mb-4">
          <span className="text-gradient">Sobre Mí</span>
        </h2>
        <p className="text-foreground/70 text-lg max-w-2xl mx-auto">
          Mi trayectoria profesional y pasión por el desarrollo web
        </p>
      </motion.div>

      <div className="max-w-3xl mx-auto">
        {/* Bio */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="glass rounded-xl p-8 mb-12"
        >
          <p className="text-foreground/80 leading-relaxed mb-4">
            Soy un desarrollador apasionado por crear soluciones web que combinan
            diseño elegante con funcionalidad robusta. Me especializo en el desarrollo
            full stack, con un enfoque particular en React, TypeScript y arquitecturas escalables.
          </p>
          <p className="text-foreground/80 leading-relaxed">
            Cuando no estoy codificando, disfruto explorando nuevas tecnologías,
            contribuyendo a proyectos open source y compartiendo conocimiento
            a través de mi blog técnico.
          </p>
        </motion.div>

        {/* Timeline */}
        <div className="relative">
          {/* Timeline Line */}
          <div className="absolute left-8 top-0 bottom-0 w-0.5 bg-gradient-to-b from-accent via-highlight to-accent" />

          {/* Timeline Items */}
          <div className="space-y-8">
            {timelineItems.map((item, index) => (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="relative pl-20"
              >
                {/* Timeline Dot */}
                <div className="absolute left-6 top-2 w-4 h-4 rounded-full bg-accent border-4 border-background shadow-lg" />

                {/* Content Card */}
                <div className="glass rounded-xl p-6 hover:bg-white/15 transition-all">
                  <div className="flex items-start gap-4 mb-3">
                    <div className="p-2 rounded-lg bg-accent/20 text-accent">
                      {item.icon}
                    </div>
                    <div className="flex-1">
                      <h3 className="text-xl font-bold mb-1">{item.title}</h3>
                      <p className="text-accent font-semibold mb-2">
                        {item.organization}
                      </p>
                      <p className="text-sm text-foreground/60 mb-3">
                        {item.period}
                      </p>
                      <p className="text-foreground/70">{item.description}</p>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

export default AboutSection
