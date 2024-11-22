import { useState } from 'react';
import { Plus } from 'lucide-react';

interface AddLanguageSkillProps {
  onAdd: (name: string, level: string) => void;
}

const AddLanguageSkill = ({ onAdd }: AddLanguageSkillProps) => {
  const [name, setName] = useState('');
  const [level, setLevel] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (name.trim() && level.trim()) {
      onAdd(name.trim(), level.trim());
      setName('');
      setLevel('');
    }
  };

  const proficiencyLevels = [
    'Basic',
    'Intermediate',
    'Advanced',
    'Fluent',
    'Native'
  ];

  return (
    <div className="p-3 sm:p-4 bg-background dark:bg-darkBackground rounded-lg border border-gray-200 dark:border-gray-800 mb-4">
      <h2 className="text-md sm:text-lg font-semibold text-primary mb-2 sm:mb-3">Add Language Skill</h2>
      <form onSubmit={handleSubmit} className="space-y-3 sm:space-y-4">
        <div className="flex flex-col sm:flex-row gap-2">
          <input
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Language name"
            required
            className="w-full sm:flex-1 px-3 py-2 rounded-md border border-gray-200 dark:border-gray-700 bg-background dark:bg-darkBackground text-xs sm:text-sm text-secondary dark:text-gray-300 focus:ring-2 focus:ring-primary focus:border-transparent"
          />
          <select
            value={level}
            onChange={(e) => setLevel(e.target.value)}
            required
            className="w-full sm:flex-1 px-3 py-2 rounded-md border border-gray-200 dark:border-gray-700 bg-background dark:bg-darkBackground text-xs sm:text-sm text-secondary dark:text-gray-300 focus:ring-2 focus:ring-primary focus:border-transparent"
          >
            <option value="">Select proficiency level</option>
            {proficiencyLevels.map((level) => (
              <option key={level} value={level}>{level}</option>
            ))}
          </select>
          <button
            type="submit"
            className="px-4 py-2 bg-primary text-white rounded-md hover:bg-lightAccent transition-colors flex items-center justify-center text-xs sm:text-sm"
          >
            <Plus className="w-3 sm:w-4 h-3 sm:h-4 mr-1 sm:mr-2" />
            Add Language
          </button>
        </div>
      </form>
    </div>
  );
};

export default AddLanguageSkill;