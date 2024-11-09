import { Plus, Trash2, Phone, Mail, Building } from 'lucide-react';
import { useCvData } from '@/context/CvDataContext';
import { useState } from 'react';
import ReferenceForm from './ReferenceForm';


const ReferenceSection = () => {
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