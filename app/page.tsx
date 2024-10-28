import HeroSection from '@/components/HeroSection';
import StepsSection from '@/components/StepsSection';
import BenefitSection from '@/components/BenefitSection';
import Footer from '@/components/Footer';
import AboutSection from '@/components/AboutSection';
import Gallery from '@/components/Gallery';

export default function Home() {
  return (
    <div className="bg-background dark:bg-darkBackground min-h-screen">
     <HeroSection />
     <StepsSection />
     <Gallery />
     <BenefitSection />
     <AboutSection />
     <Footer />
    </div>
  );
}
