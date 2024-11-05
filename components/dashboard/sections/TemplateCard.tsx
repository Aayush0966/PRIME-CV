'use client'

import React from 'react'
import Image from 'next/image'
import { Eye, Layout, X, Check } from 'lucide-react'
import { useUser } from '@/context/UserContext'

interface Template {
  id: number;
  imageUrl: string;
  title: string;
}

function TemplateCard({ template }: { template: Template}) {
  const { setPreview, setSelectedTemplate, selectedTemplate } = useUser();
  const [showMobilePreview, setShowMobilePreview] = React.useState(false);

  const isSelected = selectedTemplate === template.id;

  const handlePreview = (id: number) => {
    if (window.innerWidth < 1280) {
      setShowMobilePreview(true);
    } else {
      setPreview(id);
    }
  }

  const handleSelect = (id: number) => {
    if (isSelected) {
      setSelectedTemplate(0);
      localStorage.removeItem('template');
    } else {
      setSelectedTemplate(id);
      localStorage.setItem('template', id.toString());
    }
    setPreview(0);
  }

  return (
    <>
      <div className={`group relative bg-transparent space-y-3 ${isSelected ? 'ring-4 ring-blue-500 rounded-xl' : ''}`}>
        {/* Selected Badge */}
        {isSelected && (
          <div className="absolute -top-2 -right-2 z-10 bg-blue-500 text-white rounded-full p-1.5">
            <Check className="w-4 h-4" />
          </div>
        )}

        {/* Template Image Container */}
        <div className="relative aspect-[3/4] sm:aspect-[4/5] overflow-hidden rounded-xl">
          <Image
            src={template.imageUrl}
            alt={template.title}
            width={500}
            height={500}
            className="w-full h-full object-contain"
          />

          {/* Hover Overlay */}
          <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-all duration-200 flex items-center justify-center">
            <div className="flex flex-col items-center gap-4 sm:gap-2 transform translate-y-6 sm:translate-y-4 group-hover:translate-y-0 transition-all duration-200">
              <button
                onClick={() => handlePreview(template.id)}
                className="min-w-[140px] sm:min-w-40 bg-white/90 backdrop-blur-sm hover:bg-white text-gray-900 px-6 sm:px-5 py-3 sm:py-2 rounded-md text-base sm:text-sm font-medium transition-all duration-200 flex items-center justify-center gap-3 sm:gap-2"
              >
                <Eye className="w-5 h-5 sm:w-4 sm:h-4" />
                <span className="hidden sm:inline">Preview</span>
              </button>
              <button
                onClick={() => handleSelect(template.id)}
                className={`min-w-[140px] sm:min-w-40 ${
                  isSelected 
                    ? 'bg-red-500/90 hover:bg-red-500' 
                    : 'bg-blue-500/90 hover:bg-blue-500'
                } backdrop-blur-sm text-white px-6 sm:px-5 py-3 sm:py-2 rounded-md text-base sm:text-sm font-medium transition-all duration-200 flex items-center justify-center gap-3 sm:gap-2`}
              >
                <Layout className="w-5 h-5 sm:w-4 sm:h-4" />
                <span className="hidden sm:inline">{isSelected ? 'Remove' : 'Use Template'}</span>
              </button>
            </div>
          </div>
        </div>

        {/* Title Below Image */}
        <div className="text-center">
          <h3 className="text-base sm:text-sm font-medium text-gray-900 dark:text-white">
            {template.title}
          </h3>
        </div>
      </div>

      {/* Mobile Preview Modal */}
      {showMobilePreview && (
        <div className="fixed inset-0 bg-black/60 z-50 flex items-center justify-center p-4">
          <div className="relative bg-white dark:bg-gray-800 rounded-2xl max-w-3xl w-full">
            <button
              onClick={() => setShowMobilePreview(false)}
              className="absolute right-4 top-4 p-2 rounded-full bg-gray-100 dark:bg-gray-700 hover:bg-gray-200 dark:hover:bg-gray-600 transition-colors"
            >
              <X className="w-5 h-5 text-gray-600 dark:text-gray-300" />
            </button>
            <div className="p-4">
              <Image
                src={template.imageUrl}
                alt={template.title}
                width={1200}
                height={800}
                className="w-full h-auto rounded-lg"
              />
            </div>
          </div>
        </div>
      )}
    </>
  )
}

export default TemplateCard