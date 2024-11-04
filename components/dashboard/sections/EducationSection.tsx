import { ArrowRight, Trash2 } from 'lucide-react';
import { useCvData } from '@/lib/CvDataContext';
import { useState } from 'react';

const EducationSection = ({ changeMenu }: { changeMenu: (id: number) => void }) => {
  const { cvData, updateCvData } = useCvData();

  const removeEducation = (index: number) => {
    const updatedEducation = cvData.education.filter((_, i) => i !== index);
    updateCvData({
      education: updatedEducation,
    });
  };

  const ExistingEducation = () => (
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
      education: [...cvData.education, newEducation],
    });

    form.reset();
    changeMenu(3);
  };

  const EducationForm = () => (
    <form onSubmit={handleSubmit} className="p-6 bg-background dark:bg-darkBackground rounded-xl border border-gray-200 dark:border-gray-800 shadow-sm">
    <div className="grid sm:grid-cols-2 lg:grid-cols-2 gap-6">
    <div className="space-y-2">
          <label className="block text-sm font-medium text-secondary dark:text-gray-300">
            School/University
          </label>
          <input
            type="text"
            name="institution"
            required
            className="w-full px-4 py-2.5 rounded-lg border border-gray-200 dark:border-gray-700 bg-background 
                     dark:bg-darkBackground text-secondary dark:text-gray-300 focus:ring-2 focus:ring-primary 
                     focus:border-transparent transition-all duration-200"
            placeholder="Enter institution name"
          />
        </div>
        <div className="space-y-2">
          <label className="block text-sm font-medium text-secondary dark:text-gray-300">
            Degree
          </label>
          <input
            type="text"
            name="degree"
            required
            className="w-full px-4 py-2.5 rounded-lg border border-gray-200 dark:border-gray-700 bg-background 
                     dark:bg-darkBackground text-secondary dark:text-gray-300 focus:ring-2 focus:ring-primary 
                     focus:border-transparent transition-all duration-200"
            placeholder="Enter degree name"
          />
        </div>
        <div className="space-y-2">
          <label className="block text-sm font-medium text-secondary dark:text-gray-300">
            Time Period
          </label>
          <input
            type="text"
            name="period"
            required
            className="w-full px-4 py-2.5 rounded-lg border border-gray-200 dark:border-gray-700 bg-background 
                     dark:bg-darkBackground text-secondary dark:text-gray-300 focus:ring-2 focus:ring-primary 
                     focus:border-transparent transition-all duration-200"
            placeholder="e.g., 2019-2023"
          />
        </div>
        <div className="space-y-2">
          <label className="block text-sm font-medium text-secondary dark:text-gray-300">
            GPA (Optional)
          </label>
          <input
            type="text"
            name="gpa"
            className="w-full px-4 py-2.5 rounded-lg border border-gray-200 dark:border-gray-700 bg-background 
                     dark:bg-darkBackground text-secondary dark:text-gray-300 focus:ring-2 focus:ring-primary 
                     focus:border-transparent transition-all duration-200"
            placeholder="Enter GPA"
          />
        </div>
      </div>

      <div className="mt-8 flex flex-col sm:flex-row gap-3">
        <button 
          type="submit"
          className="flex-1 inline-flex items-center justify-center px-4 py-2.5 bg-primary text-white rounded-lg
                   hover:bg-lightAccent text-sm font-medium transition-colors duration-200"
        >
          Add Education
        </button>
        <button 
          type="button"
          onClick={() => changeMenu(3)}
          className="flex-1 inline-flex items-center justify-center px-4 py-2.5 bg-green-500 text-white rounded-lg
                   hover:bg-green-600 text-sm font-medium transition-colors duration-200 gap-2"
        >
          Next
          <ArrowRight className="w-4 h-4" />
        </button>
      </div>
    </form>
  );

  return (
    <div className="max-w-6xl mx-auto p-4 sm:p-6 lg:p-8">
      <div className="space-y-2 mb-8">
        <h1 className="text-2xl sm:text-3xl font-bold text-primary">
          Education
        </h1>
        <p className="text-sm sm:text-base text-secondary dark:text-gray-400">
          Add your educational background to showcase your academic achievements.
        </p>
      </div>

      {cvData.education.length > 0 && <ExistingEducation />}

      <div className="mt-6">
        <h2 className="text-xl font-semibold text-primary mb-4">Add New Education</h2>
        <EducationForm />
      </div>
    </div>
  );
};

export default EducationSection;