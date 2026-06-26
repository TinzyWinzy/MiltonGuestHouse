import { useState } from 'react'
import { motion, AnimatePresence } from 'motion/react'
import { Briefcase, Heart, Calendar } from 'lucide-react'
import type { LucideIcon } from 'lucide-react'
import type { QuickBookType } from '../types'
import { QUICK_BOOK_OPTIONS, ROOMS } from '../data'
import { openWhatsApp } from '../whatsappUtility'

const ICON_MAP: Record<string, LucideIcon> = {
  briefcase: Briefcase,
  heart: Heart,
  calendar: Calendar,
}

export default function QuickBookTabs() {
  const [activeTab, setActiveTab] = useState<QuickBookType>('business')

  const option = QUICK_BOOK_OPTIONS[activeTab]
  const Icon = ICON_MAP[option.icon]
  const recommendedRoom = ROOMS.find((r) => r.id === option.recommendedRoom)

  const handleBook = () => {
    const today = new Date()
    const checkIn = new Date(today)
    checkIn.setDate(today.getDate() + 1)
    const checkOut = new Date(checkIn)
    checkOut.setDate(checkIn.getDate() + option.nights)

    openWhatsApp({
      roomName: recommendedRoom?.name,
      checkIn: checkIn.toLocaleDateString('en-ZA'),
      checkOut: checkOut.toLocaleDateString('en-ZA'),
      guests: activeTab === 'couple' ? 2 : 1,
      customMessage: option.discount
        ? `I am interested in a *Long Stay* booking (${option.nights}+ nights) for a ${option.discount}% discount.`
        : undefined,
    })
  }

  return (
    <section id="rooms" className="py-20 px-4 bg-brand-teal">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-10"
        >
          <h2 className="font-serif text-3xl sm:text-4xl text-white mb-3">Quick Book</h2>
          <p className="text-white/60 max-w-xl mx-auto">
            Choose your stay type and we'll pre-fill the details for you.
          </p>
        </motion.div>

        <div className="flex justify-center gap-2 mb-8">
          {(Object.entries(QUICK_BOOK_OPTIONS) as [QuickBookType, typeof option][]).map(([key, opt]) => {
            const TabIcon = ICON_MAP[opt.icon]
            return (
              <button
                key={key}
                onClick={() => setActiveTab(key)}
                className={`flex items-center gap-2 px-4 py-2.5 rounded-lg text-sm font-medium transition-colors ${
                  activeTab === key
                    ? 'bg-brand-gold text-brand-teal'
                    : 'bg-white/10 text-white/70 hover:bg-white/20'
                }`}
              >
                {TabIcon && <TabIcon className="w-4 h-4" />}
                {opt.label}
              </button>
            )
          })}
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="bg-white rounded-2xl p-6 sm:p-8 max-w-2xl mx-auto"
          >
            {recommendedRoom && (
              <div className="flex flex-col sm:flex-row gap-6">
                <div className="w-full sm:w-48 h-32 rounded-xl overflow-hidden shrink-0">
                  <img
                    src={recommendedRoom.images[0]}
                    alt={recommendedRoom.name}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-1">
                    {Icon && <Icon className="w-5 h-5 text-brand-gold" />}
                    <h3 className="font-semibold text-brand-teal">{option.label}</h3>
                  </div>
                  <p className="text-sm text-brand-slate mb-3">{option.description}</p>

                  <div className="flex items-center gap-4 mb-4 text-sm text-brand-slate">
                    <span>Recommended: <strong>{recommendedRoom.name}</strong></span>
                    <span>From <strong className="text-brand-teal">${recommendedRoom.rate}/night</strong></span>
                  </div>

                  {option.discount > 0 && (
                    <div className="bg-green-50 border border-green-200 rounded-lg px-3 py-2 mb-4">
                      <span className="text-green-800 text-sm font-semibold">{option.discount}% discount applied for {option.nights}+ nights</span>
                    </div>
                  )}

                  <button
                    onClick={handleBook}
                    className="w-full sm:w-auto bg-brand-teal text-white px-6 py-2.5 rounded-lg font-semibold hover:bg-brand-teal-light transition-colors"
                  >
                    Book via WhatsApp
                  </button>
                </div>
              </div>
            )}
          </motion.div>
        </AnimatePresence>

        <div className="mt-8 grid sm:grid-cols-3 gap-4 max-w-2xl mx-auto">
          {ROOMS.map((room) => (
            <div key={room.id} className="bg-white/10 backdrop-blur-sm rounded-xl p-4 border border-white/10">
              <h4 className="text-white font-semibold text-sm mb-1">{room.name}</h4>
              <p className="text-brand-gold font-bold">${room.rate}<span className="text-white/60 font-normal text-xs">/night</span></p>
              <p className="text-white/50 text-xs mt-1">Up to {room.capacity} guest{room.capacity > 1 ? 's' : ''} &middot; {room.bedType}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
