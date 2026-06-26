import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'motion/react'
import { WifiOff } from 'lucide-react'

export default function OfflineIndicator() {
  const [isOffline, setIsOffline] = useState(!navigator.onLine)

  useEffect(() => {
    const onOnline = () => setIsOffline(false)
    const onOffline = () => setIsOffline(true)
    window.addEventListener('online', onOnline)
    window.addEventListener('offline', onOffline)
    return () => {
      window.removeEventListener('online', onOnline)
      window.removeEventListener('offline', onOffline)
    }
  }, [])

  return (
    <AnimatePresence>
      {isOffline && (
        <motion.div
          initial={{ opacity: 0, y: -40 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -40 }}
          transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
          className="fixed top-16 md:top-20 left-0 right-0 z-40"
        >
          <div className="glass rounded-none md:rounded-b-xl mx-0 md:mx-4 border-x-0 md:border-x border-b border-amber-200/30 px-4 py-3">
            <div className="max-w-6xl mx-auto flex items-center gap-2.5 text-amber-800 text-sm">
              <WifiOff className="w-4 h-4 shrink-0" />
              <span>You're offline. Maps, contacts, and guest house info are still available.</span>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
