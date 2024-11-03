import { ArrowRight, Trash2 } from 'lucide-react';
import { useCvData } from '@/lib/CvDataContext';
import { useState } from 'react';

const EducationSection = ({changeMenu}: {changeMenu: (id: number) => void}) => {
  const {cvData, updateCvData} = useCvData();

  const removeEducation = (index: number) => {
    const updatedEducation = cvData.education.filter((_, i) => i !== index);
    updateCvData({
      education: updatedEducation
    });
  };

  const ExistingEducation = () => (
    <div className="space-y-4 mb-6 h-full bg-background dark:bg-darkBackground">
      {cvData.education.map((edu, index) => (
        <div key={index} className="p-4 h-full bg-background dark:bg-darkBackground rounded-lg border border-gray-200 dark:border-gray-800">
          <div className="flex justify-between items-start">
            <div>
              <h3 className="font-semibold text-primary">{edu.institution}</h3>
              <p className="text-secondary dark:text-gray-300">{edu.degree}</p>
              <div className="flex gap-4 mt-1 text-sm text-secondary dark:text-gray-400">
                <span>{edu.period}</span>
                {edu.gpa && <span>GPA: {edu.gpa}</span>}
              </div>
            </div>
            <button
              onClick={() => removeEducation(index)}
              className="p-2 text-gray-500 hover:text-red-500 transition-colors"
              aria-label="Remove education"
            >
              <Trash2 className="w-4 h-4" />
            </button>
          </div>
        </div>
      ))}
    </div>
  );

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const form = e.target as HTMLFormElement;
    const formData = new FormData(form);
    
    const newEducation = {
      institution: formData.get('institution') as string,
      degree: formData.get('degree') as string,
      period: formData.get('period') as string,
      gpa: formData.get('gpa') as string,
    };

    updateCvData({
      education: [...cvData.education, newEducation]
    });
    
    changeMenu(3);
  };

  const EducationForm = () => (
    <form onSubmit={handleSubmit} className="space-y-4 p-6 bg-background dark:bg-darkBackground rounded-lg border border-gray-200 dark:border-gray-800">
      <div className="flex flex-wrap gap-4">
        <div className="flex-1 min-w-[240px]">
          <label className="block text-sm font-medium text-secondary dark:text-gray-300 mb-1">
            School/University
          </label>
          <input
            type="text"
            name="institution"
            className="w-full px-4 py-2 rounded-md border border-gray-200 dark:border-gray-700 bg-background dark:bg-darkBackground text-secondary dark:text-gray-300 focus:ring-2 focus:ring-primary"
          />
        </div>
        <div className="flex-1 min-w-[240px]">
          <label className="block text-sm font-medium text-secondary dark:text-gray-300 mb-1">
            Degree
          </label>
          <input
            type="text"
            name="degree"
            className="w-full px-4 py-2 rounded-md border border-gray-200 dark:border-gray-700 bg-background dark:bg-darkBackground text-secondary dark:text-gray-300 focus:ring-2 focus:ring-primary"
          />
        </div>
        <div className="flex-1 min-w-[240px]">
          <label className="block text-sm font-medium text-secondary dark:text-gray-300 mb-1">
            Time Period
          </label>
          <input
            type="text"
            name="period"
            placeholder="e.g., 2019-2023"
            className="w-full px-4 py-2 rounded-md border border-gray-200 dark:border-gray-700 bg-background dark:bg-darkBackground text-secondary dark:text-gray-300 focus:ring-2 focus:ring-primary"
          />
        </div>
        <div className="flex-1 min-w-[240px]">
          <label className="block text-sm font-medium text-secondary dark:text-gray-300 mb-1">
            GPA (Optional)
          </label>
          <input
            type="text"
            name="gpa"
            className="w-full px-4 py-2 rounded-md border border-gray-200 dark:border-gray-700 bg-background dark:bg-darkBackground text-secondary dark:text-gray-300 focus:ring-2 focus:ring-primary"
          />
        </div>
      </div>
      <div className="mt-4 flex flex-col sm:flex-row justify-end space-y-2 sm:space-y-0 sm:space-x-2">
        <button 
          type="submit"
          className="w-full sm:w-auto flex items-center justify-center px-3 sm:px-4 py-1.5 sm:py-2 bg-primary text-white rounded-md hover:bg-lightAccent text-sm sm:text-base"
        >
          Add Education
        </button>
        <button 
          type="button"
          onClick={() => changeMenu(3)}
          className="w-full sm:w-auto flex items-center justify-center px-3 sm:px-4 py-1.5 sm:py-2 bg-green-500 text-white rounded-md hover:bg-green-600 text-sm sm:text-base"
        >
          <ArrowRight className="w-3 h-3 sm:w-4 sm:h-4 mr-1.5 sm:mr-2" />
          Next
        </button>
      </div>
    </form>
  );

  return (
    <div className="p-6 max-w-4xl mx-auto">
      <h1 className="text-3xl font-bold text-primary mb-2">
        Education
      </h1>
      <p className="text-secondary dark:text-gray-400 mb-6">
        Add your educational background to showcase your academic achievements.
      </p>

      {cvData.education.length > 0 && <ExistingEducation />}
      
      <div className="mt-6">
        <h2 className="text-xl font-semibold text-primary mb-4">Add New Education</h2>
        <EducationForm />
      </div>
    </div>
  );
};

export default EducationSection;
