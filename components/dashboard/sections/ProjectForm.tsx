import { ProjectFormData } from './ProjectSection';
import { useState } from 'react';
import { toast } from 'react-hot-toast';
import { getGeminiSuggestions } from '@/lib/utils/geminiClient';
import { Wand2 } from 'lucide-react';

interface ProjectFormProps {
    formData: ProjectFormData;
    onChange: (name: string, value: string | string[]) => void;
  }

const ProjectForm = ({ formData, onChange }: ProjectFormProps) => {
  const [generating, setGenerating] = useState(false);
  const [showErrors, setShowErrors] = useState(false);

  const generateWithAI = async () => {
    setShowErrors(true);
    setGenerating(true);
    try {
      const prompt = `Write a 3-4 line description for a project called "${formData.title}" using ${formData.technologies.join(', ')}. Keep it simple and clear.`;

      const response = await getGeminiSuggestions(prompt);
      
      if (!response || !response.parts || !response.parts[0]?.text) {
        throw new Error("Received empty response from AI.");
      }

      const generatedText = response.parts[0].text.trim();
      onChange('description', generatedText);
      toast.success("Description generated successfully!", { duration: 3000 });

    } catch (error: unknown) {
      let errorMessage = 'Error generating description.';
      if (error instanceof Error) {
        if (error.message.includes("quota")) {
        errorMessage = "API quota exceeded. Try again later.";
      } else if (error.message.includes("network")) {
          errorMessage = "Network error. Please check your connection.";
        }
      }
      console.error('Description generation error:', error);
      toast.error(errorMessage, { duration: 4000 });
    } finally {
      setGenerating(false);
    }
  };

  return (
    <div className="space-y-4 p-6 bg-background dark:bg-darkBackground rounded-lg border border-gray-200 dark:border-gray-800">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div className="w-full">
          <label className="block text-sm font-medium text-secondary dark:text-gray-300 mb-1">
            Project Title
          </label>
          <input
            required
            type="text"
            name="title"
            value={formData.title}
            onChange={(e) => onChange('title', e.target.value)}
            className={`w-full px-4 py-2 rounded-md border ${showErrors && !formData.title.trim() ? 'border-red-500' : 'border-gray-200 dark:border-gray-700'} bg-background dark:bg-darkBackground text-secondary dark:text-gray-300 focus:ring-2 focus:ring-primary`}
            placeholder="My Awesome Project"
          />
          {showErrors && !formData.title.trim() && (
            <p className="mt-1 text-xs text-red-500">Project title is required</p>
          )}
        </div>
  
        <div className="w-full">
          <label className="block text-sm font-medium text-secondary dark:text-gray-300 mb-1">
            Time Period
          </label>
          <input
            required
            type="text"
            name="period"
            value={formData.period}
            onChange={(e) => onChange('period', e.target.value)}
            className={`w-full px-4 py-2 rounded-md border ${showErrors && !formData.period.trim() ? 'border-red-500' : 'border-gray-200 dark:border-gray-700'} bg-background dark:bg-darkBackground text-secondary dark:text-gray-300 focus:ring-2 focus:ring-primary`}
            placeholder="e.g., 2023 or 2022-2023"
          />
          {showErrors && !formData.period.trim() && (
            <p className="mt-1 text-xs text-red-500">Time period is required</p>
          )}
        </div>
  
        <div className="sm:col-span-2 lg:col-span-1">
          <label className="block text-sm font-medium text-secondary dark:text-gray-300 mb-1">
            Project URL
          </label>
          <input
            type="url"
            name="projectUrl"
            value={formData.projectUrl || ''}
            onChange={(e) => onChange('projectUrl', e.target.value)}
            className="w-full px-4 py-2 rounded-md border border-gray-200 dark:border-gray-700 bg-background dark:bg-darkBackground text-secondary dark:text-gray-300 focus:ring-2 focus:ring-primary"
            placeholder="https://myproject.com"
          />
        </div>
  
        <div className="sm:col-span-2 lg:col-span-1">
          <label className="block text-sm font-medium text-secondary dark:text-gray-300 mb-1">
            GitHub URL
          </label>
          <input
            type="url"
            name="githubUrl"
            value={formData.githubUrl || ''}
            onChange={(e) => onChange('githubUrl', e.target.value)}
            className="w-full px-4 py-2 rounded-md border border-gray-200 dark:border-gray-700 bg-background dark:bg-darkBackground text-secondary dark:text-gray-300 focus:ring-2 focus:ring-primary"
            placeholder="https://github.com/username/project"
          />
        </div>
  
        <div className="col-span-full">
          <label className="block text-sm font-medium text-secondary dark:text-gray-300 mb-1">
            Technologies Used
          </label>
          <input
            required
            type="text"
            name="technologies"
            value={formData.technologies.join(' ')}
            onChange={(e) => {
              const techs = e.target.value.split(' ').map(tech => tech.trim()).filter(tech => tech !== '');
              onChange('technologies', techs);
            }}
            className={`w-full px-4 py-2 rounded-md border ${showErrors && formData.technologies.length === 0 ? 'border-red-500' : 'border-gray-200 dark:border-gray-700'} bg-background dark:bg-darkBackground text-secondary dark:text-gray-300 focus:ring-2 focus:ring-primary`}
            placeholder="React Node.js MongoDB etc. (space separated)"
          />
          {showErrors && formData.technologies.length === 0 && (
            <p className="mt-1 text-xs text-red-500">At least one technology is required</p>
          )}
        </div>
  
        <div className="col-span-full">
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-2 sm:gap-0 mb-1">
            <label className="block text-sm font-medium text-secondary dark:text-gray-300">
              Project Description
            </label>
            <button
              type="button"
              onClick={generateWithAI}
              className="flex items-center gap-2 px-3 py-1 text-xs sm:text-sm bg-primary hover:bg-primary/80 text-white rounded-md transition-colors w-full sm:w-auto justify-center sm:justify-start"
              disabled={generating}
            >
              <Wand2 className="w-3 h-3 sm:w-4 sm:h-4" />
              {generating ? 'Generating...' : 'Generate with AI'}
            </button>
          </div>
          <textarea
            required
            name="description"
            value={formData.description}
            onChange={(e) => onChange('description', e.target.value)}
            rows={4}
            className={`w-full px-4 py-2 rounded-md border ${showErrors && !formData.description.trim() ? 'border-red-500' : 'border-gray-200 dark:border-gray-700'} bg-background dark:bg-darkBackground text-secondary dark:text-gray-300 focus:ring-2 focus:ring-primary`}
            placeholder="Describe your project, its features, and your role..."
          />
        
        </div>
      </div>
    </div>
  );
};
  
export default ProjectForm;