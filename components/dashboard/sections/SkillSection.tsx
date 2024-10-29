import { Plus, X, Edit2, Save } from 'lucide-react';

interface Skill {
  id: string;
  name: string;
  category: string;
  proficiency: number; // 1-5
  yearsOfExperience?: number;
}

const SkillForm = () => (
  <div className="space-y-3 sm:space-y-4 p-4 sm:p-6 bg-background dark:bg-darkBackground rounded-lg border border-gray-200 dark:border-gray-800">
    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
      <div>
        <label className="block text-sm font-medium text-secondary dark:text-gray-300 mb-1">
          Skill Name
        </label>
        <input
          type="text"
          name="name"
          className="w-full px-3 sm:px-4 py-1.5 sm:py-2 text-sm sm:text-base rounded-md border border-gray-200 dark:border-gray-700 bg-background dark:bg-darkBackground text-secondary dark:text-gray-300 focus:ring-2 focus:ring-primary"
          placeholder="e.g., React.js"
        />
      </div>

      <div>
        <label className="block text-sm font-medium text-secondary dark:text-gray-300 mb-1">
          Category
        </label>
        <select
          name="category"
          className="w-full px-3 sm:px-4 py-1.5 sm:py-2 rounded-md border border-gray-200 dark:border-gray-700 bg-background dark:bg-darkBackground text-secondary dark:text-gray-300 focus:ring-2 focus:ring-primary"
        >
          <option value="">Select a category</option>
          <option value="frontend">Frontend Development</option>
          <option value="backend">Backend Development</option>
          <option value="database">Database</option>
          <option value="devops">DevOps</option>
          <option value="mobile">Mobile Development</option>
          <option value="other">Other</option>
        </select>
      </div>

      <div>
        <label className="block text-sm font-medium text-secondary dark:text-gray-300 mb-1">
          Proficiency Level
        </label>
        <select
          name="proficiency"
          className="w-full px-3 sm:px-4 py-1.5 sm:py-2 rounded-md border border-gray-200 dark:border-gray-700 bg-background dark:bg-darkBackground text-secondary dark:text-gray-300 focus:ring-2 focus:ring-primary"
        >
          <option value="1">Beginner</option>
          <option value="2">Elementary</option>
          <option value="3">Intermediate</option>
          <option value="4">Advanced</option>
          <option value="5">Expert</option>
        </select>
      </div>

      <div>
        <label className="block text-sm font-medium text-secondary dark:text-gray-300 mb-1">
          Years of Experience
        </label>
        <input
          type="number"
          name="yearsOfExperience"
          min="0"
          step="0.5"
          className="w-full px-3 sm:px-4 py-1.5 sm:py-2 text-sm sm:text-base rounded-md border border-gray-200 dark:border-gray-700 bg-background dark:bg-darkBackground text-secondary dark:text-gray-300 focus:ring-2 focus:ring-primary"
          placeholder="e.g., 2.5"
        />
      </div>
    </div>
  </div>
);

const SkillSection = () => {
  return (
    <div className="p-6 max-w-4xl mx-auto">
      <h1 className="text-3xl font-bold text-primary mb-2">
        Skills
      </h1>
      <p className="text-secondary dark:text-gray-400 mb-6">
        Add your technical skills and expertise levels.
      </p>

      {/* Skills List will be populated from server-side data */}
      <div className="space-y-4">
        {/* Skill items will go here */}
      </div>

      {/* Add New Skill Form */}
      <div className="mt-6">
        <button className="flex items-center px-4 py-2 bg-primary text-white rounded-md hover:bg-lightAccent mb-4">
          <Plus className="w-4 h-4 mr-2" />
          Add Skill
        </button>

        <SkillForm />
        
        <div className="mt-4 flex justify-end space-x-2">
          <button className="flex items-center px-4 py-2 bg-green-500 text-white rounded-md hover:bg-green-600">
            <Save className="w-4 h-4 mr-2" />
            Save
          </button>
          <button className="flex items-center px-4 py-2 bg-gray-500 text-white rounded-md hover:bg-gray-600">
            <X className="w-4 h-4 mr-2" />
            Cancel
          </button>
        </div>
      </div>
    </div>
  );
};

export default SkillSection;
