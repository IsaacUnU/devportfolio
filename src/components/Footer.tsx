import React from 'react'
import { Github, Linkedin, Twitter } from 'lucide-react'
import { SOCIAL_LINKS } from '../config/constants'

const Footer: React.FC = () => {
  const currentYear = new Date().getFullYear()

  const socialLinks = [
    {
      name: 'GitHub',
      icon: Github,
      url: SOCIAL_LINKS.github,
      ariaLabel: 'Visitar GitHub',
    },
    {
      name: 'LinkedIn',
      icon: Linkedin,
      url: SOCIAL_LINKS.linkedin,
      ariaLabel: 'Visitar LinkedIn',
    },
    {
      name: 'Twitter',
      icon: Twitter,
      url: SOCIAL_LINKS.twitter,
      ariaLabel: 'Visitar Twitter',
    },
  ]

  return (
    <footer className="border-t border-white/10 mt-20">
      <div className="container mx-auto px-4 py-8">
        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-sm text-foreground/60">
            © {currentYear} DevPortfolio. Todos los derechos reservados.
          </p>
          <div className="flex items-center gap-6">
            {socialLinks.map((link) => {
              const Icon = link.icon
              return (
                <a
                  key={link.name}
                  href={link.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-foreground/60 hover:text-accent transition-colors"
                  aria-label={link.ariaLabel}
                >
                  <Icon size={20} />
                </a>
              )
            })}
          </div>
        </div>
      </div>
    </footer>
  )
}

export default Footer
