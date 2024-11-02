import { Plus, X, MoveRight } from 'lucide-react';
import { useCvData } from '@/lib/CvDataContext';

const SkillSection = ({ changeMenu }: { changeMenu: (id: number) => void }) => {
  const { cvData, updateCvData } = useCvData();

  const handleAddHardSkill = (hardSkill: string) => {
    if (hardSkill.trim()) {
      updateCvData({
        hardSkills: [...(cvData.hardSkills || []), hardSkill.trim()]
      });
    }
  };

  const handleRemoveHardSkill = (hardSkillToRemove: string) => {
    updateCvData({
      hardSkills: cvData.hardSkills.filter(skill => skill !== hardSkillToRemove)
    });
  };

  const handleAddSoftSkill = (softSkill: string) => {
    if (softSkill.trim()) {
      updateCvData({
        softSkills: [...(cvData.softSkills || []), softSkill.trim()]
      });
    }
  };

  const handleRemoveSoftSkill = (softSkillToRemove: string) => {
    updateCvData({
      softSkills: cvData.softSkills.filter(skill => skill !== softSkillToRemove)
    });
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    const type = (e.target as HTMLFormElement).getAttribute('data-type');
    const value = formData.get(type as string) as string;
    
    if (value.trim()) {
      if (type === 'hardSkill') {
        handleAddHardSkill(value.trim());
      } else if (type === 'softSkill') {
        handleAddSoftSkill(value.trim());
      }
      (e.target as HTMLFormElement).reset();
    }
  };

  return (
    <div className="p-6 max-w-4xl mx-auto">
      <h1 className="text-3xl font-bold text-primary mb-2">
        Skills
      </h1>
      <p className="text-secondary dark:text-gray-400 mb-6">
        Add your hard and soft skills.
      </p>

      {/* Existing Hard Skills */}
      {cvData.hardSkills?.length > 0 && (
        <div className="mb-8 p-4 bg-background dark:bg-darkBackground rounded-lg border border-gray-200 dark:border-gray-800">
          <h2 className="text-lg font-semibold text-primary mb-3">Hard Skills</h2>
          <div className="flex flex-wrap gap-2">
            {cvData.hardSkills.map((skill, index) => (
              <div
                key={index}
                className="flex items-center px-3 py-1.5 rounded-full transition-all hover:bg-primary/20 dark:hover:bg-primary/30"
              >
                <span className="text-dark dark:text-gray-200 text-sm font-medium">
                  {skill}
                </span>
                <button
                  onClick={() => handleRemoveHardSkill(skill)}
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

      {/* Existing Soft Skills */}
      {cvData.softSkills?.length > 0 && (
        <div className="mb-8 p-4 bg-background dark:bg-darkBackground rounded-lg border border-gray-200 dark:border-gray-800">
          <h2 className="text-lg font-semibold text-primary mb-3">Soft Skills</h2>
          <div className="flex flex-wrap gap-2">
            {cvData.softSkills.map((skill, index) => (
              <div
                key={index}
                className="flex items-center px-3 py-1.5 rounded-full transition-all hover:bg-primary/20 dark:hover:bg-primary/30"
              >
                <span className="text-dark dark:text-gray-200 text-sm font-medium">
                  {skill}
                </span>
                <button
                  onClick={() => handleRemoveSoftSkill(skill)}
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

      {/* Add New Hard Skill Form */}
      <div className="p-4 bg-background dark:bg-darkBackground rounded-lg border border-gray-200 dark:border-gray-800 mb-4">
        <h2 className="text-lg font-semibold text-primary mb-3">Add New Hard Skill</h2>
        <form onSubmit={handleSubmit} data-type="hardSkill" className="space-y-4">
          <div className="flex flex-wrap gap-2">
            <input
              type="text"
              name="hardSkill"
              className="flex-1 min-w-[200px] px-4 py-2 rounded-md border border-gray-200 dark:border-gray-700 bg-background dark:bg-darkBackground text-secondary dark:text-gray-300 focus:ring-2 focus:ring-primary focus:border-transparent"
              placeholder="Enter a hard skill (e.g., Docker, AWS, MongoDB)"
            />
            <button
              type="submit"
              className="px-4 py-2 bg-primary text-white rounded-md hover:bg-lightAccent transition-colors whitespace-nowrap flex items-center"
            >
              <Plus className="w-4 h-4 mr-2" />
              Add Hard Skill
            </button>
          </div>
        </form>
      </div>

      {/* Add New Soft Skill Form */}
      <div className="p-4 bg-background dark:bg-darkBackground rounded-lg border border-gray-200 dark:border-gray-800">
        <h2 className="text-lg font-semibold text-primary mb-3">Add New Soft Skill</h2>
        <form onSubmit={handleSubmit} data-type="softSkill" className="space-y-4">
          <div className="flex flex-wrap gap-2">
            <input
              type="text"
              name="softSkill"
              className="flex-1 min-w-[200px] px-4 py-2 rounded-md border border-gray-200 dark:border-gray-700 bg-background dark:bg-darkBackground text-secondary dark:text-gray-300 focus:ring-2 focus:ring-primary focus:border-transparent"
              placeholder="Enter a soft skill (e.g., Leadership, Communication)"
            />
            <button
              type="submit"
              className="px-4 py-2 bg-primary text-white rounded-md hover:bg-lightAccent transition-colors whitespace-nowrap flex items-center"
            >
              <Plus className="w-4 h-4 mr-2" />
              Add Soft Skill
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
