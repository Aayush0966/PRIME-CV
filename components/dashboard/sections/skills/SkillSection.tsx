import { Plus, X, MoveRight } from 'lucide-react';
import { useCvData } from '@/context/CvDataContext';
import ExistingSkill from './ExistingSkill';
import AddSkill from './AddSkill';

const SkillSection = ({ changeMenu }: { changeMenu: (id: number) => void }) => {
  const { cvData, updateCvData } = useCvData();

  const { hardSkills, softSkills } = cvData;

  const handleAddSkills = (skills: string, type: 'hardSkills' | 'softSkills') => {
    const skillsArray = skills.split(',').map(skill => skill.trim()).filter(skill => skill);
    if (skillsArray.length > 0) {
      updateCvData({
        [type]: [...(cvData[type] || []), ...skillsArray]
      });
    }
  };

  const handleRemoveSkill = (skillToRemove: string, type: 'hardSkills' | 'softSkills') => {
    updateCvData({
      [type]: cvData[type].filter(skill => skill !== skillToRemove)
    });
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>, type: "hardSkills" | "softSkills") => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    const value = formData.get(type) as string;

    if (value.trim()) {
      if (type === 'hardSkills') {
        handleAddSkills(value, 'hardSkills');
      } else {
        handleAddSkills(value, 'softSkills');
      }
    }
  };

  return (
    <div className="p-4 sm:p-6 max-w-4xl mx-auto">
  <h1 className="text-xl sm:text-3xl font-bold text-primary mb-2">Skills</h1>
  <p className="text-xs sm:text-base text-secondary dark:text-gray-400 mb-4 sm:mb-6">
    Add your hard and soft skills.
  </p>

  {hardSkills?.length > 0 && (
    <ExistingSkill skills={hardSkills} handleRemoveSkill={(skill) => handleRemoveSkill(skill, 'hardSkills')} type='hardSkills' />
  )}

  {softSkills?.length > 0 && (
    <ExistingSkill skills={softSkills} handleRemoveSkill={(skill) => handleRemoveSkill(skill, 'softSkills')} type='softSkills' />

  )}

  {/* Add New Hard Skill Form */}
 <AddSkill handleSubmit={(e) => handleSubmit(e, 'hardSkills')} type='hardSkills' />

  {/* Add New Soft Skill Form */}
  <AddSkill handleSubmit={(e) => handleSubmit(e, 'softSkills')} type='softSkills' />


  {/* Navigation Buttons */}
  <div className="mt-4 sm:mt-6 flex justify-end">
    <button
      onClick={() => changeMenu(6)}
      className="px-4 py-2 bg-green-500 text-white rounded-md hover:bg-green-600 transition-colors text-xs sm:text-sm"
    >
      <MoveRight className="w-3 sm:w-4 h-3 sm:h-4 mr-1 sm:mr-2" />
      Next
    </button>
  </div>
</div>

  );
};

export default SkillSection;
