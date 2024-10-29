import { Plus, X, Save } from 'lucide-react';
import { useUser } from '@/lib/UserContext';

const SkillSection = ({ changeMenu }: { changeMenu: (id: number) => void }) => {
  const { user, updateUser } = useUser();

  const handleAddSkill = (skill: string) => {
    if (skill.trim()) {
      updateUser({
        skills: [...user.skills, skill.trim()]
      });
    }
  };

  const handleRemoveSkill = (skillToRemove: string) => {
    updateUser({
      skills: user.skills.filter(skill => skill !== skillToRemove)
    });
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    const newSkill = formData.get('skill') as string;
    
    if (newSkill.trim()) {
      handleAddSkill(newSkill.trim());
      (e.target as HTMLFormElement).reset();
    }
  };

  return (
    <div className="p-6 max-w-4xl mx-auto">
      <h1 className="text-3xl font-bold text-primary mb-2">
        Skills
      </h1>
      <p className="text-secondary dark:text-gray-400 mb-6">
        Add your technical skills and expertise.
      </p>

      {/* Skills List */}
      <div className="mb-6">
        <div className="flex flex-wrap gap-2">
          {user.skills.map((skill, index) => (
            <div
              key={index}
              className="flex items-center bg-background dark:bg-darkBackground px-3 py-1.5 rounded-full border border-gray-200 dark:border-gray-700"
            >
              <span className="text-secondary dark:text-gray-300 text-sm">
                {skill}
              </span>
              <button
                onClick={() => handleRemoveSkill(skill)}
                className="ml-2 text-gray-500 hover:text-red-500"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          ))}
        </div>
      </div>

      {/* Add New Skill Form */}
      <form onSubmit={handleSubmit} className="space-y-4">
        <div className="flex gap-2">
          <input
            type="text"
            name="skill"
            className="flex-1 px-4 py-2 rounded-md border border-gray-200 dark:border-gray-700 bg-background dark:bg-darkBackground text-secondary dark:text-gray-300 focus:ring-2 focus:ring-primary"
            placeholder="Enter a skill (e.g., React.js)"
          />
          <button
            type="submit"
            className="flex items-center px-4 py-2 bg-primary text-white rounded-md hover:bg-lightAccent"
          >
            <Plus className="w-4 h-4 mr-2" />
            Add
          </button>
        </div>
      </form>

      {/* Navigation Buttons */}
      <div className="mt-6 flex justify-end space-x-2">
        <button
          onClick={() => changeMenu(6)}
          className="flex items-center px-4 py-2 bg-green-500 text-white rounded-md hover:bg-green-600"
        >
          <Save className="w-4 h-4 mr-2" />
          Next
        </button>
      </div>
    </div>
  );
};

export default SkillSection;
