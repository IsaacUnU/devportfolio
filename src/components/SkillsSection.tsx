import React from 'react'
import { motion } from 'framer-motion'
import { SKILLS } from '../config/constants'

const SkillsSection: React.FC = () => {
  return (
    <section id="skills" className="border-b-[3px] border-ink bg-accent">
      <div className="container mx-auto px-4 py-16 md:py-20">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-10"
        >
          <div className="font-bold uppercase tracking-[0.2em] text-sm mb-2">
            // Stack
          </div>
          <h2 className="font-display uppercase text-4xl md:text-6xl leading-none">
            Tecnologías
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {SKILLS.map((group, index) => (
            <motion.div
              key={group.category}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.06 }}
              className="brutal-card bg-paper p-6"
            >
              <h3 className="font-display uppercase text-lg mb-4">{group.category}</h3>
              <div className="flex flex-wrap gap-2">
                {group.skills.map((skill) => (
                  <span
                    key={skill}
                    className="text-xs font-bold uppercase border-2 border-ink px-2.5 py-1 bg-paper"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default SkillsSection
