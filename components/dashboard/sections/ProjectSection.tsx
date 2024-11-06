import React, { useState } from 'react';
import { Plus, MoveRight, Trash2 } from 'lucide-react';
import { useCvData } from '@/context/CvDataContext';
import ProjectForm from './ProjectForm';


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

  const ExistingProjects = () => (
    <div className="space-y-4 mb-6">
      {cvData.projects.map((project, index) => (
        <div key={index} className="p-4 bg-background dark:bg-darkBackground rounded-lg border border-gray-200 dark:border-gray-800">
          <div className="flex flex-col sm:flex-row sm:justify-between sm:items-start">
            <div className="flex-1 pr-4">
              <div className="flex justify-between items-start">
                <h3 className="font-semibold text-primary">{project.title}</h3>
                <span className="text-sm text-secondary dark:text-gray-400">{project.period}</span>
              </div>
              
              <p className="text-secondary dark:text-gray-300 mt-2">{project.description}</p>
              
              {project.technologies.length > 0 && (
                <div className="flex flex-wrap gap-2 mt-3">
                  {project.technologies.map((tech, i) => (
                    <span 
                      key={i} 
                      className="px-2 py-1 text-xs rounded-full bg-primary/10 text-primary dark:bg-primary/20"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              )}
            </div>
            <button
              onClick={() => removeProject(index)}
              className="p-2 text-gray-500 hover:text-red-500 transition-colors"
              aria-label="Remove project"
            >
              <Trash2 className="w-4 h-4" />
            </button>
          </div>
        </div>
      ))}
    </div>
  );

  return (
    <div className="p-6 max-w-4xl mx-auto">
      <h1 className="text-3xl font-bold text-primary mb-2">
        Projects
      </h1>
      <p className="text-secondary dark:text-gray-400 mb-6">
        Showcase your best projects and highlight your technical skills.
      </p>

      {cvData.projects?.length > 0 && <ExistingProjects />}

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
