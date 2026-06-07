import React from 'react'
import { motion } from 'framer-motion'
import { SKILLS } from '../config/constants'

const SkillsSection: React.FC = () => {
  return (
    <section id="skills" className="py-20 container mx-auto px-4">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="text-center mb-12"
      >
        <h2 className="text-4xl md:text-5xl font-bold mb-4">
          <span className="text-gradient">Tecnologías</span>
        </h2>
        <p className="text-foreground/70 text-lg max-w-2xl mx-auto">
          Las herramientas con las que trabajo a diario
        </p>
      </motion.div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 max-w-5xl mx-auto">
        {SKILLS.map((group, index) => (
          <motion.div
            key={group.category}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: index * 0.08 }}
            className="glass rounded-xl p-6 hover:bg-white/15 transition-all"
          >
            <h3 className="text-lg font-bold mb-4 text-accent">{group.category}</h3>
            <div className="flex flex-wrap gap-2">
              {group.skills.map((skill) => (
                <span
                  key={skill}
                  className="px-3 py-1.5 text-sm rounded-full bg-white/5 border border-white/10 text-foreground/80"
                >
                  {skill}
                </span>
              ))}
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  )
}

export default SkillsSection
