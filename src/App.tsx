import { useState, useCallback } from 'react'
import Header from './components/Header'
import Hero from './components/Hero'
import AmenitiesGrid from './components/AmenitiesGrid'
import QuickBookTabs from './components/QuickBookTabs'
import GallerySection from './components/GallerySection'
import ReviewsFeed from './components/ReviewsFeed'
import Footer from './components/Footer'
import WhatsAppFloatingButton from './components/WhatsAppFloatingButton'
import PwaInstallBanner from './components/PwaInstallBanner'
import OfflineIndicator from './components/OfflineIndicator'
import BookingModal from './components/BookingModal'
import type { Room } from './types'

function App() {
  const [bookingOpen, setBookingOpen] = useState(false)
  const [bookingDefaults, setBookingDefaults] = useState<{ room?: Room; checkIn?: Date; checkOut?: Date; guests?: number }>({})

  const openBooking = useCallback((opts?: { room?: Room; checkIn?: Date; checkOut?: Date; guests?: number }) => {
    setBookingDefaults(opts || {})
    setBookingOpen(true)
  }, [])

  return (
    <>
      <OfflineIndicator />
      <Header />
      <main>
        <Hero onOpenBooking={openBooking} />
        <AmenitiesGrid />
        <QuickBookTabs onOpenBooking={openBooking} />
        <GallerySection />
        <ReviewsFeed />
      </main>
      <Footer />
      <WhatsAppFloatingButton />
      <PwaInstallBanner />
      <BookingModal
        isOpen={bookingOpen}
        onClose={() => setBookingOpen(false)}
        defaultRoom={bookingDefaults.room}
        defaultCheckIn={bookingDefaults.checkIn}
        defaultCheckOut={bookingDefaults.checkOut}
        defaultGuests={bookingDefaults.guests}
      />
    </>
  )
}

export default App
