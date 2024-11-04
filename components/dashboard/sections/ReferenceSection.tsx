import { Plus, Trash2, Phone, Mail, Building } from 'lucide-react';
import { useCvData } from '@/lib/CvDataContext';
import { useState } from 'react';

const ReferenceForm = ({ reference, onChange }: {
  reference: {
    name: string;
    position: string;
    phone: string;
    email: string;
  },
  onChange: (name: string, value: string) => void
}) => (
  <div className="space-y-4 p-4 sm:p-6 bg-background dark:bg-darkBackground rounded-lg border border-gray-200 dark:border-gray-800">
    <h2 className="text-lg font-semibold text-primary">Add New Reference</h2>
    <div className="grid sm:grid-cols-2 lg:grid-cols-2 gap-6">
      <div className="w-full">
        <label className="block text-sm font-medium text-secondary dark:text-gray-300 mb-1">
          Name
        </label>
        <input
          type="text"
          name="name"
          value={reference.name}
          onChange={(e) => onChange('name', e.target.value)}
          className="w-full px-3 py-2 rounded-md border border-gray-200 dark:border-gray-700 bg-background dark:bg-darkBackground text-secondary dark:text-gray-300 focus:ring-2 focus:ring-primary focus:border-transparent"
          placeholder="Reference name"
        />
      </div>

      <div className="w-full">
        <label className="block text-sm font-medium text-secondary dark:text-gray-300 mb-1">
          Position
        </label>
        <input
          type="text"
          name="position"
          value={reference.position}
          onChange={(e) => onChange('position', e.target.value)}
          className="w-full px-3 py-2 rounded-md border border-gray-200 dark:border-gray-700 bg-background dark:bg-darkBackground text-secondary dark:text-gray-300 focus:ring-2 focus:ring-primary focus:border-transparent"
          placeholder="Position/Title"
        />
      </div>

      <div className="w-full">
        <label className="block text-sm font-medium text-secondary dark:text-gray-300 mb-1">
          Phone
        </label>
        <input
          type="tel"
          name="phone"
          value={reference.phone}
          onChange={(e) => onChange('phone', e.target.value)}
          className="w-full px-3 py-2 rounded-md border border-gray-200 dark:border-gray-700 bg-background dark:bg-darkBackground text-secondary dark:text-gray-300 focus:ring-2 focus:ring-primary focus:border-transparent"
          placeholder="Contact number"
        />
      </div>

      <div className="w-full">
        <label className="block text-sm font-medium text-secondary dark:text-gray-300 mb-1">
          Email
        </label>
        <input
          type="email"
          name="email"
          value={reference.email}
          onChange={(e) => onChange('email', e.target.value)}
          className="w-full px-3 py-2 rounded-md border border-gray-200 dark:border-gray-700 bg-background dark:bg-darkBackground text-secondary dark:text-gray-300 focus:ring-2 focus:ring-primary focus:border-transparent"
          placeholder="Email address"
        />
      </div>
    </div>
  </div>
);

const ReferenceSection = ({ changeMenu }: { changeMenu: (id: number) => void }) => {
  const { cvData, updateCvData } = useCvData();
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
      const updatedReferences = [...cvData.references, currentReference];
      updateCvData({ references: updatedReferences });
      setCurrentReference({
        name: '',
        position: '',
        phone: '',
        email: ''
      });
    }
  };

  const handleRemove = (index: number) => {
    const updatedReferences = cvData.references.filter((_, i) => i !== index);
    updateCvData({ references: updatedReferences });
  };

  return (
    <div className="p-4 sm:p-6 w-full max-w-4xl mx-auto">
      <h1 className="text-2xl sm:text-3xl font-bold text-primary mb-2">
        References
      </h1>
      <p className="text-sm sm:text-base text-secondary dark:text-gray-400 mb-6">
        Add professional references to strengthen your CV.
      </p>

      {/* Display existing references */}
      {cvData.references.length > 0 && (
        <div className="mb-6 sm:mb-8">
          <h2 className="text-lg sm:text-xl font-semibold text-primary mb-4">Current References</h2>
          <div className="space-y-3 sm:space-y-4">
            {cvData.references.map((ref, index) => (
              <div 
                key={index} 
                className="p-3 sm:p-4 bg-background dark:bg-darkBackground rounded-lg border border-gray-200 dark:border-gray-800 transition-all hover:border-primary/50"
              >
                <div className="flex flex-col sm:flex-row sm:justify-between sm:items-start gap-2 sm:gap-4">
                  <div className="space-y-2 flex-1">
                    <div className="flex items-center gap-2">
                      <h3 className="font-semibold text-primary text-base sm:text-lg">{ref.name}</h3>
                    </div>
                    <div className="flex items-center gap-2 text-secondary dark:text-gray-400">
                      <Building className="w-4 h-4 flex-shrink-0" />
                      <span className="text-sm sm:text-base">{ref.position}</span>
                    </div>
                    <div className="flex flex-col sm:flex-row gap-2 sm:gap-4 text-sm">
                      {ref.phone && (
                        <div className="flex items-center gap-2 text-secondary dark:text-gray-400">
                          <Phone className="w-4 h-4 flex-shrink-0" />
                          <span>{ref.phone}</span>
                        </div>
                      )}
                      {ref.email && (
                        <div className="flex items-center gap-2 text-secondary dark:text-gray-400">
                          <Mail className="w-4 h-4 flex-shrink-0" />
                          <span className="break-all">{ref.email}</span>
                        </div>
                      )}
                    </div>
                  </div>
                  <button
                    onClick={() => handleRemove(index)}
                    className="p-2 text-gray-500 hover:text-red-500 transition-colors self-end sm:self-start"
                    aria-label="Remove reference"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      <div className="mt-6">
        <ReferenceForm reference={currentReference} onChange={handleChange} />
        
        <div className="mt-4 flex justify-end">
          <button 
            onClick={handleAdd}
            className="w-full sm:w-auto flex items-center justify-center px-4 py-2 bg-primary text-white rounded-md hover:bg-lightAccent transition-colors"
            disabled={!currentReference.name || !currentReference.position}
          >
            <Plus className="w-4 h-4 mr-2" />
            Add Reference
          </button>
        </div>
      </div>
    </div>
  );
};

export default ReferenceSection;