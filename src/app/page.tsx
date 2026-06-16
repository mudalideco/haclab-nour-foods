import { HeaderNav } from '@/components/sections/HeaderNav'
import { HeroSection } from '@/components/sections/HeroSection'
import { ProblemSection } from '@/components/sections/ProblemSection'
import { SignatureService } from '@/components/sections/SignatureService'
import { ServicesGrid } from '@/components/sections/ServicesGrid'
import { HowItWorks } from '@/components/sections/HowItWorks'
import { StatsBar } from '@/components/sections/StatsBar'
import { GallerySection } from '@/components/sections/GallerySection'
import { Testimonials } from '@/components/sections/Testimonials'
import { LocationMap } from '@/components/sections/LocationMap'
import { AboutSection } from '@/components/sections/AboutSection'
import { JuiceBarSection } from '@/components/sections/JuiceBarSection'
import { ServiceAreas } from '@/components/sections/ServiceAreas'
import { FAQ } from '@/components/sections/FAQ'
import { ContactSection } from '@/components/sections/ContactSection'
import { Footer } from '@/components/sections/Footer'

export default function Home() {
  return (
    <>
      <HeaderNav />
      <HeroSection />
      <ProblemSection />
      <SignatureService />
      <ServicesGrid />
      <HowItWorks />
      <StatsBar />
      <GallerySection />
      <Testimonials />
      <LocationMap />
      <AboutSection />
      <JuiceBarSection />
      <ServiceAreas />
      <FAQ />
      <ContactSection />
      <Footer />
    </>
  )
}