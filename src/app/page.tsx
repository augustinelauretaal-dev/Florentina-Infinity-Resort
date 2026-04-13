import Navbar from '@/components/layout/Navbar'
import Footer from '@/components/layout/Footer'
import Hero from '@/components/sections/Hero'
import About from '@/components/sections/About'
import Amenities from '@/components/sections/Amenities'
import Pricing from '@/components/sections/Pricing'
import Gallery from '@/components/sections/Gallery'
import Reviews from '@/components/sections/Reviews'
import Location from '@/components/sections/Location'
import Contact from '@/components/sections/Contact'
import FloatingButtons from '@/components/ui/FloatingButtons'

export default function Home() {
  return (
    <div className="min-h-screen bg-white">
      <Navbar />
      <Hero />
      <About />
      <Amenities />
      <Pricing />
      <Gallery />
      <Reviews />
      <Location />
      <Contact />
      <Footer />
      <FloatingButtons />
    </div>
  )
}
