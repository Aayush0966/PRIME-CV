import React from 'react';
import Image from 'next/image';
import { Button } from '@/components/ui/button';
import { Menu } from 'lucide-react';
import Link from 'next/link';

function Header() {
  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-white/70 dark:bg-darkBackground/80 backdrop-blur-lg border-b border-gray-200 dark:border-gray-800/30">
      <div className="max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-12">
        <div className="flex justify-between items-center h-20">
          {/* Logo and Brand */}
          <Link href="/">
          <div className="flex items-center">
            <div className="relative h-10 w-10">
              <Image 
                src="https://img.icons8.com/external-kmg-design-outline-color-kmg-design/32/external-cv-human-resources-kmg-design-outline-color-kmg-design.png" 
                alt="FutureResume Logo" 
                fill
                sizes="(max-width: 768px) 40px, 40px"
                className="rounded-full object-contain"
              />
            </div>
            <span className="ml-3 text-xl sm:text-2xl font-bold text-secondary dark:text-white">
              FutureResume
            </span>
          </div>
          </Link>
          {/* Mobile menu button */}
          <Button variant="ghost" className="md:hidden text-secondary dark:text-white">
            <Menu className="h-6 w-6" />
          </Button>

          {/* Desktop navigation */}
          <nav className="hidden md:flex items-center gap-8">
            <a href="#features" className="text-secondary dark:text-gray-300 hover:text-primary dark:hover:text-primary transition-colors">
              Features
            </a>
            <a href="#templates" className="text-secondary dark:text-gray-300 hover:text-primary dark:hover:text-primary transition-colors">
              Templates
            </a>
            <Link href="/signup">
            <Button 
              variant="outline" 
              className="rounded-full px-6 bg-transparent border-primary text-primary hover:bg-primary hover:text-white dark:border-primary dark:text-primary dark:hover:bg-primary dark:hover:text-white transition-colors duration-300"
            >
              Sign up
            </Button>
            </Link>
            <Link href="/signin">
            <Button 
              className="rounded-full px-6 bg-primary text-white hover:bg-primary/90 dark:bg-primary dark:text-white dark:hover:bg-primary/90 duration-300 transition-all transform hover:scale-105"
            >
              Sign in
            </Button>
            </Link>
          </nav>
        </div>
      </div>
    </header>
  );
}

export default Header;
