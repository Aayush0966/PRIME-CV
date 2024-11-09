'use client'

import { X } from 'lucide-react'
import React from 'react'

type ExistingSkillProps = {
  skills: string[];
  handleRemoveSkill: (skill: string, type: string) => void;
  type: string;
};

function ExistingSkill({skills, handleRemoveSkill, type}: ExistingSkillProps) {
  return (
<div className="mb-6 p-3 sm:p-4 bg-background dark:bg-darkBackground rounded-lg border border-gray-200 dark:border-gray-800">
      <h2 className="text-md sm:text-lg font-semibold text-primary mb-2 sm:mb-3">{type === 'hardSkills'? 'Hard': 'Soft'} Skills</h2>
      <div className="flex flex-wrap gap-1 sm:gap-2">
        {skills.map((skill, index) => (
          <div
            key={index}
            className="flex items-center px-2 sm:px-3 py-1 rounded-full transition-all hover:bg-primary/20 dark:hover:bg-primary/30"
          >
            <span className="text-xs sm:text-sm text-dark dark:text-gray-200 font-medium">
              {skill}
            </span>
            <button
              onClick={() => handleRemoveSkill(skill, type)}
              className="ml-1 sm:ml-2 text-primary/60 hover:text-red-500 transition-colors"
              aria-label={`Remove ${skill}`}
            >
              <X className="w-3 h-3 sm:w-3.5 sm:h-3.5" />
            </button>
          </div>
        ))}
      </div>
    </div>  )
}

export default ExistingSkill