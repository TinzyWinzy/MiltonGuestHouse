import { Phone, Mail, MapPin } from 'lucide-react'
import { PROPERTY_INFO, EMERGENCY_CONTACTS } from '../data'

export default function Footer() {
  return (
    <footer id="contact" className="relative bg-brand-teal">
      <div className="absolute inset-0 bg-gradient-to-b from-brand-teal-dark/50 to-transparent pointer-events-none" />

      <div className="relative max-w-6xl mx-auto px-4 sm:px-6 py-16 md:py-20">
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-10 md:gap-12">
          <div>
            <div className="flex items-center gap-2.5 mb-5">
              <span className="w-9 h-9 rounded-xl bg-brand-gold/15 flex items-center justify-center text-brand-gold font-serif font-bold text-lg">
                M
              </span>
              <span className="font-serif text-lg font-semibold text-white">
                Milton Park<br /><span className="text-brand-gold">Guest House</span>
              </span>
            </div>
            <p className="text-white/50 text-sm leading-relaxed max-w-xs">
              Your peaceful retreat in Milton Park, Harare. Clean rooms, reliable amenities, and warm Zimbabwean hospitality.
            </p>
          </div>

          <div>
            <h3 className="font-semibold text-brand-gold mb-4 text-sm tracking-wider uppercase">Contact</h3>
            <div className="space-y-3 text-sm">
              <a href={`tel:${PROPERTY_INFO.phone}`} className="flex items-center gap-2.5 text-white/60 hover:text-brand-gold transition-colors duration-300 group">
                <Phone className="w-4 h-4 group-hover:scale-110 transition-transform" />
                {PROPERTY_INFO.phone}
              </a>
              <a href={`mailto:${PROPERTY_INFO.email}`} className="flex items-center gap-2.5 text-white/60 hover:text-brand-gold transition-colors duration-300 group">
                <Mail className="w-4 h-4 group-hover:scale-110 transition-transform" />
                {PROPERTY_INFO.email}
              </a>
              <a href={PROPERTY_INFO.mapUrl} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2.5 text-white/60 hover:text-brand-gold transition-colors duration-300 group">
                <MapPin className="w-4 h-4 group-hover:scale-110 transition-transform" />
                {PROPERTY_INFO.address}
              </a>
            </div>
          </div>

          <div>
            <h3 className="font-semibold text-brand-gold mb-4 text-sm tracking-wider uppercase">Location & Info</h3>
            <div className="space-y-2 text-sm text-white/50">
              <p>Just minutes from Harare CBD</p>
              <p>Nearby: Mbare Musika, Eastgate Centre</p>
              <p>~45 min from Lake Chivero Recreation Park</p>
              <p className="pt-4 border-t border-white/10 mt-4">
                <span className="text-white/40">Check-in:</span>{' '}
                <span className="text-white/70">{PROPERTY_INFO.checkIn}</span>
                {' '}&middot;{' '}
                <span className="text-white/40">Check-out:</span>{' '}
                <span className="text-white/70">{PROPERTY_INFO.checkOut}</span>
              </p>
            </div>
          </div>
        </div>

        <div className="mt-12 pt-6 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-white/30">
          <p>&copy; {new Date().getFullYear()} Milton Park Guest House. All rights reserved.</p>
          <p>
            Emergency: Police {EMERGENCY_CONTACTS.police} &middot; Ambulance {EMERGENCY_CONTACTS.ambulance} &middot; Fire {EMERGENCY_CONTACTS.fire}
          </p>
          <p>
            Made by{' '}
            <a href="https://radbitstudios.com" target="_blank" rel="noopener noreferrer" className="text-brand-gold/60 hover:text-brand-gold transition-colors">
              RadbitStudios
            </a>
          </p>
        </div>
      </div>
    </footer>
  )
}
