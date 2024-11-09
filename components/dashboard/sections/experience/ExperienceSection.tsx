import React, { useState } from 'react'
import { MoveRight, Trash2 } from 'lucide-react';
import { useCvData } from '@/context/CvDataContext';
import ExperienceForm from './ExperienceForm';
import ExistingExperience from './ExistingExperience';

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

  

  return (
    <div className="p-4 sm:p-6 w-full max-w-4xl mx-auto">
      <h1 className="text-2xl sm:text-3xl font-bold text-primary mb-2">
        Work Experience
      </h1>
      <p className="text-sm sm:text-base text-secondary dark:text-gray-400 mb-4 sm:mb-6">
        Add your professional experience to showcase your career journey.
      </p>

      {cvData.experience?.length > 0 && <ExistingExperience removeExperience={(i) => removeExperience(i)} cvData={cvData} />}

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
