import { Plus, X, Edit2, Save } from 'lucide-react';

interface Achievement {
  id: string;
  title: string;
  description: string;
  date: string;
  issuer?: string;
  certificateUrl?: string;
}

const AchievementSection = () => {
  const AchievementForm = () => (
    <div className="space-y-4 p-6 bg-background dark:bg-darkBackground rounded-lg border border-gray-200 dark:border-gray-800">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="md:col-span-2">
          <label className="block text-sm font-medium text-secondary dark:text-gray-300 mb-1">
            Achievement Title
          </label>
          <input
            type="text"
            name="title"
            className="w-full px-4 py-2 rounded-md border border-gray-200 dark:border-gray-700 bg-background dark:bg-darkBackground text-secondary dark:text-gray-300 focus:ring-2 focus:ring-primary"
            placeholder="e.g., AWS Certified Solutions Architect"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-secondary dark:text-gray-300 mb-1">
            Date Achieved
          </label>
          <input
            type="date"
            name="date"
            className="w-full px-4 py-2 rounded-md border border-gray-200 dark:border-gray-700 bg-background dark:bg-darkBackground text-secondary dark:text-gray-300 focus:ring-2 focus:ring-primary"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-secondary dark:text-gray-300 mb-1">
            Issuer
          </label>
          <input
            type="text"
            name="issuer"
            className="w-full px-4 py-2 rounded-md border border-gray-200 dark:border-gray-700 bg-background dark:bg-darkBackground text-secondary dark:text-gray-300 focus:ring-2 focus:ring-primary"
            placeholder="e.g., Amazon Web Services"
          />
        </div>

        <div className="md:col-span-2">
          <label className="block text-sm font-medium text-secondary dark:text-gray-300 mb-1">
            Certificate URL
          </label>
          <input
            type="url"
            name="certificateUrl"
            className="w-full px-4 py-2 rounded-md border border-gray-200 dark:border-gray-700 bg-background dark:bg-darkBackground text-secondary dark:text-gray-300 focus:ring-2 focus:ring-primary"
            placeholder="https://credential.net/..."
          />
        </div>

        <div className="md:col-span-2">
          <label className="block text-sm font-medium text-secondary dark:text-gray-300 mb-1">
            Description
          </label>
          <textarea
            name="description"
            rows={4}
            className="w-full px-4 py-2 rounded-md border border-gray-200 dark:border-gray-700 bg-background dark:bg-darkBackground text-secondary dark:text-gray-300 focus:ring-2 focus:ring-primary"
            placeholder="Describe your achievement and its significance..."
          />
        </div>
      </div>
    </div>
  );

  return (
    <div className="p-6 max-w-4xl mx-auto">
      <h1 className="text-3xl font-bold text-primary mb-2">
        Achievements & Certifications
      </h1>
      <p className="text-secondary dark:text-gray-400 mb-6">
        Showcase your professional achievements, certifications, and awards.
      </p>

      <div className="space-y-4">
        {/* Achievement items will go here */}
      </div>

      <div className="mt-6">
        <button className="flex items-center px-4 py-2 bg-primary text-white rounded-md hover:bg-lightAccent dark:hover:bg-darkAccent mb-4 transition-colors">
          <Plus className="w-4 h-4 mr-2" />
          Add Achievement
        </button>

        <AchievementForm />
        
        <div className="mt-4 flex justify-end space-x-2">
          <button className="flex items-center px-4 py-2 bg-primary hover:bg-lightAccent text-white rounded-md transition-colors dark:hover:bg-darkAccent">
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

export default AchievementSection;
