import React, { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { ArrowDown } from 'lucide-react'

interface HeroProps {
  onScrollDown: () => void
}

const Hero: React.FC<HeroProps> = ({ onScrollDown }) => {
  const [displayedText, setDisplayedText] = useState('')
  const fullText = 'Desarrollador Full Stack'
  const typingSpeed = 100

  useEffect(() => {
    let currentIndex = 0
    const interval = setInterval(() => {
      if (currentIndex < fullText.length) {
        setDisplayedText(fullText.slice(0, currentIndex + 1))
        currentIndex++
      } else {
        clearInterval(interval)
      }
    }, typingSpeed)

    return () => clearInterval(interval)
  }, [])

  return (
    <section className="min-h-screen flex items-center justify-center relative overflow-hidden pt-20">
      {/* Background Effects */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-accent/20 rounded-full blur-3xl" />
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-highlight/20 rounded-full blur-3xl" />
      </div>

      <div className="container mx-auto px-4 text-center relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <h1 className="text-5xl md:text-7xl font-bold mb-6">
            <span className="text-gradient">Hola, soy</span>
            <br />
            <span className="text-foreground">Desarrollador Web</span>
          </h1>

          <div className="h-16 md:h-20 flex items-center justify-center mb-8">
            <h2 className="text-3xl md:text-5xl font-semibold">
              {displayedText}
              <span className="animate-pulse">|</span>
            </h2>
          </div>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1, duration: 0.6 }}
            className="text-lg md:text-xl text-foreground/70 max-w-2xl mx-auto mb-12"
          >
            Creo experiencias web modernas y funcionales usando las últimas tecnologías.
            Especializado en React, TypeScript y arquitecturas escalables.
          </motion.p>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.5, duration: 0.6 }}
            className="flex flex-col sm:flex-row gap-4 justify-center"
          >
            <a
              href="#projects"
              className="px-8 py-4 bg-accent text-white rounded-lg font-semibold hover:bg-accent/90 transition-all hover:scale-105"
            >
              Ver Proyectos
            </a>
            <a
              href="#about"
              className="px-8 py-4 glass rounded-lg font-semibold hover:bg-white/20 transition-all"
            >
              Sobre Mí
            </a>
          </motion.div>
        </motion.div>

        {/* Scroll Indicator */}
        <motion.button
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 2, duration: 0.6 }}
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
