import { Trash2 } from 'lucide-react';
import React from 'react'

interface ProjectProps {
  cvData: {
    projects: {
      title: string;
      period: string;
      description: string;
      technologies: string[];
    }[];
  };
  removeProject: (index: number) => void;
}

function ExistingProject({ cvData, removeProject }: ProjectProps) {
  return (
<div className="space-y-4 mb-6">
      {cvData.projects.map((project, index) => (
        <div key={index} className="p-4 bg-background dark:bg-darkBackground rounded-lg border border-gray-200 dark:border-gray-800">
          <div className="flex flex-col sm:flex-row sm:justify-between sm:items-start">
            <div className="flex-1 pr-4">
              <div className="flex justify-between items-start">
                <h3 className="font-semibold text-primary">{project.title}</h3>
                <span className="text-sm text-secondary dark:text-gray-400">{project.period}</span>
              </div>
              
              <p className="text-secondary dark:text-gray-300 mt-2">{project.description}</p>
              
              {project.technologies.length > 0 && (
                <div className="flex flex-wrap gap-2 mt-3">
                  {project.technologies.map((tech, i) => (
                    <span 
                      key={i} 
                      className="px-2 py-1 text-xs rounded-full bg-primary/10 text-primary dark:bg-primary/20"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              )}
            </div>
            <button
              onClick={() => removeProject(index)}
              className="p-2 text-gray-500 hover:text-red-500 transition-colors"
              aria-label="Remove project"
            >
              <Trash2 className="w-4 h-4" />
            </button>
          </div>
        </div>
      ))}
    </div>  )
}

export default ExistingProject