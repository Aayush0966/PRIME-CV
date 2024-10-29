import React from 'react'
import { Plus, X, Edit2, Save } from 'lucide-react';

interface Experience {
  id: string;
  company: string;
  position: string;
  location: string;
  startDate: string;
  endDate: string;
  current: boolean;
  description: string;
}

const ExperienceForm = () => (
  <div className="space-y-3 sm:space-y-4 p-4 sm:p-6 bg-background dark:bg-darkBackground rounded-lg border border-gray-200 dark:border-gray-800">
    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
      <div>
        <label className="block text-sm font-medium text-secondary dark:text-gray-300 mb-1">
          Company
        </label>
        <input
          type="text"
          name="company"
          className="w-full px-3 sm:px-4 py-1.5 sm:py-2 text-sm sm:text-base rounded-md border border-gray-200 dark:border-gray-700 bg-background dark:bg-darkBackground text-secondary dark:text-gray-300 focus:ring-2 focus:ring-primary"
          placeholder="Company name"
        />
      </div>

      <div>
        <label className="block text-sm font-medium text-secondary dark:text-gray-300 mb-1">
          Position
        </label>
        <input
          type="text"
          name="position"
          className="w-full px-3 sm:px-4 py-1.5 sm:py-2 text-sm sm:text-base rounded-md border border-gray-200 dark:border-gray-700 bg-background dark:bg-darkBackground text-secondary dark:text-gray-300 focus:ring-2 focus:ring-primary"
          placeholder="Job title"
        />
      </div>

      <div>
        <label className="block text-sm font-medium text-secondary dark:text-gray-300 mb-1">
          Location
        </label>
        <input
          type="text"
          name="location"
          className="w-full px-3 sm:px-4 py-1.5 sm:py-2 text-sm sm:text-base rounded-md border border-gray-200 dark:border-gray-700 bg-background dark:bg-darkBackground text-secondary dark:text-gray-300 focus:ring-2 focus:ring-primary"
          placeholder="City, Country"
        />
      </div>

      <div>
        <label className="block text-sm font-medium text-secondary dark:text-gray-300 mb-1">
          Start Date
        </label>
        <input
          type="date"
          name="startDate"
          className="w-full px-3 sm:px-4 py-1.5 sm:py-2 text-sm sm:text-base rounded-md border border-gray-200 dark:border-gray-700 bg-background dark:bg-darkBackground text-secondary dark:text-gray-300 focus:ring-2 focus:ring-primary"
        />
      </div>

      <div>
        <label className="block text-sm font-medium text-secondary dark:text-gray-300 mb-1">
          End Date
        </label>
        <input
          type="date"
          name="endDate"
          className="w-full px-3 sm:px-4 py-1.5 sm:py-2 text-sm sm:text-base rounded-md border border-gray-200 dark:border-gray-700 bg-background dark:bg-darkBackground text-secondary dark:text-gray-300 focus:ring-2 focus:ring-primary"
        />
      </div>

      <div className="flex items-center space-x-2">
        <input
          type="checkbox"
          name="current"
          className="rounded border-gray-200 dark:border-gray-700 text-primary focus:ring-primary"
        />
        <label className="text-sm font-medium text-secondary dark:text-gray-300">
          I currently work here
        </label>
      </div>
    </div>

    <div>
      <label className="block text-sm font-medium text-secondary dark:text-gray-300 mb-1">
        Description
      </label>
      <textarea
        name="description"
        rows={4}
        className="w-full px-3 sm:px-4 py-1.5 sm:py-2 text-sm sm:text-base rounded-md border border-gray-200 dark:border-gray-700 bg-background dark:bg-darkBackground text-secondary dark:text-gray-300 focus:ring-2 focus:ring-primary"
        placeholder="Describe your responsibilities and achievements..."
      />
    </div>
  </div>
);

const ExperienceSection = () => {
  return (
    <div className="p-4 sm:p-6 w-full max-w-4xl mx-auto">
      <h1 className="text-2xl sm:text-3xl font-bold text-primary mb-2">
        Work Experience
      </h1>
      <p className="text-sm sm:text-base text-secondary dark:text-gray-400 mb-4 sm:mb-6">
        Add your professional experience to showcase your career journey.
      </p>

      {/* Experience List will be populated from server-side data */}
      <div className="space-y-4">
        {/* Experience items will go here */}
      </div>

      {/* Add New Experience Form */}
      <div className="mt-6">
        <button className="w-full sm:w-auto flex items-center justify-center px-3 sm:px-4 py-1.5 sm:py-2 bg-primary text-white rounded-md hover:bg-lightAccent mb-4 text-sm sm:text-base">
          <Plus className="w-3 h-3 sm:w-4 sm:h-4 mr-1.5 sm:mr-2" />
          Add Experience
        </button>

        <ExperienceForm />
        
        <div className="mt-4 flex flex-col sm:flex-row justify-end space-y-2 sm:space-y-0 sm:space-x-2">
          <button className="w-full sm:w-auto flex items-center justify-center px-3 sm:px-4 py-1.5 sm:py-2 bg-green-500 text-white rounded-md hover:bg-green-600 text-sm sm:text-base">
            <Save className="w-3 h-3 sm:w-4 sm:h-4 mr-1.5 sm:mr-2" />
            Save
          </button>
          <button className="w-full sm:w-auto flex items-center justify-center px-3 sm:px-4 py-1.5 sm:py-2 bg-gray-500 text-white rounded-md hover:bg-gray-600 text-sm sm:text-base">
            <X className="w-3 h-3 sm:w-4 sm:h-4 mr-1.5 sm:mr-2" />
            Cancel
          </button>
        </div>
      </div>
    </div>
  );
};

export default ExperienceSection;
