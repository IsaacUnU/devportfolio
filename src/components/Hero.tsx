import React, { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { ArrowDown, Github, Mail } from 'lucide-react'
import { SITE_CONFIG, SOCIAL_LINKS } from '../config/constants'

interface HeroProps {
  onScrollDown: () => void
}

const Hero: React.FC<HeroProps> = ({ onScrollDown }) => {
  const roles = SITE_CONFIG.roles
  const [displayedText, setDisplayedText] = useState('')
  const [roleIndex, setRoleIndex] = useState(0)
  const [deleting, setDeleting] = useState(false)

  // Efecto máquina de escribir que rota entre varios roles
  useEffect(() => {
    const current = roles[roleIndex]
    const speed = deleting ? 40 : 90

    const timeout = setTimeout(() => {
      if (!deleting) {
        setDisplayedText(current.slice(0, displayedText.length + 1))
        if (displayedText.length + 1 === current.length) {
          setTimeout(() => setDeleting(true), 1400)
        }
      } else {
        setDisplayedText(current.slice(0, displayedText.length - 1))
        if (displayedText.length === 0) {
          setDeleting(false)
          setRoleIndex((i) => (i + 1) % roles.length)
        }
      }
    }, speed)

    return () => clearTimeout(timeout)
  }, [displayedText, deleting, roleIndex, roles])

  return (
    <section className="min-h-screen flex items-center justify-center relative overflow-hidden pt-20">
      {/* Background Effects */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-accent/20 rounded-full blur-3xl animate-pulse" />
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-highlight/20 rounded-full blur-3xl animate-pulse" />
      </div>

      <div className="container mx-auto px-4 text-center relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <motion.span
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="inline-block mb-4 px-4 py-1.5 rounded-full glass text-sm text-foreground/70"
          >
            📍 {SITE_CONFIG.location}
          </motion.span>

          <h1 className="text-5xl md:text-7xl font-bold mb-6">
            <span className="text-foreground">Hola, soy </span>
            <span className="text-gradient">Isaac López</span>
          </h1>

          <div className="h-12 md:h-16 flex items-center justify-center mb-8">
            <h2 className="text-2xl md:text-4xl font-semibold text-foreground/90">
              {displayedText}
              <span className="animate-pulse text-accent">|</span>
            </h2>
          </div>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.8, duration: 0.6 }}
            className="text-lg md:text-xl text-foreground/70 max-w-2xl mx-auto mb-12"
          >
            Construyo aplicaciones web full-stack con React y Next.js, y exploro la
            IA aplicada con Python y modelos de lenguaje. Estudiante de DAW en busca
            de prácticas o primer empleo como desarrollador.
          </motion.p>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.1, duration: 0.6 }}
            className="flex flex-col sm:flex-row gap-4 justify-center items-center"
          >
            <a
              href="#projects"
              className="px-8 py-4 bg-accent text-white rounded-lg font-semibold hover:bg-accent/90 transition-all hover:scale-105"
            >
              Ver Proyectos
            </a>
            <a
              href={SOCIAL_LINKS.email}
              className="px-8 py-4 glass rounded-lg font-semibold hover:bg-white/20 transition-all flex items-center gap-2"
            >
              <Mail size={18} /> Contacto
            </a>
            <a
              href={SOCIAL_LINKS.github}
              target="_blank"
              rel="noopener noreferrer"
              className="px-8 py-4 glass rounded-lg font-semibold hover:bg-white/20 transition-all flex items-center gap-2"
            >
              <Github size={18} /> GitHub
            </a>
          </motion.div>
        </motion.div>

        {/* Scroll Indicator */}
        <motion.button
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.6, duration: 0.6 }}
          onClick={onScrollDown}
          className="absolute bottom-10 left-1/2 transform -translate-x-1/2 animate-bounce"
          aria-label="Scroll down"
        >
          <ArrowDown size={24} className="text-foreground/60" />
        </motion.button>
      </div>
    </section>
  )
}

export default Hero
