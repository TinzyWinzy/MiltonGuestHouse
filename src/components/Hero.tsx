import { useRef } from 'react'
import { motion, useScroll, useTransform } from 'motion/react'
import { ShieldCheck, Wifi, Zap, ArrowDown } from 'lucide-react'

const BADGES = [
  { icon: Zap, label: 'Solar Backup Active', color: 'accent' },
  { icon: Wifi, label: 'Free High-Speed Wi-Fi', color: 'success' },
  { icon: ShieldCheck, label: 'Secure Parking', color: 'info' },
]

interface HeroProps {
  onOpenBooking: () => void
}

export default function Hero({ onOpenBooking }: HeroProps) {
  const ref = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] })
  const scale = useTransform(scrollYProgress, [0, 1], [1, 1.08])
  const opacity = useTransform(scrollYProgress, [0, 0.8], [1, 0.4])
  const contentY = useTransform(scrollYProgress, [0, 1], [0, 80])

  return (
    <section ref={ref} className="relative min-h-[85vh] md:min-h-screen flex items-center justify-center overflow-hidden">
      <motion.div className="absolute inset-0" style={{ scale }}>
        <img
          src="/images/room-1.jpg"
          alt="Milton Park Guest House"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-brand-teal/90 via-brand-teal/60 to-brand-teal/30" />
        <div className="absolute inset-0 bg-gradient-to-t from-brand-teal-dark/40 via-transparent to-transparent" />
      </motion.div>

      <motion.div
        className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 py-20 w-full"
        style={{ y: contentY, opacity }}
      >
        <div className="max-w-2xl">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="flex flex-wrap gap-2.5 mb-6">
              {BADGES.map((badge) => (
                <span
                  key={badge.label}
                  className={`inline-flex items-center gap-1.5 backdrop-blur-md text-xs font-semibold px-3.5 py-1.5 rounded-full border transition-transform duration-300 hover:scale-105 ${
                    badge.color === 'accent'
                      ? 'bg-brand-gold/15 text-brand-gold-light border-brand-gold/30'
                      : badge.color === 'success'
                      ? 'bg-success-soft text-green-300 border-green-500/30'
                      : 'bg-info-soft text-blue-300 border-blue-500/30'
                  }`}
                >
                  <badge.icon className="w-3.5 h-3.5" />
                  {badge.label}
                </span>
              ))}
            </div>

            <h1 className="font-serif text-[clamp(2.5rem,6vw,4.5rem)] leading-[1.1] text-text-inverse mb-4">
              Your Peaceful Retreat
              <br />
              <span className="text-brand-gold">in Milton Park</span>
            </h1>

            <p className="text-[clamp(1rem,2vw,1.25rem)] text-white/70 max-w-xl mb-10 leading-relaxed">
              Clean rooms, free Wi-Fi, and 24/7 backup power for your home away from home. Book directly with us.
            </p>

            <div className="flex flex-wrap gap-4">
              <button
                onClick={onOpenBooking}
                className="group relative inline-flex items-center gap-2 bg-brand-gold text-brand-teal font-semibold px-7 py-3.5 rounded-xl transition-all duration-300 hover:bg-brand-gold-light hover:shadow-xl hover:shadow-brand-gold/20 active:scale-[0.98]"
              >
                <span className="relative z-10">Check Availability</span>
              </button>
              <a
                href="#rooms"
                className="group inline-flex items-center gap-2 border-2 border-white/20 text-white px-7 py-3.5 rounded-xl transition-all duration-300 hover:bg-white/10 hover:border-white/30 active:scale-[0.98]"
              >
                View Rooms
              </a>
            </div>
          </motion.div>
        </div>
      </motion.div>

      <motion.a
        href="#amenities"
        className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 text-white/40 hover:text-white/70 transition-colors"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5, duration: 0.8 }}
      >
        <ArrowDown className="w-5 h-5 animate-float-subtle" />
      </motion.a>
    </section>
  )
}
