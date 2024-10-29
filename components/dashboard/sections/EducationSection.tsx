import { Plus, X, Edit2, Save } from 'lucide-react';

interface Education {
  id: string;
  school: string;
  degree: string;
  field: string;
  startDate: string;
  endDate: string;
  description: string;
  gpa?: string;
}

const EducationSection = () => {
  const EducationForm = () => (
    <div className="space-y-4 p-6 bg-background dark:bg-darkBackground rounded-lg border border-gray-200 dark:border-gray-800">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-medium text-secondary dark:text-gray-300 mb-1">
            School/University
          </label>
          <input
            type="text"
            name="school"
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
            Field of Study
          </label>
          <input
            type="text"
            name="field"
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
        <div>
          <label className="block text-sm font-medium text-secondary dark:text-gray-300 mb-1">
            Start Date
          </label>
          <input
            type="date"
            name="startDate"
            className="w-full px-4 py-2 rounded-md border border-gray-200 dark:border-gray-700 bg-background dark:bg-darkBackground text-secondary dark:text-gray-300 focus:ring-2 focus:ring-primary"
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-secondary dark:text-gray-300 mb-1">
            End Date
          </label>
          <input
            type="date"
            name="endDate"
            className="w-full px-4 py-2 rounded-md border border-gray-200 dark:border-gray-700 bg-background dark:bg-darkBackground text-secondary dark:text-gray-300 focus:ring-2 focus:ring-primary"
          />
        </div>
      </div>
      <div>
        <label className="block text-sm font-medium text-secondary dark:text-gray-300 mb-1">
          Description
        </label>
        <textarea
          name="description"
          className="w-full px-4 py-2 rounded-md border border-gray-200 dark:border-gray-700 bg-background dark:bg-darkBackground text-secondary dark:text-gray-300 focus:ring-2 focus:ring-primary"
          rows={4}
        />
      </div>
    </div>
  );

  return (
    <div className="p-6 max-w-4xl mx-auto">
      <h1 className="text-3xl font-bold text-primary mb-2">
        Education
      </h1>
      <p className="text-secondary dark:text-gray-400 mb-6">
        Add your educational background to showcase your academic achievements.
      </p>

      {/* Education List */}
      <div className="space-y-4">
        {/* You'll need to fetch education data server-side */}
      </div>

      {/* Add New Education */}
      <div className="mt-6">
        <EducationForm />
        <div className="mt-4 flex justify-end space-x-2">
          <button className="flex items-center px-4 py-2 bg-primary hover:bg-lightAccent text-white rounded-md transition-colors dark:bg-primary dark:hover:bg-darkAccent">
            <Save className="w-4 h-4 mr-2" />
            Save
          </button>
          <button className="flex items-center px-4 py-2 bg-gray-500 hover:bg-gray-600 text-white rounded-md transition-colors">
            <X className="w-4 h-4 mr-2" />
            Cancel
          </button>
        </div>
      </div>
    </div>
  );
};

export default EducationSection;
