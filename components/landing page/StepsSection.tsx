import React from 'react';
import Image from 'next/image';
import { ArrowRight } from 'lucide-react';
import Link from 'next/link';

function StepsSection() {
  const steps = [
    {
      title: 'Pick a Template',
      description: 'Choose from our wide range of professional templates designed to impress.',
      image: '/pick-template.svg',
      position: 'start',
    },
    {
      title: 'Customize Your Layout',
      description: 'Tailor the design to match your personal brand and professional goals.',
      image: '/customize-layout.svg',
      position: 'middle',
    },
    {
      title: 'Hit Download',
      description: 'Get your polished, ATS-friendly resume instantly in any format.',
      image: '/download-cv.svg',
      position: 'end',
    },
  ];

  return (
    <section className="relative py-24 md:py-32 bg-gradient-to-b from-background to-background/80 dark:from-[#1A1A1A] dark:to-[#1A1A1A]/80 overflow-hidden">
      {/* Enhanced animated background patterns */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-0 left-0 w-[600px] h-[600px] bg-primary/5 dark:bg-primary/10 rounded-full mix-blend-multiply dark:mix-blend-overlay filter blur-3xl animate-blob" />
        <div className="absolute bottom-0 right-0 w-[600px] h-[600px] bg-purple-300/5 dark:bg-purple-500/10 rounded-full mix-blend-multiply dark:mix-blend-overlay filter blur-2xl animate-blob animation-delay-2000" />
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-4xl sm:text-5xl font-bold text-center mb-20 text-secondary dark:text-white">
          Create Your Resume in <span className="text-primary">Three Steps</span>
        </h2>

        <div className="relative">
          {/* Timeline */}
          <div className="absolute left-1/2 top-0 bottom-0 w-0.5 bg-primary/20 dark:bg-primary/10 transform -translate-x-1/2 hidden lg:block" />

          {steps.map((step, index) => (
            <div key={index} className="mb-24 last:mb-0">
              <div className={`flex flex-col lg:flex-row items-center ${index % 2 === 0 ? 'lg:flex-row-reverse' : ''}`}>
                <div className="w-full lg:w-1/2 mb-8 lg:mb-0">
                  <div className="relative w-72 h-72 mx-auto">
                    <div className="absolute inset-0 bg-gradient-to-br from-primary/10 to-purple-500/10 dark:from-primary/5 dark:to-purple-500/5 rounded-full filter blur-xl animate-pulse" />
                    <Image
                      src={step.image}
                      alt={step.title}
                      fill
                      sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                      style={{ objectFit: 'contain' }}
                      className="drop-shadow-xl dark:brightness-90 transition-all duration-500 hover:scale-105"
                    />
                  </div>
                </div>
                <div className="w-full lg:w-1/2 lg:px-12">
                  <div className="bg-white dark:bg-gray-800/90 rounded-2xl shadow-xl dark:shadow-2xl dark:shadow-black/30 p-8 transition-all duration-300 hover:shadow-2xl hover:shadow-primary/10">
                    <div className="flex items-center mb-4">
                      <div className="w-12 h-12 bg-primary text-white rounded-full flex items-center justify-center text-2xl font-bold mr-4">
                        {index + 1}
                      </div>
                      <h3 className="text-2xl font-bold text-secondary dark:text-white">
                        {step.title}
                      </h3>
                    </div>
                    <p className="text-lg text-secondary/80 dark:text-gray-300">
                      {step.description}
                    </p>
                  </div>
                </div>
              </div>
              {index < steps.length - 1 && (
                <div className="hidden lg:block absolute left-1/2 transform -translate-x-1/2 mt-8">
                  <div className="w-10 h-10 bg-primary rounded-full flex items-center justify-center animate-bounce">
                    <ArrowRight className="text-white w-6 h-6 transform rotate-90" />
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>

        {/* Enhanced CTA section */}
        <div className="mt-32 text-center">
          <Link href="/signup">
          <button className="group relative px-10 py-5 bg-primary text-white text-xl font-semibold rounded-full transition-all duration-300 transform hover:scale-105 hover:shadow-xl hover:shadow-primary/20 overflow-hidden">
            <span className="relative z-10 flex items-center justify-center">
              Start Building Now
              <ArrowRight className="ml-2 h-6 w-6 transition-transform duration-300 group-hover:translate-x-1" />
            </span>
            <div className="absolute inset-0 bg-gradient-to-r from-primary to-primary/80 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
          </button>
          </Link>
        </div>
      </div>
    </section>
  );
}

export default StepsSection;
