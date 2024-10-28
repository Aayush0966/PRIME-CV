import React from 'react';
import Image from 'next/image';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { BookOpen, Users, Gift, Sparkles, Code } from 'lucide-react';

function AboutSection() {
  return (
    <div className="relative py-12 sm:py-16 md:py-20 lg:py-28 bg-gradient-to-b from-background via-background/95 to-background/90 dark:from-[#1A1A1A] dark:via-[#1A1A1A]/95 dark:to-[#1A1A1A]/90 overflow-hidden">
      {/* Background Patterns */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-1/4 left-1/4 w-64 sm:w-96 h-64 sm:h-96 bg-primary/10 dark:bg-primary/5 rounded-full blur-3xl animate-blob" />
        <div className="absolute top-3/4 right-1/4 w-64 sm:w-96 h-64 sm:h-96 bg-purple-300/10 dark:bg-purple-500/5 rounded-full blur-3xl animate-blob animation-delay-2000" />
        <div className="absolute bottom-1/4 left-1/2 w-64 sm:w-96 h-64 sm:h-96 bg-pink-300/10 dark:bg-pink-500/5 rounded-full blur-3xl animate-blob animation-delay-4000" />
      </div>

      <div className="relative max-w-[1800px] mx-auto px-6 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-10 sm:mb-16">
          <h2 className="inline-flex items-center justify-center text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-primary to-purple-600 dark:from-primary dark:to-purple-400">
            <Sparkles className="w-8 h-8 sm:w-10 sm:h-10 md:w-12 md:h-12 mr-2 sm:mr-3 md:mr-4 text-primary" />
            FutureResume
          </h2>
          <p className="mt-3 sm:mt-4 text-lg sm:text-xl md:text-2xl text-secondary/80 dark:text-gray-300">Crafting tomorrow's careers, today.</p>
        </div>

        <div className="flex flex-col lg:flex-row items-center justify-between gap-12 lg:gap-16">
          {/* Left Content */}
          <div className="flex-1 w-full max-w-2xl lg:max-w-none text-center lg:text-left">
            <Badge variant="outline" className="mb-6 sm:mb-8 px-4 sm:px-5 py-1.5 sm:py-2 text-sm sm:text-base font-medium dark:bg-white/10 rounded-full">
              About Our Mission
            </Badge>
            
            <h3 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold tracking-tight text-secondary dark:text-white leading-tight">
              Empowering <span className="text-primary">Careers</span> Through <br className="hidden md:block" />
              <span className="text-primary"> Innovation</span> and Learning
            </h3>
            
            <p className="mt-6 sm:mt-8 text-base sm:text-lg md:text-xl text-secondary/80 dark:text-gray-300 leading-relaxed">
              As a passionate developer, I created FutureResume to simplify professional resume creation. Built with Next.js, Node.js, Tailwind CSS, Shadcn UI, and TypeScript, this tool blends technology with user-focused design, giving every job seeker a chance to stand out.
            </p>

            <div className="mt-10 sm:mt-12 md:mt-16 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8 text-secondary/80 dark:text-gray-300">
              <div className="flex flex-col items-center lg:items-start gap-2 p-3 sm:p-4 rounded-xl bg-white/50 dark:bg-white/5 backdrop-blur-sm transition-all hover:scale-105">
                <BookOpen className="h-6 w-6 sm:h-8 sm:w-8 text-primary" />
                <span className="text-sm sm:text-base font-semibold">AI-Powered Updates</span>
                <p className="text-xs sm:text-sm text-center lg:text-left">Stay ahead with AI-driven resume optimization.</p>
              </div>
              <div className="flex flex-col items-center lg:items-start gap-2 p-3 sm:p-4 rounded-xl bg-white/50 dark:bg-white/5 backdrop-blur-sm transition-all hover:scale-105">
                <Users className="h-6 w-6 sm:h-8 sm:w-8 text-primary" />
                <span className="text-sm sm:text-base font-semibold">Community-Driven</span>
                <p className="text-xs sm:text-sm text-center lg:text-left">Leverage insights from successful job seekers.</p>
              </div>
              <div className="flex flex-col items-center lg:items-start gap-2 p-3 sm:p-4 rounded-xl bg-white/50 dark:bg-white/5 backdrop-blur-sm transition-all hover:scale-105">
                <Gift className="h-6 w-6 sm:h-8 sm:w-8 text-primary" />
                <span className="text-sm sm:text-base font-semibold">Always Free</span>
                <p className="text-xs sm:text-sm text-center lg:text-left">Access all features at no cost, forever.</p>
              </div>
              <div className="flex flex-col items-center lg:items-start gap-2 p-3 sm:p-4 rounded-xl bg-white/50 dark:bg-white/5 backdrop-blur-sm transition-all hover:scale-105">
                <Code className="h-6 w-6 sm:h-8 sm:w-8 text-primary" />
                <span className="text-sm sm:text-base font-semibold">Built with Next.js</span>
                <p className="text-xs sm:text-sm text-center lg:text-left">Modern, efficient, and built to scale.</p>
              </div>
            </div>

            <div className="mt-10 sm:mt-12 md:mt-16">
              <Button className="px-6 sm:px-8 py-3 sm:py-4 bg-primary text-white text-base sm:text-lg font-semibold rounded-full hover:bg-primary/90 transition-all transform hover:scale-105 hover:shadow-lg">
                Start Your Journey
              </Button>
            </div>
          </div>

          {/* Right Content */}
          <div className="flex-1 relative w-full max-w-sm sm:max-w-md lg:max-w-lg xl:max-w-xl">
            <div className="relative w-full aspect-square">
              <Image 
                src="/about.svg" 
                alt="About FutureResume" 
                fill
                sizes="(max-width: 640px) 100vw, (max-width: 768px) 60vw, 40vw"
                style={{ objectFit: 'contain' }}
                className="drop-shadow-2xl animate-float dark:brightness-90"
              />
              <div className="absolute inset-0 bg-gradient-to-br from-primary/20 to-purple-500/20 dark:from-primary/10 dark:to-purple-500/10 rounded-full blur-3xl opacity-30 animate-pulse" />
              <div className="absolute -top-4 -left-4 w-16 sm:w-24 h-16 sm:h-24 bg-yellow-300/30 dark:bg-yellow-500/20 rounded-full animate-pulse" />
              <div className="absolute -bottom-4 -right-4 w-20 sm:w-32 h-20 sm:h-32 bg-pink-300/30 dark:bg-pink-500/20 rounded-full animate-pulse delay-300" />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default AboutSection;
