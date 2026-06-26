import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'motion/react'
import { Menu, X, Phone, MapPin } from 'lucide-react'
import { PROPERTY_INFO } from '../data'

const NAV_LINKS = [
  { label: 'Rooms', href: '#rooms' },
  { label: 'Amenities', href: '#amenities' },
  { label: 'Gallery', href: '#gallery' },
  { label: 'Reviews', href: '#reviews' },
  { label: 'Contact', href: '#contact' },
]

export default function Header() {
  const [isOpen, setIsOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled
          ? 'glass shadow-glass-lg'
          : 'bg-transparent'
      }`}
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 md:h-20 flex items-center justify-between">
        <a href="#" className="flex items-center gap-2.5 group">
          <span className="w-9 h-9 md:w-10 md:h-10 rounded-xl bg-brand-teal flex items-center justify-center text-brand-gold font-serif font-bold text-lg md:text-xl transition-transform duration-300 group-hover:scale-105 group-hover:shadow-lg group-hover:shadow-brand-teal/20">
            M
          </span>
          <span className="font-serif text-lg md:text-xl text-brand-teal font-semibold hidden sm:inline transition-colors duration-300">
            Milton Park<span className="text-brand-gold"> Guest House</span>
          </span>
          <span className="font-serif text-lg text-brand-teal font-semibold sm:hidden">MPGH</span>
        </a>

        <nav className="hidden md:flex items-center gap-8">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="relative text-sm text-brand-slate hover:text-brand-teal transition-colors duration-300 font-medium group"
            >
              {link.label}
              <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-brand-gold transition-all duration-300 group-hover:w-full" />
            </a>
          ))}
          <a
            href={`tel:${PROPERTY_INFO.phone}`}
            className="flex items-center gap-1.5 text-sm text-white bg-brand-teal hover:bg-brand-teal-light px-4 py-2 rounded-lg font-semibold transition-all duration-300 hover:shadow-lg hover:shadow-brand-teal/20"
          >
            <Phone className="w-4 h-4" />
            Call Now
          </a>
        </nav>

        <button
          onClick={() => setIsOpen(!isOpen)}
          className="md:hidden p-2 text-brand-text-primary hover:text-brand-teal transition-colors"
          aria-label="Toggle menu"
        >
          {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="md:hidden border-t border-border/50 overflow-hidden glass"
          >
            <nav className="px-4 sm:px-6 py-6 flex flex-col gap-4">
              {NAV_LINKS.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setIsOpen(false)}
                  className="text-brand-text-secondary hover:text-brand-teal transition-colors font-medium py-1"
                >
                  {link.label}
                </a>
              ))}
              <div className="pt-4 border-t border-border/50 space-y-3">
                <a href={`tel:${PROPERTY_INFO.phone}`} className="flex items-center gap-2 text-brand-accent font-semibold">
                  <Phone className="w-4 h-4" />
                  {PROPERTY_INFO.phone}
                </a>
                <a href={PROPERTY_INFO.mapUrl} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 text-brand-text-muted text-sm">
                  <MapPin className="w-4 h-4" />
                  {PROPERTY_INFO.address}
                </a>
              </div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}
