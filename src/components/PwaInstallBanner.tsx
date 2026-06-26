import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'motion/react'
import { Download, X } from 'lucide-react'

export default function PwaInstallBanner() {
  const [deferredPrompt, setDeferredPrompt] = useState<any>(null)
  const [show, setShow] = useState(false)

  useEffect(() => {
    const handler = (e: Event) => {
      e.preventDefault()
      setDeferredPrompt(e)
      setTimeout(() => setShow(true), 30000)
    }
    window.addEventListener('beforeinstallprompt', handler)
    return () => window.removeEventListener('beforeinstallprompt', handler)
  }, [])

  const handleInstall = async () => {
    if (!deferredPrompt) return
    deferredPrompt.prompt()
    const result = await deferredPrompt.userChoice
    if (result.outcome === 'accepted') setShow(false)
    setDeferredPrompt(null)
  }

  return (
    <AnimatePresence>
      {show && deferredPrompt && (
        <motion.div
          initial={{ opacity: 0, y: 32, scale: 0.95 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 32, scale: 0.95 }}
          transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
          className="fixed bottom-24 right-6 z-30 max-w-xs"
        >
          <div className="glass rounded-2xl shadow-glass-lg p-5">
            <button
              onClick={() => setShow(false)}
              className="absolute top-3 right-3 text-text-muted hover:text-text-primary transition-colors"
              aria-label="Dismiss"
            >
              <X className="w-4 h-4" />
            </button>
            <div className="flex items-start gap-3">
              <div className="w-10 h-10 rounded-xl bg-brand-teal flex items-center justify-center text-brand-gold font-serif font-bold shrink-0">
                M
              </div>
              <div>
                <p className="text-sm font-semibold text-text-primary mb-1">Install Milton Park Guest House</p>
                <p className="text-xs text-text-muted mb-3">Access maps, contacts, and info even offline.</p>
                <button
                  onClick={handleInstall}
                  className="flex items-center gap-1.5 bg-brand-teal text-white text-sm px-4 py-2.5 rounded-xl font-medium transition-all duration-300 hover:bg-brand-teal-light hover:shadow-lg hover:shadow-brand-teal/20 active:scale-[0.98]"
                >
                  <Download className="w-4 h-4" />
                  Save to Home Screen
                </button>
              </div>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
