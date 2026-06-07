import React from 'react'
import { motion } from 'framer-motion'
import { Briefcase, GraduationCap, Code } from 'lucide-react'
import { TIMELINE, TimelineEntry } from '../config/constants'

const iconFor = (type: TimelineEntry['type']) => {
  if (type === 'education') return <GraduationCap size={20} />
  if (type === 'project') return <Code size={20} />
  return <Briefcase size={20} />
}

const AboutSection: React.FC = () => {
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
          Mi trayectoria y mi forma de trabajar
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
            Soy Isaac, estudiante de Desarrollo de Aplicaciones Web (DAW) con un perfil
            full-stack y un fuerte interés por la IA aplicada. Me gusta construir cosas
            reales de principio a fin: desde una red social con Next.js hasta un asistente
            de voz en Python o una herramienta de análisis financiero.
          </p>
          <p className="text-foreground/80 leading-relaxed">
            Soy autodidacta, constante y resolutivo. Aprendo rápido y disfruto entendiendo
            cómo funcionan las cosas por dentro, cuidando tanto el código como la experiencia
            de usuario. Busco prácticas o mi primer empleo para seguir creciendo en equipo.
          </p>
        </motion.div>

        {/* Timeline */}
        <div className="relative">
          <div className="absolute left-8 top-0 bottom-0 w-0.5 bg-gradient-to-b from-accent via-highlight to-accent" />

          <div className="space-y-8">
            {TIMELINE.map((item, index) => (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="relative pl-20"
              >
                <div className="absolute left-6 top-2 w-4 h-4 rounded-full bg-accent border-4 border-background shadow-lg" />

                <div className="glass rounded-xl p-6 hover:bg-white/15 transition-all">
                  <div className="flex items-start gap-4 mb-3">
                    <div className="p-2 rounded-lg bg-accent/20 text-accent">
                      {iconFor(item.type)}
                    </div>
                    <div className="flex-1">
                      <h3 className="text-xl font-bold mb-1">{item.title}</h3>
                      <p className="text-accent font-semibold mb-2">{item.organization}</p>
                      <p className="text-sm text-foreground/60 mb-3">{item.period}</p>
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
