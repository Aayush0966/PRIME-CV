import React from 'react'
import Image from 'next/image'
import { Github, Linkedin, Mail, ExternalLink } from 'lucide-react'
import Link from 'next/link'
import ShinyButton from '../ui/shiny-button'
import { Button } from '../ui/button'

function Footer() {
  return (
    <footer className="bg-white dark:bg-darkBackground border-t border-gray-200 dark:border-gray-800/30">
      <div className="max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-12 py-16">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          {/* Logo and Brand */}
          <div className="flex flex-col items-start">
            <div className="flex items-center">
              <div className="relative h-12 w-12">
                <Image 
                  src="https://img.icons8.com/external-kmg-design-outline-color-kmg-design/32/external-cv-human-resources-kmg-design-outline-color-kmg-design.png" 
                  alt="FutureResume Logo" 
                  fill
                  sizes="(max-width: 768px) 40px, 40px"
                  className="rounded-full object-contain dark:brightness-0 dark:invert"
                />
              </div>
              <span className="ml-3 text-2xl font-bold text-secondary dark:text-white">
                FutureResume
              </span>
            </div>
            <p className="mt-4 text-sm text-gray-600 dark:text-gray-400 max-w-xs">
              Revolutionizing resume creation with AI-powered tools and sleek designs for the modern job seeker.
            </p>
          </div>

          {/* Quick Links */}
          <div className="flex flex-col items-center md:items-start">
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">Explore</h3>
            <ul className="space-y-2 text-center md:text-left">
              {['Home', 'Features', 'Templates', 'About'].map((item) => (
                <li key={item}>
                  <Link 
                    href={`#${item.toLowerCase()}`} 
                    className="text-base text-gray-600 dark:text-gray-400 hover:text-primary dark:hover:text-primary transition-colors relative group inline-block"
                  >
                    {item}
                    <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-primary transition-all group-hover:w-full"></span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div className="flex flex-col items-center md:items-start">
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">Get in Touch</h3>
            <a
              href="https://mail.google.com/mail/?view=cm&fs=1&to=aayushx699@gmail.com"
              target="_blank"
              rel="noopener noreferrer"
            >
              <Button 
                className="w-full md:w-auto mb-4 rounded-full px-6 py-2 bg-primary text-white hover:bg-primary/90 dark:bg-primary dark:text-white dark:hover:bg-primary/90 transition-all transform hover:scale-105 flex items-center justify-center"
              >
                <Mail className="mr-2 h-4 w-4" />
                Contact Me
              </Button>
            </a>

            <div className="flex space-x-4">
              <a 
                href="https://github.com/Aayush0966"
                target="_blank"
                rel="noopener noreferrer"
                className="text-gray-600 dark:text-gray-400 hover:text-primary dark:hover:text-primary transition-colors p-2 rounded-full hover:bg-gray-100 dark:hover:bg-gray-800"
                aria-label="GitHub"
              >
                <Github className="h-6 w-6" />
              </a>
              <a 
                href="https://www.linkedin.com/in/aayush-budhathoki-102954332"
                target="_blank"
                rel="noopener noreferrer"
                className="text-gray-600 dark:text-gray-400 hover:text-primary dark:hover:text-primary transition-colors p-2 rounded-full hover:bg-gray-100 dark:hover:bg-gray-800"
                aria-label="LinkedIn"
              >
                <Linkedin className="h-6 w-6" />
              </a>
              <a 
                href="https://aayushbudhathoki.com.np"
                target="_blank"
                rel="noopener noreferrer"
                className="text-gray-600 dark:text-gray-400 hover:text-primary dark:hover:text-primary transition-colors p-2 rounded-full hover:bg-gray-100 dark:hover:bg-gray-800"
                aria-label="Portfolio"
              >
                <ExternalLink className="h-6 w-6" />
              </a>
            </div>
          </div>
        </div>

        {/* Bottom section */}
        <div className="mt-12 pt-8 border-t border-gray-200 dark:border-gray-800/30 text-center">
          <p className="text-sm text-gray-600 dark:text-gray-400">
            © {new Date().getFullYear()} FutureResume. Designed and built by Aayush Budhathoki. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  )
}

export default Footer
