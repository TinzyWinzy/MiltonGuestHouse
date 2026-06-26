import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'motion/react'
import { MessageCircle, X, ChevronRight } from 'lucide-react'
import { ROOMS } from '../data'
import { openWhatsApp } from '../whatsappUtility'

export default function WhatsAppFloatingButton() {
  const [isOpen, setIsOpen] = useState(false)
  const [show, setShow] = useState(false)

  useEffect(() => {
    const timer = setTimeout(() => setShow(true), 3000)
    return () => clearTimeout(timer)
  }, [])

  return (
    <AnimatePresence>
      {show && (
        <div className="fixed bottom-6 right-6 z-40 flex flex-col items-end gap-3">
          <AnimatePresence>
            {isOpen && (
              <motion.div
                initial={{ opacity: 0, y: 16, scale: 0.95 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: 16, scale: 0.95 }}
                transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                className="glass rounded-2xl shadow-glass-lg p-4 w-72"
              >
                <p className="text-sm font-semibold text-text-primary mb-3">Quick Inquiry</p>
                <div className="flex flex-col gap-1">
                  {ROOMS.map((room) => (
                    <button
                      key={room.id}
                      onClick={() => { openWhatsApp({ roomName: room.name }); setIsOpen(false) }}
                      className="group flex items-center justify-between text-left text-sm px-3 py-2.5 rounded-xl hover:bg-primary-soft transition-all duration-200"
                    >
                      <span className="text-text-secondary group-hover:text-text-primary transition-colors">
                        Inquire: <span className="font-medium">{room.name}</span>
                      </span>
                      <ChevronRight className="w-4 h-4 text-text-muted group-hover:text-brand-accent transition-colors" />
                    </button>
                  ))}
                  <hr className="border-border my-2" />
                  <button
                    onClick={() => { openWhatsApp(); setIsOpen(false) }}
                    className="text-left text-sm px-3 py-2.5 rounded-xl bg-brand-gold/10 text-brand-gold-dark font-semibold hover:bg-brand-gold/20 transition-all duration-200"
                  >
                    Open General Chat
                  </button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          <button
            onClick={() => setIsOpen(!isOpen)}
            className="relative w-14 h-14 rounded-full bg-[#25D366] text-white shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105 active:scale-95 flex items-center justify-center"
            aria-label="WhatsApp"
          >
            <span className="absolute inset-0 rounded-full bg-[#25D366] animate-pulse-ring" />
            {isOpen ? (
              <X className="w-6 h-6 relative" />
            ) : (
              <MessageCircle className="w-6 h-6 relative" />
            )}
          </button>
        </div>
      )}
    </AnimatePresence>
  )
}
