import React from 'react'
import HeroSection from './HeroSection'
import StepsSection from './StepsSection'
import Gallery from './Gallery'
import BenefitSection from './BenefitSection'
import AboutSection from './AboutSection'
import Footer from './Footer'

function LandingPage() {
  return (
    <div className="bg-background dark:bg-darkBackground min-h-screen">
    <HeroSection />
    <StepsSection />
    <Gallery />
    <BenefitSection />
    <AboutSection />
    <Footer />
   </div>
  )
}

export default LandingPage