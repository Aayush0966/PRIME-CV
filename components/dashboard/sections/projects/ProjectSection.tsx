import React, { useState } from 'react';
import { Plus, MoveRight, Trash2 } from 'lucide-react';
import { useCvData } from '@/context/CvDataContext';
import ProjectForm from './ProjectForm';
import ExistingProject from './ExistingProject';


export interface ProjectFormData {
  title: string;
  description: string;
  technologies: string[];
  projectUrl: string;
  githubUrl: string;
  period: string;
}




interface ProjectSectionProps {
  changeMenu: (id: number) => void;
}

const ProjectSection = ({ changeMenu }: ProjectSectionProps) => {
  const { cvData, updateCvData } = useCvData();
  const [formData, setFormData] = useState<ProjectFormData>({
    title: '',
    description: '',
    technologies: [],
    projectUrl: '',
    githubUrl: '',
    period: ''
  });

  const handleChange = (name: string, value: string | string[]) => {
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleAdd = () => {
    const updatedProjects = [...(cvData.projects || []), formData];
    updateCvData({ projects: updatedProjects });
    setFormData({
      title: '',
      description: '',
      technologies: [],
      projectUrl: '',
      githubUrl: '',
      period: ''
    });
  };

  const removeProject = (index: number) => {
    const updatedProjects = cvData.projects.filter((_, i) => i !== index);
    updateCvData({ projects: updatedProjects });
  };

 

  return (
    <div className="p-6 max-w-4xl mx-auto">
      <h1 className="text-3xl font-bold text-primary mb-2">
        Projects
      </h1>
      <p className="text-secondary dark:text-gray-400 mb-6">
        Showcase your best projects and highlight your technical skills.
      </p>

      {cvData.projects?.length > 0 && <ExistingProject cvData={cvData} removeProject={(i) => removeProject(i)}  />}

      <div className="mt-6">
        <h2 className="text-xl font-semibold text-primary mb-4">Add New Project</h2>
        <ProjectForm formData={formData} onChange={handleChange} />
        
        <div className="mt-4 flex flex-col sm:flex-row justify-end space-y-2 sm:space-y-0 sm:space-x-2">
          <button 
            onClick={handleAdd}
            className="flex items-center px-4 py-2 bg-primary text-white rounded-md hover:bg-lightAccent"
          >
            <Plus className="w-4 h-4 mr-2" />
            Add Project
          </button>
          <button 
            onClick={() => changeMenu(5)}
            className="flex items-center px-4 py-2 bg-green-500 text-white rounded-md hover:bg-green-600"
          >
            <MoveRight className="w-4 h-4 mr-2" />
            Next
          </button>
        </div>
      </div>
    </div>
  );
};

export default ProjectSection;
