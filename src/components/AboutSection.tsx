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
    <section id="about" className="border-b-[3px] border-ink">
      <div className="container mx-auto px-4 py-16 md:py-20">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-10"
        >
          <div className="font-bold uppercase tracking-[0.2em] text-sm text-coral mb-2">
            // Sobre mí
          </div>
          <h2 className="font-display uppercase text-4xl md:text-6xl leading-none">
            Trayectoria
          </h2>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-6">
          {/* Bio */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="border-[3px] border-ink shadow-brutal bg-ink text-paper p-8 flex flex-col"
          >
            <p className="font-medium leading-relaxed mb-4">
              Soy Isaac, estudiante de Desarrollo de Aplicaciones Web (DAW) con perfil
              full-stack y un fuerte interés por la IA aplicada. Me gusta construir cosas
              reales de principio a fin: desde una red social con Next.js hasta un asistente
              de voz en Python.
            </p>
            <p className="font-medium leading-relaxed text-paper/80">
              Autodidacta, constante y resolutivo. Aprendo rápido y cuido tanto el código
              como la experiencia de usuario. Busco prácticas o mi primer empleo para seguir
              creciendo en equipo.
            </p>

            <div className="grid grid-cols-3 gap-3 mt-auto pt-8">
              {[
                { n: '6+', l: 'Proyectos' },
                { n: '15+', l: 'Tecnologías' },
                { n: 'DAW', l: '2º curso 26/27' },
              ].map((s) => (
                <div key={s.l} className="border-2 border-paper/30 p-3 text-center">
                  <div className="font-display text-2xl text-accent leading-none">{s.n}</div>
                  <div className="text-[11px] font-bold uppercase text-paper/70 mt-1">
                    {s.l}
                  </div>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Timeline */}
          <div className="flex flex-col gap-6">
            {TIMELINE.map((item, index) => (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.08 }}
                className="brutal-card p-5 flex gap-4"
              >
                <div className="shrink-0 w-11 h-11 brutal-border bg-accent flex items-center justify-center">
                  {iconFor(item.type)}
                </div>
                <div>
                  <h3 className="font-display uppercase text-base leading-tight">
                    {item.title}
                  </h3>
                  <p className="font-bold text-coral text-sm">{item.organization}</p>
                  <p className="text-xs font-bold uppercase text-ink/50 mb-2">
                    {item.period}
                  </p>
                  <p className="text-sm font-medium">{item.description}</p>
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
