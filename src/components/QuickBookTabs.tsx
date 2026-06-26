import { useState } from 'react'
import { motion, AnimatePresence } from 'motion/react'
import { Briefcase, Heart, Calendar } from 'lucide-react'
import type { LucideIcon } from 'lucide-react'
import type { QuickBookType, Room } from '../types'
import { QUICK_BOOK_OPTIONS, ROOMS } from '../data'
import { addDays } from 'date-fns'

const ICON_MAP: Record<string, LucideIcon> = {
  briefcase: Briefcase,
  heart: Heart,
  calendar: Calendar,
}

interface QuickBookTabsProps {
  onOpenBooking: (opts?: { room?: Room; checkIn?: Date; checkOut?: Date; guests?: number }) => void
}

export default function QuickBookTabs({ onOpenBooking }: QuickBookTabsProps) {
  const [activeTab, setActiveTab] = useState<QuickBookType>('business')

  const option = QUICK_BOOK_OPTIONS[activeTab]
  const Icon = ICON_MAP[option.icon]
  const recommendedRoom = ROOMS.find((r) => r.id === option.recommendedRoom)

  const handleBook = () => {
    const today = new Date()
    const checkIn = addDays(today, 1)
    const checkOut = addDays(checkIn, option.nights)

    onOpenBooking({
      room: recommendedRoom,
      checkIn,
      checkOut,
      guests: activeTab === 'couple' ? 2 : 1,
    })
  }

  return (
    <section id="rooms" className="relative py-24 md:py-32 px-4 sm:px-6 overflow-hidden">
      <div className="absolute inset-0 bg-brand-teal" />
      <div className="absolute top-20 right-0 w-[600px] h-[600px] rounded-full bg-brand-teal-light/10 blur-3xl" />
      <div className="absolute bottom-0 left-0 w-[400px] h-[400px] rounded-full bg-brand-gold/5 blur-3xl" />

      <div className="relative max-w-6xl mx-auto">
        <div className="text-center mb-14">
          <span className="inline-block text-xs font-semibold text-brand-gold tracking-widest uppercase mb-3">
            Quick Book
          </span>
          <h2 className="font-serif text-[clamp(2rem,4vw,3.25rem)] text-white mb-4">
            Choose Your Stay
          </h2>
          <p className="text-white/50 max-w-xl mx-auto text-[clamp(0.9rem,1.5vw,1.05rem)]">
            Select your stay type and we'll pre-fill the booking details for you.
          </p>
        </div>

        <div className="flex justify-center gap-2 mb-10">
          {(Object.entries(QUICK_BOOK_OPTIONS) as [QuickBookType, typeof option][]).map(([key, opt]) => {
            const TabIcon = ICON_MAP[opt.icon]
            const isActive = activeTab === key
            return (
              <button
                key={key}
                onClick={() => setActiveTab(key)}
                className={`relative flex items-center gap-2 px-5 py-3 rounded-xl text-sm font-medium transition-all duration-300 ${
                  isActive
                    ? 'text-brand-teal'
                    : 'text-white/60 hover:text-white/80 hover:bg-white/5'
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="activeTab"
                    className="absolute inset-0 bg-brand-gold rounded-xl"
                    transition={{ type: 'spring', stiffness: 400, damping: 30 }}
                  />
                )}
                <span className="relative z-10 flex items-center gap-2">
                  {TabIcon && <TabIcon className="w-4 h-4" />}
                  {opt.label}
                </span>
              </button>
            )
          })}
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, y: 16, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -16, scale: 0.98 }}
            transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
            className="max-w-2xl mx-auto"
          >
            <div className="glass-card-static rounded-2xl p-6 sm:p-8">
              {recommendedRoom && (
                <div className="flex flex-col sm:flex-row gap-6">
                  <div className="w-full sm:w-48 h-36 rounded-xl overflow-hidden shrink-0">
                    <img
                      src={recommendedRoom.images[0]}
                      alt={recommendedRoom.name}
                      className="w-full h-full object-cover transition-transform duration-500 hover:scale-105"
                    />
                  </div>
                  <div className="flex-1 flex flex-col justify-between">
                    <div>
                      <div className="flex items-center gap-2 mb-1">
                        {Icon && <Icon className="w-5 h-5 text-brand-gold" />}
                        <h3 className="font-semibold text-text-primary">{option.label}</h3>
                      </div>
                      <p className="text-sm text-text-secondary mb-3 leading-relaxed">{option.description}</p>

                      <div className="flex flex-wrap items-center gap-x-4 gap-y-1 mb-4 text-sm text-text-muted">
                        <span>
                          Recommended: <span className="font-medium text-text-primary">{recommendedRoom.name}</span>
                        </span>
                        <span>
                          From{' '}
                          <span className="font-semibold text-brand-teal">${recommendedRoom.rate}</span>
                          <span className="text-text-muted">/night</span>
                        </span>
                      </div>

                      {option.discount > 0 && (
                        <div className="bg-green-50 border border-green-100 rounded-lg px-4 py-2.5 mb-4">
                          <span className="text-green-800 text-sm font-semibold">
                            {option.discount}% discount applied for {option.nights}+ nights
                          </span>
                        </div>
                      )}
                    </div>

                    <button
                      onClick={handleBook}
                      className="w-full sm:w-auto bg-brand-teal text-white px-6 py-2.5 rounded-xl font-semibold transition-all duration-300 hover:bg-brand-teal-light hover:shadow-lg hover:shadow-brand-teal/20 active:scale-[0.98]"
                    >
                      Book Now
                    </button>
                  </div>
                </div>
              )}
            </div>
          </motion.div>
        </AnimatePresence>

        <div className="mt-10 grid sm:grid-cols-3 gap-4 max-w-2xl mx-auto">
          {ROOMS.map((room, i) => (
            <motion.div
              key={room.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1, duration: 0.5 }}
              className="glass-dark rounded-xl p-5 border border-white/10 hover:bg-white/5 transition-all duration-300 cursor-pointer"
              onClick={() => {
                const checkIn = new Date()
                checkIn.setDate(checkIn.getDate() + 1)
                const checkOut = new Date(checkIn)
                checkOut.setDate(checkIn.getDate() + 2)
                onOpenBooking({ room, checkIn, checkOut })
              }}
            >
              <h4 className="text-white font-semibold text-sm mb-1">{room.name}</h4>
              <p className="text-brand-gold font-bold text-lg">
                ${room.rate}
                <span className="text-white/40 font-normal text-xs ml-1">/night</span>
              </p>
              <p className="text-white/40 text-xs mt-1.5">
                Up to {room.capacity} guest{room.capacity > 1 ? 's' : ''} &middot; {room.bedType}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
