import React from 'react'
import { motion } from 'framer-motion'
import { Mail, Github, MapPin } from 'lucide-react'
import { SITE_CONFIG, SOCIAL_LINKS } from '../config/constants'

const ContactSection: React.FC = () => {
  return (
    <section id="contact" className="border-b-[3px] border-ink bg-coral text-cloud">
      <div className="container mx-auto px-4 py-16 md:py-24 text-center">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="font-display uppercase text-5xl md:text-7xl leading-none mb-6"
        >
          ¿Hablamos?
        </motion.h2>
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="font-medium text-lg max-w-xl mx-auto mb-10"
        >
          Estoy abierto a prácticas, mi primer empleo como desarrollador o cualquier
          proyecto interesante. Escríbeme y te respondo.
        </motion.p>

        <div className="flex flex-wrap gap-4 justify-center mb-8">
          <a
            href={SOCIAL_LINKS.email}
            className="flex items-center gap-2 font-bold uppercase text-sm px-6 py-4 bg-accent text-ink
                       brutal-border shadow-[5px_5px_0_#0e0e0e]
                       hover:translate-x-[5px] hover:translate-y-[5px] hover:shadow-none transition-all"
          >
            <Mail size={18} /> {SITE_CONFIG.email}
          </a>
          <a
            href={SOCIAL_LINKS.github}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 font-bold uppercase text-sm px-6 py-4 bg-cloud text-ink
                       brutal-border shadow-[5px_5px_0_#0e0e0e]
                       hover:translate-x-[5px] hover:translate-y-[5px] hover:shadow-none transition-all"
          >
            <Github size={18} /> GitHub
          </a>
        </div>

        <p className="text-sm font-bold uppercase flex items-center justify-center gap-2">
          <MapPin size={14} /> {SITE_CONFIG.location}
        </p>
      </div>
    </section>
  )
}

export default ContactSection
