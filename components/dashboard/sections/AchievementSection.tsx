import { Plus, X, Save } from 'lucide-react';
import { useUser } from '@/lib/UserContext';
import { useState } from 'react';

const AchievementForm = ({ achievement, onChange }: {
  achievement: {
    name: string;
    position: string;
    phone: string;
    email: string;
  },
  onChange: (name: string, value: string) => void
}) => (
  <div className="space-y-4 p-6 bg-background dark:bg-darkBackground rounded-lg border border-gray-200 dark:border-gray-800">
    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
      <div>
        <label className="block text-sm font-medium text-secondary dark:text-gray-300 mb-1">
          Name
        </label>
        <input
          type="text"
          name="name"
          value={achievement.name}
          onChange={(e) => onChange('name', e.target.value)}
          className="w-full px-4 py-2 rounded-md border border-gray-200 dark:border-gray-700 bg-background dark:bg-darkBackground text-secondary dark:text-gray-300 focus:ring-2 focus:ring-primary"
          placeholder="Reference name"
        />
      </div>

      <div>
        <label className="block text-sm font-medium text-secondary dark:text-gray-300 mb-1">
          Position
        </label>
        <input
          type="text"
          name="position"
          value={achievement.position}
          onChange={(e) => onChange('position', e.target.value)}
          className="w-full px-4 py-2 rounded-md border border-gray-200 dark:border-gray-700 bg-background dark:bg-darkBackground text-secondary dark:text-gray-300 focus:ring-2 focus:ring-primary"
          placeholder="Position/Title"
        />
      </div>

      <div>
        <label className="block text-sm font-medium text-secondary dark:text-gray-300 mb-1">
          Phone
        </label>
        <input
          type="tel"
          name="phone"
          value={achievement.phone}
          onChange={(e) => onChange('phone', e.target.value)}
          className="w-full px-4 py-2 rounded-md border border-gray-200 dark:border-gray-700 bg-background dark:bg-darkBackground text-secondary dark:text-gray-300 focus:ring-2 focus:ring-primary"
          placeholder="Contact number"
        />
      </div>

      <div>
        <label className="block text-sm font-medium text-secondary dark:text-gray-300 mb-1">
          Email
        </label>
        <input
          type="email"
          name="email"
          value={achievement.email}
          onChange={(e) => onChange('email', e.target.value)}
          className="w-full px-4 py-2 rounded-md border border-gray-200 dark:border-gray-700 bg-background dark:bg-darkBackground text-secondary dark:text-gray-300 focus:ring-2 focus:ring-primary"
          placeholder="Email address"
        />
      </div>
    </div>
  </div>
);

const AchievementSection = ({ changeMenu }: { changeMenu: (id: number) => void }) => {
  const { user, updateUser } = useUser();
  const [currentReference, setCurrentReference] = useState({
    name: '',
    position: '',
    phone: '',
    email: ''
  });

  const handleChange = (name: string, value: string) => {
    setCurrentReference(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleAdd = () => {
    if (currentReference.name && currentReference.position) {
      const updatedReferences = [...user.references, currentReference];
      updateUser({ references: updatedReferences });
      setCurrentReference({
        name: '',
        position: '',
        phone: '',
        email: ''
      });
    }
  };

  const handleRemove = (index: number) => {
    const updatedReferences = user.references.filter((_, i) => i !== index);
    updateUser({ references: updatedReferences });
  };

  return (
    <div className="p-6 max-w-4xl mx-auto">
      <h1 className="text-3xl font-bold text-primary mb-2">
        References
      </h1>
      <p className="text-secondary dark:text-gray-400 mb-6">
        Add professional references to strengthen your CV.
      </p>

      {/* Display existing references */}
      {user.references.length > 0 && (
        <div className="mb-6 space-y-4">
          {user.references.map((ref, index) => (
            <div key={index} className="flex justify-between items-center p-4 bg-background dark:bg-darkBackground rounded-lg border border-gray-200 dark:border-gray-800">
              <div>
                <h3 className="font-medium">{ref.name}</h3>
                <p className="text-sm text-gray-600 dark:text-gray-400">{ref.position}</p>
              </div>
              <button
                onClick={() => handleRemove(index)}
                className="text-red-500 hover:text-red-600"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          ))}
        </div>
      )}

      <div className="mt-6">
        <AchievementForm achievement={currentReference} onChange={handleChange} />
        
        <div className="mt-4 flex justify-end space-x-2">
          <button 
            onClick={handleAdd}
            className="flex items-center px-4 py-2 bg-primary text-white rounded-md hover:bg-lightAccent"
          >
            <Plus className="w-4 h-4 mr-2" />
            Add
          </button>
        </div>
      </div>
    </div>
  );
};

export default AchievementSection;
