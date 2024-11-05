import React, { useState } from 'react'
import { MoveRight, Trash2 } from 'lucide-react';
import { useCvData } from '@/context/CvDataContext';

const ExperienceForm = ({ formData, onChange }: { 
  formData: { company: string; period: string; title: string; achievements: string[] },
  onChange: (name: string, value: string | string[]) => void 
}) => (
  <div className="space-y-3 sm:space-y-4 p-4 sm:p-6 bg-background dark:bg-darkBackground rounded-lg border border-gray-200 dark:border-gray-800">
    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
      <div>
        <label className="block text-sm font-medium text-secondary dark:text-gray-300 mb-1">
          Company
        </label>
        <input
          type="text"
          name="company"
          value={formData.company}
          onChange={(e) => onChange('company', e.target.value)}
          className="w-full px-3 sm:px-4 py-1.5 sm:py-2 text-sm sm:text-base rounded-md border border-gray-200 dark:border-gray-700 bg-background dark:bg-darkBackground text-secondary dark:text-gray-300 focus:ring-2 focus:ring-primary"
          placeholder="Company name"
        />
      </div>

      <div>
        <label className="block text-sm font-medium text-secondary dark:text-gray-300 mb-1">
          Job Title
        </label>
        <input
          type="text"
          name="title"
          value={formData.title}
          onChange={(e) => onChange('title', e.target.value)}
          className="w-full px-3 sm:px-4 py-1.5 sm:py-2 text-sm sm:text-base rounded-md border border-gray-200 dark:border-gray-700 bg-background dark:bg-darkBackground text-secondary dark:text-gray-300 focus:ring-2 focus:ring-primary"
          placeholder="Job title"
        />
      </div>

      <div>
        <label className="block text-sm font-medium text-secondary dark:text-gray-300 mb-1">
          Period
        </label>
        <input
          type="text"
          name="period"
          value={formData.period}
          onChange={(e) => onChange('period', e.target.value)}
          className="w-full px-3 sm:px-4 py-1.5 sm:py-2 text-sm sm:text-base rounded-md border border-gray-200 dark:border-gray-700 bg-background dark:bg-darkBackground text-secondary dark:text-gray-300 focus:ring-2 focus:ring-primary"
          placeholder="e.g., 2020-Present"
        />
      </div>
    </div>

    <div>
      <label className="block text-sm font-medium text-secondary dark:text-gray-300 mb-1">
        Achievements
      </label>
      <textarea
        name="achievements"
        value={formData.achievements.join('\n')}
        onChange={(e) => {
          const achievements = e.target.value.split('\n').filter(item => item.trim() !== '');
          onChange('achievements', achievements);
        }}
        rows={4}
        className="w-full px-3 sm:px-4 py-1.5 sm:py-2 text-sm sm:text-base rounded-md border border-gray-200 dark:border-gray-700 bg-background dark:bg-darkBackground text-secondary dark:text-gray-300 focus:ring-2 focus:ring-primary"
        placeholder="List your key achievements (one per line)..."
      />
    </div>
  </div>
);

const ExperienceSection = ({ changeMenu }: { changeMenu: (id: number) => void }) => {
  const { cvData, updateCvData } = useCvData();
  const [formData, setFormData] = useState({ 
    company: '', 
    period: '', 
    title: '', 
    achievements: [] 
  });

  const handleChange = (name: string, value: string | string[]) => {
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleAdd = () => {
    const updatedExperience = [...(cvData.experience || []), formData];
    updateCvData({ experience: updatedExperience });
    // Reset form after adding
    setFormData({ company: '', period: '', title: '', achievements: [] });
  };

  const removeExperience = (index: number) => {
    const updatedExperience = cvData.experience.filter((_, i) => i !== index);
    updateCvData({ experience: updatedExperience });
  };

  // Add this new component to display existing experience
  const ExistingExperience = () => (
    <div className="space-y-4 mb-6">
      {cvData.experience.map((exp, index) => (
        <div key={index} className="p-4 bg-background dark:bg-darkBackground rounded-lg border border-gray-200 dark:border-gray-800">
          <div className="flex justify-between items-start">
            <div className="flex-1">
              <div className="flex justify-between items-start pr-4">
                <h3 className="font-semibold text-primary">{exp.company}</h3>
                <span className="text-sm text-secondary dark:text-gray-400">{exp.period}</span>
              </div>
              <p className="text-secondary dark:text-gray-300 font-medium">{exp.title}</p>
              {exp.achievements.length > 0 && (
                <ul className="mt-2 space-y-1 text-sm text-secondary dark:text-gray-400">
                  {exp.achievements.map((achievement, i) => (
                    <li key={i} className="list-disc ml-4">{achievement}</li>
                  ))}
                </ul>
              )}
            </div>
            <button
              onClick={() => removeExperience(index)}
              className="p-2 text-gray-500 hover:text-red-500 transition-colors"
              aria-label="Remove experience"
            >
              <Trash2 className="w-4 h-4" />
            </button>
          </div>
        </div>
      ))}
    </div>
  );

  return (
    <div className="p-4 sm:p-6 w-full max-w-4xl mx-auto">
      <h1 className="text-2xl sm:text-3xl font-bold text-primary mb-2">
        Work Experience
      </h1>
      <p className="text-sm sm:text-base text-secondary dark:text-gray-400 mb-4 sm:mb-6">
        Add your professional experience to showcase your career journey.
      </p>

      {cvData.experience?.length > 0 && <ExistingExperience />}

      <div className="mt-6">
        <h2 className="text-xl font-semibold text-primary mb-4">Add New Experience</h2>
        <ExperienceForm formData={formData} onChange={handleChange} />
        
        <div className="mt-4 flex flex-col sm:flex-row justify-end space-y-2 sm:space-y-0 sm:space-x-2">
          <button 
            onClick={handleAdd} 
            className="w-full sm:w-auto flex items-center justify-center px-3 sm:px-4 py-1.5 sm:py-2 bg-primary text-white rounded-md hover:bg-lightAccent text-sm sm:text-base"
          >
            Add Experience
          </button>
          <button 
            onClick={() => changeMenu(4)} 
            className="w-full sm:w-auto flex items-center justify-center px-3 sm:px-4 py-1.5 sm:py-2 bg-green-500 text-white rounded-md hover:bg-green-600 text-sm sm:text-base"
          >
            <MoveRight className="w-3 h-3 sm:w-4 sm:h-4 mr-1.5 sm:mr-2" />
            Next
          </button>
        </div>
      </div>
    </div>
  );
};

export default ExperienceSection;
