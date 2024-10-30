import { Plus, X, Save, MoveRight } from 'lucide-react';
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

      {/* Existing Skills */}
      {user.skills.length > 0 && (
        <div className="mb-8 p-4 bg-background dark:bg-darkBackground rounded-lg border border-gray-200 dark:border-gray-800">
          <h2 className="text-lg font-semibold text-primary mb-3">Current Skills</h2>
          <div className="flex flex-wrap gap-2">
            {user.skills.map((skill, index) => (
              <div
                key={index}
                className="flex items-center  px-3 py-1.5 rounded-full transition-all hover:bg-primary/20 dark:hover:bg-primary/30"
              >
                <span className="text-dark dark:text-gray-200 text-sm font-medium">
                  {skill}
                </span>
                <button
                  onClick={() => handleRemoveSkill(skill)}
                  className="ml-2 text-primary/60 hover:text-red-500 transition-colors"
                  aria-label={`Remove ${skill}`}
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Add New Skill Form */}
      <div className="p-4 bg-background dark:bg-darkBackground rounded-lg border border-gray-200 dark:border-gray-800">
        <h2 className="text-lg font-semibold text-primary mb-3">Add New Skill</h2>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="flex flex-wrap gap-2">
            <input
              type="text"
              name="skill"
              className="flex-1 min-w-[200px] px-4 py-2 rounded-md border border-gray-200 dark:border-gray-700 bg-background dark:bg-darkBackground text-secondary dark:text-gray-300 focus:ring-2 focus:ring-primary focus:border-transparent"
              placeholder="Enter a skill (e.g., React.js, Python, UI Design)"
            />
            <button
              type="submit"
              className="px-4 py-2 bg-primary text-white rounded-md hover:bg-lightAccent transition-colors whitespace-nowrap flex items-center"
            >
              <Plus className="w-4 h-4 mr-2" />
              Add Skill
            </button>
          </div>
        </form>
      </div>

      {/* Navigation Buttons */}
      <div className="mt-6 flex justify-end">
        <button
          onClick={() => changeMenu(6)}
          className="flex items-center px-4 py-2 bg-green-500 text-white rounded-md hover:bg-green-600 transition-colors"
        >
          <MoveRight className="w-4 h-4 mr-2" />
          Next
        </button>
      </div>
    </div>
  );
};

export default SkillSection;
