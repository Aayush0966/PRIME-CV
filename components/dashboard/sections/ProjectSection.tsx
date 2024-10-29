import React, { useState } from 'react'
import { Plus, X, Save, MoveRight } from 'lucide-react';
import { useUser } from '@/lib/UserContext';

const ProjectForm = ({ formData, onChange }: {
  formData: {
    title: string;
    description: string;
    technologies: string[];
    projectUrl?: string;
    githubUrl?: string;
    period: string;
  },
  onChange: (name: string, value: string | string[]) => void
}) => (
  <div className="space-y-3 sm:space-y-4 p-4 sm:p-6 bg-background dark:bg-darkBackground rounded-lg border border-gray-200 dark:border-gray-800">
    <div className="grid grid-cols-1 md:grid-cols-2 gap-3 sm:gap-4">
      <div className="md:col-span-2">
        <label className="block text-sm font-medium text-secondary dark:text-gray-300 mb-1">
          Project Title
        </label>
        <input
          type="text"
          name="title"
          value={formData.title}
          onChange={(e) => onChange('title', e.target.value)}
          className="w-full px-3 sm:px-4 py-1.5 sm:py-2 text-sm sm:text-base rounded-md border border-gray-200 dark:border-gray-700 bg-background dark:bg-darkBackground text-secondary dark:text-gray-300 focus:ring-2 focus:ring-primary"
          placeholder="My Awesome Project"
        />
      </div>

      <div className="md:col-span-2">
        <label className="block text-sm font-medium text-secondary dark:text-gray-300 mb-1">
          Time Period
        </label>
        <input
          type="text"
          name="period"
          value={formData.period}
          onChange={(e) => onChange('period', e.target.value)}
          className="w-full px-3 sm:px-4 py-1.5 sm:py-2 text-sm sm:text-base rounded-md border border-gray-200 dark:border-gray-700 bg-background dark:bg-darkBackground text-secondary dark:text-gray-300 focus:ring-2 focus:ring-primary"
          placeholder="e.g., 2023 or 2022-2023"
        />
      </div>

      <div className="md:col-span-2">
        <label className="block text-sm font-medium text-secondary dark:text-gray-300 mb-1">
          Technologies Used
        </label>
        <input
          type="text"
          name="technologies"
          value={formData.technologies.join(', ')}
          onChange={(e) => {
            const techs = e.target.value.split(',').map(tech => tech.trim()).filter(tech => tech !== '');
            onChange('technologies', techs);
          }}
          className="w-full px-3 sm:px-4 py-1.5 sm:py-2 text-sm sm:text-base rounded-md border border-gray-200 dark:border-gray-700 bg-background dark:bg-darkBackground text-secondary dark:text-gray-300 focus:ring-2 focus:ring-primary"
          placeholder="React, Node.js, MongoDB, etc. (comma separated)"
        />
      </div>

      <div>
        <label className="block text-sm font-medium text-secondary dark:text-gray-300 mb-1">
          Project URL
        </label>
        <input
          type="url"
          name="projectUrl"
          value={formData.projectUrl || ''}
          onChange={(e) => onChange('projectUrl', e.target.value)}
          className="w-full px-3 sm:px-4 py-1.5 sm:py-2 text-sm sm:text-base rounded-md border border-gray-200 dark:border-gray-700 bg-background dark:bg-darkBackground text-secondary dark:text-gray-300 focus:ring-2 focus:ring-primary"
          placeholder="https://myproject.com"
        />
      </div>

      <div>
        <label className="block text-sm font-medium text-secondary dark:text-gray-300 mb-1">
          GitHub URL
        </label>
        <input
          type="url"
          name="githubUrl"
          value={formData.githubUrl || ''}
          onChange={(e) => onChange('githubUrl', e.target.value)}
          className="w-full px-3 sm:px-4 py-1.5 sm:py-2 text-sm sm:text-base rounded-md border border-gray-200 dark:border-gray-700 bg-background dark:bg-darkBackground text-secondary dark:text-gray-300 focus:ring-2 focus:ring-primary"
          placeholder="https://github.com/username/project"
        />
      </div>

      <div className="md:col-span-2">
        <label className="block text-sm font-medium text-secondary dark:text-gray-300 mb-1">
          Project Description
        </label>
        <textarea
          name="description"
          value={formData.description}
          onChange={(e) => onChange('description', e.target.value)}
          rows={4}
          className="w-full px-3 sm:px-4 py-1.5 sm:py-2 text-sm sm:text-base rounded-md border border-gray-200 dark:border-gray-700 bg-background dark:bg-darkBackground text-secondary dark:text-gray-300 focus:ring-2 focus:ring-primary"
          placeholder="Describe your project, its features, and your role..."
        />
      </div>
    </div>
  </div>
);

const ProjectSection = ({ changeMenu }: { changeMenu: (id: number) => void }) => {
  const { user, updateUser } = useUser();
  const [formData, setFormData] = useState({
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
    const updatedProjects = [formData];
    updateUser({ projects: updatedProjects });
  };

  return (
    <div className="p-6 max-w-4xl mx-auto">
      <h1 className="text-3xl font-bold text-primary mb-2">
        Projects
      </h1>
      <p className="text-secondary dark:text-gray-400 mb-6">
        Showcase your best projects and highlight your technical skills.
      </p>

      <div className="mt-6">
        <ProjectForm formData={formData} onChange={handleChange} />
        
        <div className="mt-4 flex justify-end space-x-2">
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
