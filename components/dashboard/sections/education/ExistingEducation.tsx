import { Trash2 } from 'lucide-react'
import React from 'react'

interface ExistingEducationProps {
  cvData: {
    education: {
      institution: string;
      degree?: string;
      period: string;
      gpa?: string;
    }[];
  };
  removeEducation: (index: number) => void;
}

function ExistingEducation({ cvData, removeEducation }: ExistingEducationProps) {
  return (
<div className="grid gap-4 mb-6">
      {cvData.education.map((edu, index) => (
        <div 
          key={index} 
          className="group relative p-4 bg-background dark:bg-darkBackground rounded-xl border border-gray-200 dark:border-gray-800 
                     hover:shadow-lg transition-all duration-200 ease-in-out"
        >
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
            <div className="flex-1 space-y-1">
              <div className="flex items-start justify-between sm:justify-start gap-4">
                <h3 className="font-semibold text-base sm:text-lg text-primary">{edu.institution}</h3>
                <button
                  onClick={() => removeEducation(index)}
                  className="sm:invisible group-hover:visible p-1.5 text-gray-400 hover:text-red-500 hover:bg-red-50 dark:hover:bg-red-900/20 
                           rounded-full transition-colors"
                  aria-label="Remove education"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
              <p className="text-sm sm:text-base text-secondary dark:text-gray-300">{edu.degree}</p>
              <div className="flex flex-wrap items-center gap-3 text-xs sm:text-sm text-secondary dark:text-gray-400">
                <span className="px-2 py-0.5 bg-gray-100 dark:bg-gray-800 rounded-full">{edu.period}</span>
                {edu.gpa && (
                  <span className="px-2 py-0.5 bg-blue-50 dark:bg-blue-900/20 text-blue-600 dark:text-blue-400 rounded-full">
                    GPA: {edu.gpa}
                  </span>
                )}
              </div>
            </div>
          </div>
        </div>
      ))}
    </div>  )
}

export default ExistingEducation