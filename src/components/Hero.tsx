import { motion } from 'motion/react'
import { ArrowDown, ShieldCheck, Wifi, Zap } from 'lucide-react'
import { openWhatsApp } from '../whatsappUtility'

export default function Hero() {
  return (
    <section className="relative min-h-[90vh] flex items-center justify-center overflow-hidden">
      <div className="absolute inset-0">
        <img
          src="/images/room-1.jpg"
          alt="Milton Park Guest House"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-brand-teal/85 via-brand-teal/70 to-transparent" />
      </div>

      <div className="relative z-10 max-w-6xl mx-auto px-4 py-20 w-full">
        <div className="max-w-2xl">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <div className="flex flex-wrap gap-2 mb-4">
              <span className="inline-flex items-center gap-1.5 bg-brand-gold/20 backdrop-blur-sm text-brand-gold-light text-xs font-semibold px-3 py-1.5 rounded-full border border-brand-gold/30">
                <Zap className="w-3.5 h-3.5" />
                Solar Backup Active
              </span>
              <span className="inline-flex items-center gap-1.5 bg-green-500/20 backdrop-blur-sm text-green-300 text-xs font-semibold px-3 py-1.5 rounded-full border border-green-500/30">
                <Wifi className="w-3.5 h-3.5" />
                Free Wi-Fi
              </span>
              <span className="inline-flex items-center gap-1.5 bg-blue-500/20 backdrop-blur-sm text-blue-300 text-xs font-semibold px-3 py-1.5 rounded-full border border-blue-500/30">
                <ShieldCheck className="w-3.5 h-3.5" />
                Secure Parking
              </span>
            </div>

            <h1 className="font-serif text-4xl sm:text-5xl md:text-6xl text-white leading-tight mb-4">
              Your Peaceful Retreat
              <br />
              <span className="text-brand-gold">in Milton Park</span>
            </h1>

            <p className="text-lg sm:text-xl text-white/80 mb-8 max-w-xl">
              Clean rooms, free Wi-Fi, and 24/7 backup power for your home away from home. Book directly with us.
            </p>

            <div className="flex flex-wrap gap-3">
              <button
                onClick={() => openWhatsApp()}
                className="inline-flex items-center gap-2 bg-brand-gold text-brand-teal font-semibold px-6 py-3 rounded-lg hover:bg-brand-gold-light transition-colors shadow-lg"
              >
                Check Availability
              </button>
              <a
                href="#rooms"
                className="inline-flex items-center gap-2 border-2 border-white/30 text-white px-6 py-3 rounded-lg hover:bg-white/10 transition-colors"
              >
                View Rooms
              </a>
            </div>
          </motion.div>
        </div>
      </div>

      <a href="#amenities" className="absolute bottom-6 left-1/2 -translate-x-1/2 z-10 text-white/60 hover:text-white transition-colors">
        <ArrowDown className="w-6 h-6 animate-bounce" />
      </a>
    </section>
  )
}
