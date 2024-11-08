import { Scale, ChevronLeft, ChevronRight } from 'lucide-react';
import TemplateCard from './TemplateCard';

const Gallery = () => {
  const cvImages: string[] = Array.from(
    { length: 4 },
    (_, i) => `/cv/TemplatesImage${i + 1}.png`
  );

  return (
    <div id='templates' className="relative min-h-[700px] bg-gradient-to-b from-background via-background/95 to-background/90 dark:from-[#1A1A1A] dark:via-[#1A1A1A]/95 dark:to-[#1A1A1A]/90 overflow-hidden py-32 sm:py-32">
      {/* Background elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-40 -right-40 w-[300px] sm:w-[600px] h-[300px] sm:h-[600px] bg-purple-500/10 dark:bg-purple-500/5 rounded-full mix-blend-multiply dark:mix-blend-overlay filter blur-3xl animate-blob animation-delay-2000" />
        <div className="absolute bottom-40 left-1/2 w-[300px] sm:w-[600px] h-[300px] sm:h-[600px] bg-pink-500/10 dark:bg-pink-500/5 rounded-full mix-blend-multiply dark:mix-blend-overlay filter blur-3xl animate-blob animation-delay-4000" />
      </div>

      {/* Header section */}
      <div className="relative max-w-[1800px] mx-auto px-4 sm:px-6 lg:px-12">
        <div className="text-center mb-8 sm:mb-16">
          <div className="flex flex-col sm:flex-row items-center justify-center gap-2 sm:gap-4 mb-4 sm:mb-6">
            <h2 className="text-3xl sm:text-5xl font-bold text-secondary dark:text-white">
              Premium{' '}
              <span className="bg-primary bg-clip-text text-transparent">
                Resume
              </span>
              {' '}Templates
            </h2>
            <Scale className="w-6 h-6 sm:w-8 sm:h-8 text-primary animate-pulse" />
          </div>
          <p className="text-base sm:text-xl text-secondary/80 dark:text-gray-300 max-w-2xl mx-auto px-4">
            Elevate your career with our professionally crafted, ATS-optimized templates
          </p>
        </div>

        {/* Mobile swipe indicator */}
        <div className="flex items-center justify-center gap-2 mb-6 sm:hidden">
          <div className="flex items-center gap-3 px-4 py-2 rounded-full bg-secondary/5 dark:bg-white/5">
            <ChevronLeft className="w-4 h-4 text-primary animate-pulse" />
            <span className="text-sm text-secondary/60 dark:text-white/60">Swipe to explore</span>
            <ChevronRight className="w-4 h-4 text-primary animate-pulse" />
          </div>
        </div>

        {/* Gallery container with snap scroll */}
        <div className="relative w-full">
          {/* Desktop version */}
          <div className="hidden sm:block relative overflow-hidden before:absolute before:left-0 before:top-0 before:z-10 before:h-full before:w-48 before:bg-gradient-to-r before:from-background before:to-transparent before:dark:from-[#1A1A1A] after:absolute after:right-0 after:top-0 after:z-10 after:h-full after:w-48 after:bg-gradient-to-l after:from-background after:to-transparent after:dark:from-[#1A1A1A]">
            <div className="flex gap-8 animate-scroll hover:pause-animation">
              {[...cvImages, ...cvImages].map((src, index) => (
                <TemplateCard key={`desktop-${index}`} src={src} index={index} imageCount={cvImages.length} />
              ))}
            </div>
          </div>

          {/* Mobile version with snap scroll */}
          <div className="sm:hidden relative">
            <div className="overflow-x-auto scrollbar-hide snap-x snap-mandatory flex gap-4 px-4">
              {cvImages.map((src, index) => (
                <div key={`mobile-${index}`} className="snap-center shrink-0 first:pl-4 last:pr-4">
                  <TemplateCard src={src} index={index} imageCount={cvImages.length} />
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Mobile scroll progress indicators */}
        <div className="flex justify-center gap-2 mt-6 sm:hidden">
          {cvImages.map((_, i) => (
            <div
              key={i}
              className={`h-1 rounded-full transition-all duration-300 ${
                i === 0 ? 'w-8 bg-primary' : 'w-4 bg-primary/20'
              }`}
            />
          ))}
        </div>
      </div>
    </div>
  );
};



export default Gallery;