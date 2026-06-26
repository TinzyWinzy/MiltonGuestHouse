import { Phone, Mail, MapPin, ExternalLink } from 'lucide-react'
import { PROPERTY_INFO, EMERGENCY_CONTACTS } from '../data'

export default function Footer() {
  return (
    <footer id="contact" className="bg-brand-teal text-white">
      <div className="max-w-6xl mx-auto px-4 py-12">
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
          <div>
            <div className="flex items-center gap-2 mb-4">
              <span className="w-8 h-8 rounded-lg bg-brand-gold/20 flex items-center justify-center text-brand-gold font-serif font-bold">M</span>
              <span className="font-serif text-lg font-semibold">Milton Park<br /><span className="text-brand-gold">Guest House</span></span>
            </div>
            <p className="text-white/60 text-sm leading-relaxed">
              Your peaceful retreat in Milton Park, Harare. Clean rooms, reliable amenities, and warm Zimbabwean hospitality.
            </p>
          </div>

          <div>
            <h3 className="font-semibold text-brand-gold mb-3">Contact</h3>
            <div className="space-y-2 text-sm">
              <a href={`tel:${PROPERTY_INFO.phone}`} className="flex items-center gap-2 text-white/70 hover:text-brand-gold transition-colors">
                <Phone className="w-4 h-4" />
                {PROPERTY_INFO.phone}
              </a>
              <a href={`mailto:${PROPERTY_INFO.email}`} className="flex items-center gap-2 text-white/70 hover:text-brand-gold transition-colors">
                <Mail className="w-4 h-4" />
                {PROPERTY_INFO.email}
              </a>
              <a href={PROPERTY_INFO.mapUrl} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 text-white/70 hover:text-brand-gold transition-colors">
                <MapPin className="w-4 h-4" />
                {PROPERTY_INFO.address}
              </a>
            </div>
          </div>

          <div>
            <h3 className="font-semibold text-brand-gold mb-3">Location & Local Info</h3>
            <div className="space-y-2 text-sm text-white/70">
              <p>Just minutes from Harare CBD</p>
              <p>Nearby: Mbare Musika, Eastgate Centre</p>
              <p>~45 min from Lake Chivero Recreation Park</p>
              <p className="pt-2 border-t border-white/10">
                <span className="text-white/50">Check-in:</span> {PROPERTY_INFO.checkIn} &middot; <span className="text-white/50">Check-out:</span> {PROPERTY_INFO.checkOut}
              </p>
            </div>
          </div>
        </div>

        <div className="mt-8 pt-6 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-white/40">
          <p>&copy; {new Date().getFullYear()} Milton Park Guest House. All rights reserved.</p>
          <p>
            Emergency: Police {EMERGENCY_CONTACTS.police} &middot; Ambulance {EMERGENCY_CONTACTS.ambulance} &middot; Fire {EMERGENCY_CONTACTS.fire}
          </p>
          <p>Made by <a href="https://radbitstudios.com" target="_blank" rel="noopener noreferrer" className="text-brand-gold hover:underline">RadbitStudios</a></p>
        </div>
      </div>
    </footer>
  )
}
