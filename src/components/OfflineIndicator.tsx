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
          initial={{ opacity: 0, y: -50 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -50 }}
          className="fixed top-16 left-0 right-0 z-40 bg-amber-50 border-b border-amber-200 px-4 py-2"
        >
          <div className="max-w-6xl mx-auto flex items-center gap-2 text-amber-800 text-sm">
            <WifiOff className="w-4 h-4 shrink-0" />
            <span>You're offline. Maps, contacts, and guest house info are still available.</span>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
