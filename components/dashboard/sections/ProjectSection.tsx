import React from 'react'
import { Plus, X, Edit2, Save } from 'lucide-react';

interface Project {
  id: string;
  title: string;
  description: string;
  technologies: string[];
  projectUrl?: string;
  githubUrl?: string;
  startDate: string;
  endDate?: string;
  ongoing: boolean;
  imageUrl?: string;
}

const ProjectSection = () => {
  const ProjectForm = () => (
    <div className="space-y-3 sm:space-y-4 p-4 sm:p-6 bg-background dark:bg-darkBackground rounded-lg border border-gray-200 dark:border-gray-800">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-3 sm:gap-4">
        <div className="md:col-span-2">
          <label className="block text-sm font-medium text-secondary dark:text-gray-300 mb-1">
            Project Title
          </label>
          <input
            type="text"
            name="title"
            className="w-full px-3 sm:px-4 py-1.5 sm:py-2 text-sm sm:text-base rounded-md border border-gray-200 dark:border-gray-700 bg-background dark:bg-darkBackground text-secondary dark:text-gray-300 focus:ring-2 focus:ring-primary"
            placeholder="My Awesome Project"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-secondary dark:text-gray-300 mb-1">
            Start Date
          </label>
          <input
            type="date"
            name="startDate"
            className="w-full px-4 py-2 rounded-md border border-gray-200 dark:border-gray-700 bg-background dark:bg-darkBackground text-secondary dark:text-gray-300 focus:ring-2 focus:ring-primary"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-secondary dark:text-gray-300 mb-1">
            End Date
          </label>
          <input
            type="date"
            name="endDate"
            className="w-full px-4 py-2 rounded-md border border-gray-200 dark:border-gray-700 bg-background dark:bg-darkBackground text-secondary dark:text-gray-300 focus:ring-2 focus:ring-primary"
          />
        </div>

        <div className="flex items-center space-x-2">
          <input
            type="checkbox"
            name="ongoing"
            className="rounded border-gray-300 dark:border-gray-600 text-primary focus:ring-primary"
          />
          <label className="text-sm font-medium text-secondary dark:text-gray-300">
            This is an ongoing project
          </label>
        </div>

        <div className="md:col-span-2">
          <label className="block text-sm font-medium text-secondary dark:text-gray-300 mb-1">
            Technologies Used
          </label>
          <input
            type="text"
            name="technologies"
            className="w-full px-4 py-2 rounded-md border border-gray-200 dark:border-gray-700 bg-background dark:bg-darkBackground text-secondary dark:text-gray-300 focus:ring-2 focus:ring-primary"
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
            className="w-full px-4 py-2 rounded-md border border-gray-200 dark:border-gray-700 bg-background dark:bg-darkBackground text-secondary dark:text-gray-300 focus:ring-2 focus:ring-primary"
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
            className="w-full px-4 py-2 rounded-md border border-gray-200 dark:border-gray-700 bg-background dark:bg-darkBackground text-secondary dark:text-gray-300 focus:ring-2 focus:ring-primary"
            placeholder="https://github.com/username/project"
          />
        </div>

        <div className="md:col-span-2">
          <label className="block text-sm font-medium text-secondary dark:text-gray-300 mb-1">
            Project Description
          </label>
          <textarea
            name="description"
            rows={4}
            className="w-full px-4 py-2 rounded-md border border-gray-200 dark:border-gray-700 bg-background dark:bg-darkBackground text-secondary dark:text-gray-300 focus:ring-2 focus:ring-primary"
            placeholder="Describe your project, its features, and your role..."
          />
        </div>

        <div className="md:col-span-2">
          <label className="block text-sm font-medium text-secondary dark:text-gray-300 mb-1">
            Project Image
          </label>
          <input
            type="file"
            name="image"
            accept="image/*"
            className="w-full px-4 py-2 rounded-md border border-gray-200 dark:border-gray-700 bg-background dark:bg-darkBackground text-secondary dark:text-gray-300 focus:ring-2 focus:ring-primary"
          />
        </div>
      </div>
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

      {/* Projects List will be populated from server-side data */}
      <div className="space-y-4">
        {/* Project items will go here */}
      </div>

      {/* Add New Project Form */}
      <div className="mt-6">
        <button className="flex items-center px-4 py-2 bg-primary text-white rounded-md hover:bg-lightAccent mb-4">
          <Plus className="w-4 h-4 mr-2" />
          Add Project
        </button>

        <ProjectForm />
        
        <div className="mt-4 flex justify-end space-x-2">
          <button className="flex items-center px-4 py-2 bg-green-500 text-white rounded-md hover:bg-green-600">
            <Save className="w-4 h-4 mr-2" />
            Save
          </button>
          <button className="flex items-center px-4 py-2 bg-gray-500 text-white rounded-md hover:bg-gray-600">
            <X className="w-4 h-4 mr-2" />
            Cancel
          </button>
        </div>
      </div>
    </div>
  );
};

export default ProjectSection;
