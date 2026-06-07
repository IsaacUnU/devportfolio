import React from 'react'
import { motion } from 'framer-motion'
import { ArrowRight } from 'lucide-react'
import { SITE_CONFIG, SOCIAL_LINKS } from '../config/constants'

interface HeroProps {
  onScrollDown: () => void
}

const Hero: React.FC<HeroProps> = ({ onScrollDown }) => {
  return (
    <section className="border-b-[3px] border-ink">
      <div className="container mx-auto px-4 py-16 md:py-24">
        <motion.span
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="inline-block bg-ink text-accent font-bold uppercase tracking-wide text-xs md:text-sm px-3 py-1.5"
        >
          {SITE_CONFIG.location} · Disponible para prácticas
        </motion.span>

        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.05 }}
          className="font-display uppercase leading-[0.9] tracking-tight mt-5 mb-3
                     text-[clamp(3rem,11vw,8rem)]"
        >
          Isaac <span className="bg-accent px-2">López</span>{' '}
          <span className="text-stroke">Tur</span>
        </motion.h1>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.15 }}
          className="text-xl md:text-3xl font-bold uppercase"
        >
          Desarrollador <span className="bg-coral text-cloud px-2">Full-Stack</span> &amp; IA
        </motion.div>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.25 }}
          className="max-w-xl text-base md:text-lg font-medium mt-6 mb-8"
        >
          Construyo aplicaciones web full-stack con React y Next.js y exploro la IA
          aplicada con Python y modelos de lenguaje. Estudiante de DAW buscando
          prácticas o mi primer empleo como desarrollador.
        </motion.p>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.35 }}
          className="flex flex-wrap gap-4"
        >
          <a
            href="#projects"
            className="font-bold uppercase text-sm px-6 py-4 bg-accent brutal-border shadow-brutal
                       hover:translate-x-[5px] hover:translate-y-[5px] hover:shadow-none transition-all
                       flex items-center gap-2"
          >
            Ver proyectos <ArrowRight size={18} />
          </a>
          <a
            href={SOCIAL_LINKS.email}
            className="font-bold uppercase text-sm px-6 py-4 bg-paper brutal-border shadow-brutal
                       hover:translate-x-[5px] hover:translate-y-[5px] hover:shadow-none transition-all"
          >
            Contacto
          </a>
          <a
            href={SOCIAL_LINKS.github}
            target="_blank"
            rel="noopener noreferrer"
            className="font-bold uppercase text-sm px-6 py-4 bg-ink text-accent brutal-border shadow-brutal
                       hover:translate-x-[5px] hover:translate-y-[5px] hover:shadow-none transition-all"
          >
            GitHub
          </a>
        </motion.div>

        <button
          onClick={onScrollDown}
          className="mt-12 text-xs font-bold uppercase tracking-widest text-ink/50 hover:text-ink"
        >
          ↓ Scroll
        </button>
      </div>
    </section>
  )
}

export default Hero
