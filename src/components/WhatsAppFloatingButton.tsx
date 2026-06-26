import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'motion/react'
import { MessageCircle, X } from 'lucide-react'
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
                initial={{ opacity: 0, y: 20, scale: 0.95 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: 20, scale: 0.95 }}
                className="bg-white rounded-2xl shadow-xl border border-brand-border p-4 w-72"
              >
                <p className="text-sm font-semibold text-brand-teal mb-3">Quick Inquiry</p>
                <div className="flex flex-col gap-2">
                  <button
                    onClick={() => { openWhatsApp({ roomName: ROOMS[0].name }); setIsOpen(false) }}
                    className="text-left text-sm px-3 py-2 rounded-lg hover:bg-brand-sand transition-colors"
                  >
                    Inquire: <span className="font-medium">{ROOMS[0].name}</span>
                  </button>
                  <button
                    onClick={() => { openWhatsApp({ roomName: ROOMS[1].name }); setIsOpen(false) }}
                    className="text-left text-sm px-3 py-2 rounded-lg hover:bg-brand-sand transition-colors"
                  >
                    Inquire: <span className="font-medium">{ROOMS[1].name}</span>
                  </button>
                  <button
                    onClick={() => { openWhatsApp({ roomName: ROOMS[2].name }); setIsOpen(false) }}
                    className="text-left text-sm px-3 py-2 rounded-lg hover:bg-brand-sand transition-colors"
                  >
                    Inquire: <span className="font-medium">{ROOMS[2].name}</span>
                  </button>
                  <hr className="border-brand-border my-1" />
                  <button
                    onClick={() => { openWhatsApp(); setIsOpen(false) }}
                    className="text-left text-sm px-3 py-2 rounded-lg bg-brand-gold/10 text-brand-teal font-semibold hover:bg-brand-gold/20 transition-colors"
                  >
                    Open General Chat
                  </button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          <button
            onClick={() => setIsOpen(!isOpen)}
            className="w-14 h-14 rounded-full bg-[#25D366] text-white shadow-lg hover:shadow-xl transition-shadow flex items-center justify-center relative"
            aria-label="WhatsApp"
          >
            <span className="absolute inset-0 rounded-full bg-[#25D366] animate-ping-slow" />
            {isOpen ? <X className="w-6 h-6 relative" /> : <MessageCircle className="w-6 h-6 relative" />}
          </button>
        </div>
      )}
    </AnimatePresence>
  )
}
