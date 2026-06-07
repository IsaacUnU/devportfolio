import React from 'react'
import { Github, Mail } from 'lucide-react'
import { SOCIAL_LINKS, SITE_CONFIG } from '../config/constants'

const Footer: React.FC = () => {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="bg-ink text-paper">
      <div className="container mx-auto px-4 py-8">
        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-xs font-bold uppercase tracking-wide text-paper/70">
            © {currentYear} {SITE_CONFIG.author} — React + TypeScript
          </p>
          <div className="flex items-center gap-3">
            <a
              href={SOCIAL_LINKS.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub"
              className="p-2 border-2 border-paper/40 hover:border-accent hover:text-accent transition-colors"
            >
              <Github size={18} />
            </a>
            <a
              href={SOCIAL_LINKS.email}
              aria-label="Email"
              className="p-2 border-2 border-paper/40 hover:border-accent hover:text-accent transition-colors"
            >
              <Mail size={18} />
            </a>
          </div>
        </div>
      </div>
    </footer>
  )
}

export default Footer
