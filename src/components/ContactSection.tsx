import React from 'react'
import { motion } from 'framer-motion'
import { Mail, Github, MapPin } from 'lucide-react'
import { SITE_CONFIG, SOCIAL_LINKS } from '../config/constants'

const ContactSection: React.FC = () => {
  return (
    <section id="contact" className="py-20 container mx-auto px-4">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="glass rounded-2xl p-10 md:p-16 max-w-3xl mx-auto text-center"
      >
        <h2 className="text-4xl md:text-5xl font-bold mb-4">
          <span className="text-gradient">¿Hablamos?</span>
        </h2>
        <p className="text-foreground/70 text-lg mb-8 max-w-xl mx-auto">
          Estoy abierto a prácticas, mi primer empleo como desarrollador o cualquier
          proyecto interesante. Escríbeme y te respondo.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-8">
          <a
            href={SOCIAL_LINKS.email}
            className="px-8 py-4 bg-accent text-white rounded-lg font-semibold hover:bg-accent/90 transition-all hover:scale-105 flex items-center gap-2"
          >
            <Mail size={18} /> {SITE_CONFIG.email}
          </a>
          <a
            href={SOCIAL_LINKS.github}
            target="_blank"
            rel="noopener noreferrer"
            className="px-8 py-4 glass rounded-lg font-semibold hover:bg-white/20 transition-all flex items-center gap-2"
          >
            <Github size={18} /> GitHub
          </a>
        </div>

        <p className="text-sm text-foreground/50 flex items-center justify-center gap-2">
          <MapPin size={14} /> {SITE_CONFIG.location}
        </p>
      </motion.div>
    </section>
  )
}

export default ContactSection
