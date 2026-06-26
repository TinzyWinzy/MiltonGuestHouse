import { motion } from 'motion/react'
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

const BADGE_STYLES: Record<Amenity['badge'], string> = {
  active: 'bg-green-100 text-green-800 border-green-200',
  available: 'bg-blue-100 text-blue-800 border-blue-200',
  info: 'bg-amber-100 text-amber-800 border-amber-200',
}

const BADGE_LABELS: Record<Amenity['badge'], string> = {
  active: 'Active',
  available: 'Available',
  info: 'Info',
}

export default function AmenitiesGrid() {
  return (
    <section id="amenities" className="py-20 px-4 bg-brand-sand">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <h2 className="font-serif text-3xl sm:text-4xl text-brand-teal mb-3">Everything You Need</h2>
          <p className="text-brand-slate max-w-xl mx-auto">
            We've designed your stay with comfort, reliability, and convenience in mind.
          </p>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {AMENITIES.map((amenity, index) => {
            const Icon = ICON_MAP[amenity.icon]
            return (
              <motion.div
                key={amenity.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="bg-white rounded-xl p-6 border border-brand-border hover:shadow-lg transition-shadow"
              >
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-lg bg-brand-teal/10 flex items-center justify-center shrink-0">
                    {Icon && <Icon className="w-6 h-6 text-brand-teal" />}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 mb-1">
                      <h3 className="font-semibold text-brand-charcoal">{amenity.title}</h3>
                      <span className={`text-[10px] font-semibold px-2 py-0.5 rounded-full border ${BADGE_STYLES[amenity.badge]}`}>
                        {BADGE_LABELS[amenity.badge]}
                      </span>
                    </div>
                    <p className="text-sm text-brand-slate">{amenity.description}</p>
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
