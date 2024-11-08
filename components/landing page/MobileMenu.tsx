'use client';

import React, { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Menu, X } from 'lucide-react';
import Link from 'next/link';
import { cn } from '@/lib/utils/utils';

export default function MobileMenu() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="md:hidden">
      <Button 
        variant="ghost" 
        aria-label={isOpen ? 'Close menu' : 'Open menu'} // Adding accessible name for the button
        className="text-secondary dark:text-white"
        onClick={() => setIsOpen(!isOpen)}
      >
        {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
      </Button>

      {/* Mobile menu overlay */}
      <div
        className={cn(
          'fixed bg-background/80 dark:bg-darkBackground/80 z-50 transition-all duration-300',
          isOpen ? 'opacity-100' : 'opacity-0 pointer-events-none'
        )}
        onClick={() => setIsOpen(false)}
      />

      {/* Mobile menu content */}
      <div
        className={cn(
          'fixed right-0 top-[80px] w-full max-w-[300px] h-[calc(100vh-80px)] bg-background dark:bg-darkBackground border-l border-gray-200 dark:border-gray-800/30 p-6 z-50 transition-all duration-300 transform',
          isOpen ? 'translate-x-0' : 'translate-x-full'
        )}
      >
        <nav className="flex flex-col gap-6">
          <a 
            href="#features" 
            className="text-secondary dark:text-gray-300 hover:text-primary dark:hover:text-primary transition-colors text-lg"
            onClick={() => setIsOpen(false)}
          >
            Features
          </a>
          <a 
            href="#templates" 
            className="text-secondary dark:text-gray-300 hover:text-primary dark:hover:text-primary transition-colors text-lg"
            onClick={() => setIsOpen(false)}
          >
            Templates
          </a>
          <div className="flex flex-col gap-4 mt-4">
            <Link href="/signup">
              <Button 
                variant="outline" 
                className="w-full rounded-full px-6 bg-transparent border-primary text-primary hover:bg-primary hover:text-white dark:border-primary dark:text-primary dark:hover:bg-primary dark:hover:text-white transition-colors duration-300"
              >
                Sign up
              </Button>
            </Link>
            <Link href="/signin">
              <Button 
                className="w-full rounded-full px-6 bg-primary text-white hover:bg-primary/90 dark:bg-primary dark:text-white dark:hover:bg-primary/90 duration-300 transition-all transform hover:scale-105"
              >
                Sign in
              </Button>
            </Link>
          </div>
        </nav>
      </div>
    </div>
  );
} 