import { useRef } from 'react'
import { motion, useScroll, useTransform } from 'motion/react'
import { Zap, Wifi, Accessibility, ShieldCheck, Droplets, TreePine } from 'lucide-react'
import type { LucideIcon } from 'lucide-react'
import { AMENITIES } from '../data'
import type { Amenity } from '../types'

const ICON_MAP: Record<string, LucideIcon> = {
  zap: Zap,
  wifi: Wifi,
  accessibility: Accessibility,
  'shield-check': ShieldCheck,
  droplets: Droplets,
  'tree-pine': TreePine,
}

const BADGE_STYLES: Record<Amenity['badge'], { text: string; ring: string; bg: string }> = {
  active: {
    text: 'text-green-700',
    ring: 'ring-green-500/20',
    bg: 'bg-green-50',
  },
  available: {
    text: 'text-blue-700',
    ring: 'ring-blue-500/20',
    bg: 'bg-blue-50',
  },
  info: {
    text: 'text-amber-700',
    ring: 'ring-amber-500/20',
    bg: 'bg-amber-50',
  },
}

const BADGE_LABELS: Record<Amenity['badge'], string> = {
  active: 'Active',
  available: 'Available',
  info: 'Info',
}

export default function AmenitiesGrid() {
  const ref = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 80%', 'end 20%'] })
  const headingOpacity = useTransform(scrollYProgress, [0, 0.2], [0, 1])
  const headingY = useTransform(scrollYProgress, [0, 0.2], [30, 0])

  return (
    <section id="amenities" ref={ref} className="relative py-24 md:py-32 px-4 sm:px-6 overflow-hidden">
      <div className="absolute inset-0 bg-surface-soft" />
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[800px] rounded-full bg-brand-gold/3 blur-3xl" />

      <div className="relative max-w-6xl mx-auto">
        <motion.div
          className="text-center mb-16 md:mb-20"
          style={{ opacity: headingOpacity, y: headingY }}
        >
          <span className="inline-block text-xs font-semibold text-brand-gold tracking-widest uppercase mb-3">
            Amenities
          </span>
          <h2 className="font-serif text-[clamp(2rem,4vw,3.25rem)] text-brand-teal mb-4">
            Everything You Need
          </h2>
          <p className="text-text-secondary max-w-xl mx-auto text-[clamp(0.9rem,1.5vw,1.05rem)]">
            We've designed your stay with comfort, reliability, and convenience in mind.
          </p>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5 md:gap-6">
          {AMENITIES.map((amenity, index) => {
            const Icon = ICON_MAP[amenity.icon]
            const badgeStyle = BADGE_STYLES[amenity.badge]
            return (
              <motion.div
                key={amenity.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-50px' }}
                transition={{ delay: index * 0.08, duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                className="glass-card rounded-2xl p-6 md:p-7 group cursor-default"
              >
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-xl bg-primary-soft flex items-center justify-center shrink-0 transition-all duration-500 group-hover:bg-brand-accent/10 group-hover:scale-110">
                    {Icon && <Icon className="w-6 h-6 text-brand-teal transition-colors duration-500 group-hover:text-brand-gold" />}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2.5 mb-1.5 flex-wrap">
                      <h3 className="font-semibold text-text-primary">{amenity.title}</h3>
                      <span className={`text-[11px] font-semibold px-2.5 py-0.5 rounded-full ring-1 ${badgeStyle.text} ${badgeStyle.ring} ${badgeStyle.bg}`}>
                        {BADGE_LABELS[amenity.badge]}
                      </span>
                    </div>
                    <p className="text-sm text-text-secondary leading-relaxed">{amenity.description}</p>
                  </div>
                </div>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
