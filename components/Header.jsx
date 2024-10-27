import React from 'react';
import Image from 'next/image';
import { Button } from '@/components/ui/button';
import { Menu } from 'lucide-react';

function Header() {
  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-white/70 dark:bg-[#1A1A1A]/80 backdrop-blur-lg border-b border-gray-200 dark:border-gray-800/30">
      <div className="max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-12">
        <div className="flex justify-between items-center h-20">
          {/* Logo and Brand */}
          <div className="flex items-center">
            <div className="relative h-10 w-10">
              <Image 
                src="https://img.icons8.com/external-kmg-design-outline-color-kmg-design/32/external-cv-human-resources-kmg-design-outline-color-kmg-design.png" 
                alt="FutureResume Logo" 
                fill
                className="rounded-full object-contain dark:brightness-0 dark:invert"
              />
            </div>
            <span className="ml-3 text-xl sm:text-2xl font-bold text-gray-900 dark:text-white">
              FutureResume
            </span>
          </div>
          
          {/* Mobile menu button */}
          <Button variant="ghost" className="md:hidden text-gray-700 dark:text-gray-200">
            <Menu className="h-6 w-6" />
          </Button>

          {/* Desktop navigation */}
          <nav className="hidden md:flex items-center gap-8">
            <a href="#" className="text-gray-600 dark:text-gray-300 hover:text-gray-900 dark:hover:text-white transition-colors">
              Features
            </a>
            <a href="#" className="text-gray-600 dark:text-gray-300 hover:text-gray-900 dark:hover:text-white transition-colors">
              Templates
            </a>
            <Button 
              variant="outline" 
              className="rounded-full px-6 bg-transparent border-secondary text-secondary hover:bg-secondary hover:text-white dark:border-lightAccent dark:text-lightAccent dark:hover:bg-lightAccent dark:hover:text-darkBackground transition-colors duration-300"
            >
              Sign up
            </Button>
            <Button 
              className="rounded-full px-6 bg-primary text-white hover:bg-opacity-90 dark:bg-lightAccent dark:text-darkBackground dark:hover:bg-opacity-90 transition-all transform hover:scale-105 transition-colors duration-300"
            >
              Sign in
            </Button>
          </nav>
        </div>
      </div>
    </header>
  );
}

export default Header;
