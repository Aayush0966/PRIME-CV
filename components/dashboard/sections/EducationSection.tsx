import { ArrowRight } from 'lucide-react';
import { useUser } from '@/lib/UserContext';
import { useState } from 'react';

const EducationSection = ({changeMenu}: {changeMenu: (id: number) => void}) => {
  const { user, updateUser } = useUser();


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

    updateUser({
      education: [...user.education, newEducation]
    });
    
    changeMenu(3);
  };

  const EducationForm = () => (
    <form onSubmit={handleSubmit} className="space-y-4 p-6 bg-background dark:bg-darkBackground rounded-lg border border-gray-200 dark:border-gray-800">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-medium text-secondary dark:text-gray-300 mb-1">
            School/University
          </label>
          <input
            type="text"
            name="institution"
                      className="w-full px-4 py-2 rounded-md border border-gray-200 dark:border-gray-700 bg-background dark:bg-darkBackground text-secondary dark:text-gray-300 focus:ring-2 focus:ring-primary"
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-secondary dark:text-gray-300 mb-1">
            Degree
          </label>
          <input
            type="text"
            name="degree"
                       className="w-full px-4 py-2 rounded-md border border-gray-200 dark:border-gray-700 bg-background dark:bg-darkBackground text-secondary dark:text-gray-300 focus:ring-2 focus:ring-primary"
          />
        </div>
        <div>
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
        <div>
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
      <div className="mt-4 flex justify-end space-x-2">
        <button 
          type="submit"
          className="flex items-center px-4 py-2 bg-primary hover:bg-lightAccent text-white rounded-md transition-colors dark:bg-primary dark:hover:bg-darkAccent"
        >
          <ArrowRight className="w-4 h-4 mr-2" />
          Save & Continue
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

      <div className="mt-6">
        <EducationForm />
      </div>
    </div>
  );
};

export default EducationSection;
