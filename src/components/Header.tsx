import { useState } from 'react'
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

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-brand-cream/95 backdrop-blur-md border-b border-brand-border">
      <div className="max-w-6xl mx-auto px-4 h-16 flex items-center justify-between">
        <a href="#" className="flex items-center gap-2">
          <span className="w-8 h-8 rounded-lg bg-brand-teal flex items-center justify-center text-brand-gold font-serif font-bold text-lg">M</span>
          <span className="font-serif text-xl text-brand-teal font-semibold hidden sm:inline">Milton Park<span className="text-brand-gold"> Guest House</span></span>
          <span className="font-serif text-xl text-brand-teal font-semibold sm:hidden">MPGH</span>
        </a>

        <nav className="hidden md:flex items-center gap-6">
          {NAV_LINKS.map((link) => (
            <a key={link.href} href={link.href} className="text-sm text-brand-slate hover:text-brand-teal transition-colors font-medium">
              {link.label}
            </a>
          ))}
          <a href={`tel:${PROPERTY_INFO.phone}`} className="flex items-center gap-1.5 text-sm text-brand-gold font-semibold hover:text-brand-gold-light transition-colors">
            <Phone className="w-4 h-4" />
            Call Now
          </a>
        </nav>

        <button onClick={() => setIsOpen(!isOpen)} className="md:hidden p-2 text-brand-charcoal" aria-label="Toggle menu">
          {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden border-t border-brand-border bg-brand-cream overflow-hidden"
          >
            <nav className="px-4 py-4 flex flex-col gap-3">
              {NAV_LINKS.map((link) => (
                <a key={link.href} href={link.href} onClick={() => setIsOpen(false)} className="text-brand-slate hover:text-brand-teal transition-colors font-medium py-1">
                  {link.label}
                </a>
              ))}
              <a href={`tel:${PROPERTY_INFO.phone}`} className="flex items-center gap-2 text-brand-gold font-semibold py-1">
                <Phone className="w-4 h-4" />
                {PROPERTY_INFO.phone}
              </a>
              <a href={PROPERTY_INFO.mapUrl} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 text-brand-slate py-1 text-sm">
                <MapPin className="w-4 h-4" />
                {PROPERTY_INFO.address}
              </a>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}
