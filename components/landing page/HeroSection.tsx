import React from 'react';
import Image from 'next/image';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Users, Star, Briefcase, ArrowRight } from 'lucide-react';
import Header from './Header';
import Link from 'next/link';

function HeroSection() {
  return (
    <div  className="relative min-h-screen bg-gradient-to-b from-background to-background/80 dark:from-[#1A1A1A] dark:to-[#1A1A1A]/80 overflow-hidden">
      {/* Animated background patterns - adjusted for dark mode */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -top-20 -left-20 w-96 h-96 bg-primary/10 dark:bg-primary/5 rounded-full mix-blend-multiply dark:mix-blend-overlay filter blur-xl animate-blob" />
        <div className="absolute top-20 -right-20 w-96 h-96 bg-purple-300/10 dark:bg-purple-500/5 rounded-full mix-blend-multiply dark:mix-blend-overlay filter blur-xl animate-blob animation-delay-2000" />
        <div className="absolute -bottom-32 left-40 w-96 h-96 bg-pink-300/10 dark:bg-pink-500/5 rounded-full mix-blend-multiply dark:mix-blend-overlay filter blur-xl animate-blob animation-delay-4000" />
      </div>

      <div className="relative max-w-[1800px] mx-auto px-4 sm:px-6 lg:px-12 pt-8">
        <Header />

        <div className="relative py-8 sm:py-12 lg:py-20">
          <div className="flex py-8 flex-col lg:flex-row items-center justify-between gap-12 lg:gap-20">
            {/* Left Content */}
            <div className="flex-1 max-w-3xl text-center lg:text-left">
              <Badge variant="destructive" className="mb-6 px-6 py-1.5 text-sm font-medium dark:bg-white/10">
                🚀 Trusted by 10,000+ professionals
              </Badge>
              
              <h1 className="text-4xl sm:text-5xl lg:text-6xl xl:text-7xl font-bold tracking-tight text-secondary dark:text-white leading-tight">
                Create a <span className="text-primary">resume</span> that<br className="hidden sm:block" />
                secures your <span className="text-primary">dream job</span>
              </h1>
              
              <p className="mt-6 sm:mt-8 text-lg sm:text-xl text-secondary/80 dark:text-gray-300 max-w-2xl mx-auto lg:mx-0">
                Build an ATS-friendly resume that stands out and gets you noticed.
                Our AI-powered platform helps you craft the perfect resume in minutes.
              </p>

              <div className="mt-8 sm:mt-12 flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4 sm:gap-6">
                <Link href="/signup">
                  <Button className="w-full sm:w-auto px-8 sm:px-10 py-6 sm:py-7 bg-primary text-white text-lg sm:text-xl font-semibold rounded-full hover:bg-primary/90 transition-all transform hover:scale-105">
                    Get started free
                    <ArrowRight className="ml-2 h-5 w-5 sm:h-6 sm:w-6" />
                  </Button>
                </Link>
                <a href="#templates">
                <Button variant="outline" className="w-full text-gray-800 sm:w-auto px-8 sm:px-10 py-6 sm:py-7 text-lg sm:text-xl rounded-full dark:border-white/20 dark:hover:bg-white/10">
                  View templates
                </Button>
                </a>
              </div>

              <div className="mt-12 sm:mt-16 grid grid-cols-1 sm:grid-cols-3 gap-6 sm:gap-12 text-secondary/80 dark:text-gray-300 max-w-2xl mx-auto lg:mx-0">
                <div className="flex items-center justify-center lg:justify-start gap-3">
                  <Users className="h-6 w-6 text-primary" />
                  <span className="text-lg">10k+ Users</span>
                </div>
                <div className="flex items-center justify-center lg:justify-start gap-3">
                  <Star className="h-6 w-6 text-primary" />
                  <span className="text-lg">4.9/5 Rating</span>
                </div>
                <div className="flex items-center justify-center lg:justify-start gap-3">
                  <Briefcase className="h-6 w-6 text-primary" />
                  <span className="text-lg">98% Success rate</span>
                </div>
              </div>
            </div>

            {/* Right Content - Adjusted for dark mode */}
            <div className="flex-1 relative w-full max-w-xl lg:max-w-2xl mt-8 lg:mt-0">
              <div className="relative w-full aspect-square">
              <Image 
                src="/cv.svg" 
                alt="Professional Resume" 
                fill
                sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 40vw"
                style={{ objectFit: 'contain' }}
                className="drop-shadow-2xl animate-float dark:brightness-90"
                priority // Add this line
              />

                {/* Decorative elements - adjusted for dark mode */}
                <div className="absolute inset-0 bg-gradient-to-br from-primary/20 to-purple-500/20 dark:from-primary/10 dark:to-purple-500/10 rounded-full filter blur-3xl opacity-30 animate-pulse" />
                <div className="absolute -top-8 -left-8 w-72 sm:w-96 h-72 sm:h-96 bg-primary/5 dark:bg-primary/3 rounded-full animate-pulse" />
                <div className="absolute -bottom-16 -right-16 w-72 sm:w-96 h-72 sm:h-96 bg-purple-500/5 dark:bg-purple-500/3 rounded-full animate-pulse delay-300" />
              </div>

              {/* Feature cards - Adjusted for dark mode */}
              <div className="absolute -right-4 lg:-right-8 top-1/4 bg-white dark:bg-gray-800/90 p-4 sm:p-6 rounded-xl shadow-lg dark:shadow-black/30 transform rotate-3 animate-float delay-100">
                <div className="flex items-center gap-3">
                  <div className="h-3 sm:h-4 w-3 sm:w-4 bg-green-500 rounded-full" />
                  <span className="text-sm sm:text-base font-medium dark:text-white">ATS Optimized</span>
                </div>
              </div>
              <div className="absolute -left-4 lg:-left-8 bottom-1/4 bg-white dark:bg-gray-800/90 p-4 sm:p-6 rounded-xl shadow-lg dark:shadow-black/30 transform -rotate-3 animate-float delay-200">
                <div className="flex items-center gap-3">
                  <div className="h-3 sm:h-4 w-3 sm:w-4 bg-blue-500 rounded-full" />
                  <span className="text-sm sm:text-base font-medium dark:text-white">AI Powered</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default HeroSection;