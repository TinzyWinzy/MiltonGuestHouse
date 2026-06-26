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
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 50 }}
          className="fixed bottom-24 right-6 z-30 bg-white rounded-xl shadow-xl border border-brand-border p-4 max-w-xs"
        >
          <button onClick={() => setShow(false)} className="absolute top-2 right-2 text-brand-slate hover:text-brand-charcoal">
            <X className="w-4 h-4" />
          </button>
          <div className="flex items-start gap-3">
            <div className="w-10 h-10 rounded-lg bg-brand-teal flex items-center justify-center text-brand-gold font-serif font-bold shrink-0">M</div>
            <div>
              <p className="text-sm font-semibold text-brand-charcoal mb-1">Install Milton Park Guest House</p>
              <p className="text-xs text-brand-slate mb-3">Access maps, contacts, and info even offline.</p>
              <button
                onClick={handleInstall}
                className="flex items-center gap-1.5 bg-brand-teal text-white text-sm px-4 py-2 rounded-lg font-medium hover:bg-brand-teal-light transition-colors"
              >
                <Download className="w-4 h-4" />
                Save to Home Screen
              </button>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
