'use client'

import React from 'react'
import Image from 'next/image'
import { Eye, Layout } from 'lucide-react'
import { useTemplate } from '@/lib/TemplateContext'

interface Template {
  id: number;
  imageUrl: string;
  title: string;
}

function TemplateCard({ template }: { template: Template }) {

    const { setPreview, setTemplate} = useTemplate();

    const handlePreview = (id: number) => {
        setPreview(id)
      }
    const handleSelect = (id: number) => {
        setTemplate(id)
        setPreview(0)
      }

  return (
    <div
    className="group relative bg-transparent space-y-3"
  >
    {/* Template Image Container */}
    <div className="relative aspect-[3/4] overflow-hidden rounded-xl">
      <Image
        src={template.imageUrl}
        alt={template.title}
        width={500}
        height={500}
        className="w-full h-full object-cover"
      />
      
      {/* Hover Overlay - Simplified */}
      <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-all duration-200 flex items-center justify-center">
        <div className="flex flex-col items-center gap-2 transform translate-y-4 group-hover:translate-y-0 transition-all duration-200">
          
          <button onClick={() => handlePreview(template.id)}  className="min-w-40 bg-white/90 backdrop-blur-sm hover:bg-white text-gray-900 px-5 py-2 rounded-md text-sm font-medium transition-all duration-200 flex items-center justify-center gap-2">
            <Eye className="w-4 h-4" />
            Preview
          </button>
          <button onClick={() => handleSelect(template.id)} className="min-w-40 bg-blue-500/90 backdrop-blur-sm hover:bg-blue-500 text-white px-5 py-2 rounded-md text-sm font-medium transition-all duration-200 flex items-center justify-center gap-2">
            <Layout className="w-4 h-4" />
            Use Template
          </button>
        </div>
      </div>
    </div>

    {/* Title Below Image */}
    <div className="text-center">
      <h3 className="text-base font-medium text-gray-900 dark:text-white">
        {template.title}
      </h3>
    </div>
  </div>
  )
}

export default TemplateCard