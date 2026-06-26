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

function App() {
  return (
    <>
      <OfflineIndicator />
      <Header />
      <main>
        <Hero />
        <AmenitiesGrid />
        <QuickBookTabs />
        <GallerySection />
        <ReviewsFeed />
      </main>
      <Footer />
      <WhatsAppFloatingButton />
      <PwaInstallBanner />
    </>
  )
}

export default App
