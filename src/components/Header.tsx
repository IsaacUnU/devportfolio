import React, { useState, useEffect } from 'react'
import { Menu, X } from 'lucide-react'
import { motion, AnimatePresence } from 'framer-motion'

const navLinks = [
  { href: '#projects', label: 'Proyectos' },
  { href: '#skills', label: 'Skills' },
  { href: '#about', label: 'Sobre mí' },
  { href: '#contact', label: 'Contacto' },
]

const Header: React.FC = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)

  useEffect(() => {
    const close = () => setIsMobileMenuOpen(false)
    window.addEventListener('hashchange', close)
    return () => window.removeEventListener('hashchange', close)
  }, [])

  return (
    <header className="sticky top-0 z-50 bg-paper border-b-[3px] border-ink">
      <nav className="container mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          <a href="#" className="font-display text-xl tracking-tight">
            ISAAC L.T.
          </a>

          {/* Desktop */}
          <div className="hidden md:flex items-center gap-1">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="font-bold uppercase text-sm px-3 py-2 hover:bg-accent transition-colors"
              >
                {link.label}
              </a>
            ))}
          </div>

          {/* Mobile button */}
          <button
            onClick={() => setIsMobileMenuOpen((o) => !o)}
            className="md:hidden p-2 brutal-border bg-paper"
            aria-label="Menú"
          >
            {isMobileMenuOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>

        <AnimatePresence>
          {isMobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="md:hidden overflow-hidden"
            >
              <div className="flex flex-col py-3 gap-1">
                {navLinks.map((link) => (
                  <a
                    key={link.href}
                    href={link.href}
                    onClick={() => setIsMobileMenuOpen(false)}
                    className="font-bold uppercase text-sm px-3 py-3 hover:bg-accent transition-colors"
                  >
                    {link.label}
                  </a>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>
    </header>
  )
}

export default Header
