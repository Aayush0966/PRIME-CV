import { ArrowRight, Trash2 } from 'lucide-react';
import { useCvData } from '@/context/CvDataContext';
import ExistingEducation from './ExistingEducation';
import EducationForm from './EducationForm';

const EducationSection = ({ changeMenu }: { changeMenu: (id: number) => void }) => {
  const { cvData, updateCvData } = useCvData();

  const removeEducation = (index: number) => {
    const updatedEducation = cvData.education.filter((_, i) => i !== index);
    updateCvData({
      education: updatedEducation,
    });
  };


  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.target as HTMLFormElement;
    const formData = new FormData(form);

    const newEducation = {
      institution: formData.get('institution') as string,
      degree: formData.get('degree') as string,
      period: formData.get('period') as string,
      gpa: formData.get('gpa') as string,
    };

    updateCvData({
      education: [...cvData.education, newEducation],
    });

    form.reset();
  };


  return (
    <div className="max-w-6xl mx-auto p-4 sm:p-6 lg:p-8">
      <div className="space-y-2 mb-8">
        <h1 className="text-2xl sm:text-3xl font-bold text-primary">
          Education
        </h1>
        <p className="text-sm sm:text-base text-secondary dark:text-gray-400">
          Add your educational background to showcase your academic achievements.
        </p>
      </div>

      {cvData.education.length > 0 && <ExistingEducation cvData={cvData} removeEducation={(i) => removeEducation(i)} />}

      <div className="mt-6">
        <h2 className="text-xl font-semibold text-primary mb-4">Add New Education</h2>
        <EducationForm handleSubmit={(e) => handleSubmit(e)} />
        <button 
          type="button"
          onClick={() => changeMenu(3)}
          className="flex-1 inline-flex items-center justify-center px-4 py-2.5 bg-green-500 text-white rounded-lg
                   hover:bg-green-600 text-sm font-medium transition-colors duration-200 gap-2"
        >
          Next
          <ArrowRight className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
};

export default EducationSection;