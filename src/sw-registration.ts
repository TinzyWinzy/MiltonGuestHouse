import { Workbox } from 'workbox-window'

export function registerServiceWorker(onUpdate?: () => void, onSuccess?: () => void) {
  if ('serviceWorker' in navigator && import.meta.env.PROD) {
    const wb = new Workbox('/sw.js')

    wb.addEventListener('controlling', () => {
      window.location.reload()
    })

    wb.addEventListener('waiting', () => {
      if (confirm('A new version of Milton Park Guest House is available. Update now?')) {
        wb.messageSW({ type: 'SKIP_WAITING' })
      }
    })

    wb.register().then((registration) => {
      if (registration) onSuccess?.()
    }).catch(() => {})
  }
}
