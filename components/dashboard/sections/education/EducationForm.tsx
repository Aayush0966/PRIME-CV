import React from 'react'

const EducationForm = ({handleSubmit}: {handleSubmit: (e: React.FormEvent<HTMLFormElement>) => void}) => {

  return (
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
       
      </div>
    </form>  )
}

export default EducationForm