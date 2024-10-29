import React from 'react';

const benefits = [
  {
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" className="h-16 w-16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <rect x="2" y="3" width="20" height="14" rx="2" ry="2"></rect>
        <line x1="8" y1="21" x2="16" y2="21"></line>
        <line x1="12" y1="17" x2="12" y2="21"></line>
      </svg>
    ),
    title: 'Easy to use',
    description: 'The process of writing a resume is substantially sped up and simplified by using our resume builder.',
  },
  {
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" className="h-16 w-16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"></path>
      </svg>
    ),
    title: 'Secure',
    description: 'We respect your privacy & give you control over your content and your data with us.',
  },
  {
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" className="h-16 w-16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <rect x="3" y="3" width="18" height="18" rx="2" ry="2"></rect>
        <line x1="3" y1="9" x2="21" y2="9"></line>
        <line x1="9" y1="21" x2="9" y2="9"></line>
      </svg>
    ),
    title: 'Professional Templates',
    description: 'Our template designs help your resume stand out in a pool of others.',
  },
  {
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" className="h-16 w-16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M18 3a3 3 0 0 0-3 3v12a3 3 0 0 0 3 3 3 3 0 0 0 3-3 3 3 0 0 0 3-3H6a3 3 0 0 0-3-3 3 3 0 0 0-3 3 3 3 0 0 0 3 3h12a3 3 0 0 0 3-3 3 3 0 0 0-3-3z"></path>
      </svg>
    ),
    title: 'Intelligent Design',
    description: 'With us, you won\'t have to bother about the minute details of resume design, such as font choice, layout, etc.',
  },
  {
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" className="h-16 w-16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M16 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"></path>
        <circle cx="8.5" cy="7" r="4"></circle>
        <polyline points="17 11 19 13 23 9"></polyline>
      </svg>
    ),
    title: 'HR-Approved & ATS-Friendly',
    description: 'The core design of our resume templates are HR-approved & accepted by leading organizations.',
  },
  {
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" className="h-16 w-16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <line x1="12" y1="1" x2="12" y2="23"></line>
        <path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"></path>
      </svg>
    ),
    title: 'No Hidden Charges',
    description: 'We\'re upfront about our pricing and our fees. We notify you about any new changes in good time.',
  },
];

function BenefitSection() {
  return (
    <div id='features' className="relative py-24 bg-background dark:bg-[#1A1A1A]">
      {/* Background patterns */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -top-40 -right-40 w-96 h-96 bg-primary/5 dark:bg-primary/3 rounded-full mix-blend-multiply dark:mix-blend-overlay filter blur-xl animate-blob animation-delay-4000" />
        <div className="absolute -bottom-40 -left-40 w-96 h-96 bg-purple-300/5 dark:bg-purple-500/3 rounded-full mix-blend-multiply dark:mix-blend-overlay filter blur-xl animate-blob" />
      </div>

      <div className="relative max-w-[1800px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-20">
          <h2 className="text-4xl sm:text-5xl font-bold text-secondary dark:text-white mb-4">
            Benefits Of Using Our Product
          </h2>
          <p className="text-xl text-primary font-semibold">
            Why Choose Us?
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-16">
          {benefits.map((benefit, index) => (
            <div key={index} className="flex flex-col items-center text-center group">
              <div className="mb-6 text-primary group-hover:text-secondary dark:group-hover:text-white transition-colors duration-300">
                {benefit.icon}
              </div>
              <h3 className="text-2xl font-semibold text-secondary dark:text-white mb-3 group-hover:text-primary transition-colors duration-300">{benefit.title}</h3>
              <p className="text-secondary/80 dark:text-gray-300 text-sm leading-relaxed">{benefit.description}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default BenefitSection;
