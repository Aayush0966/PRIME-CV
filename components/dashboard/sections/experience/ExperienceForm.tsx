import React, { useState } from 'react'
import { toast } from 'react-hot-toast';
import { getGeminiSuggestions } from '@/lib/utils/geminiClient';
import { Wand2 } from 'lucide-react';

const ExperienceForm = ({ formData, onChange }: { 
    formData: { company: string; period: string; title: string; achievements: string[] },
    onChange: (name: string, value: string | string[]) => void 
  }) => {

    const [generating, setGenerating] = useState(false);
    const [showErrors, setShowErrors] = useState(false);
  

    const generateWithAI = async () => {
      setShowErrors(true);

      if (formData.title.trim() === '' || formData.company.trim() === '' || formData.period.trim() === '') {
        toast.error("Please fill in all required fields first.", { duration: 3000 });
        return;
      }

      setGenerating(true);
      try {
        const prompt = `Generate exactly 3 professional achievements for a ${formData.title} position at ${formData.company}. Focus on specific, measurable accomplishments. Format as single-line bullet points without bullet characters, with each achievement on a new line. Keep points concise and impactful.`;
  
        const response = await getGeminiSuggestions(prompt);
        
        if (!response || !response.parts || !response.parts[0]?.text) {
          throw new Error("Received empty response from AI.");
        }
  
        const generatedText = response.parts[0].text;
        const achievements = generatedText
          .split('\n')
          .filter((item: string) => item.trim() !== '')
          .map((item: string) => item.trim());

        if (achievements.length === 0) {
          throw new Error("No valid achievements generated");
        }

        onChange('achievements', achievements);
        toast.success("AI generation successful!", { duration: 3000 });
  
      } catch (error: unknown) {
        let errorMessage = 'Error generating achievements.';
        if (error instanceof Error) {
          if (error.message.includes("quota")) {
          errorMessage = "API quota exceeded. Try again later.";
          } else if (error.message.includes("network")) {
            errorMessage = "Network error. Please check your connection.";
          }
        }
        console.error('Achievement generation error:', error);
        toast.error(errorMessage, { duration: 4000 });
      } finally {
        setGenerating(false);
      }
    };
  
    return (
      <div className="space-y-3 sm:space-y-4 p-4 sm:p-6 bg-background dark:bg-darkBackground rounded-lg border border-gray-200 dark:border-gray-800">
        <form className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
          <div>
            <label className="block text-sm font-medium text-secondary dark:text-gray-300 mb-1">
              Company
            </label>
            <input
              required
              type="text"
              name="company"
              value={formData.company}
              onChange={(e) => onChange('company', e.target.value)}
              className={`w-full px-3 sm:px-4 py-1.5 sm:py-2 text-sm sm:text-base rounded-md border ${showErrors && !formData.company.trim() ? 'border-red-500' : 'border-gray-200 dark:border-gray-700'} bg-background dark:bg-darkBackground text-secondary dark:text-gray-300 focus:ring-2 focus:ring-primary`}
              placeholder="Company name"
            />
            {showErrors && !formData.company.trim() && (
              <p className="mt-1 text-xs text-red-500">Company name is required</p>
            )}
          </div>
  
          <div>
            <label className="block text-sm font-medium text-secondary dark:text-gray-300 mb-1">
              Job Title
            </label>
            <input
              required
              type="text"
              name="title"
              value={formData.title}
              onChange={(e) => onChange('title', e.target.value)}
              className={`w-full px-3 sm:px-4 py-1.5 sm:py-2 text-sm sm:text-base rounded-md border ${showErrors && !formData.title.trim() ? 'border-red-500' : 'border-gray-200 dark:border-gray-700'} bg-background dark:bg-darkBackground text-secondary dark:text-gray-300 focus:ring-2 focus:ring-primary`}
              placeholder="Job title"
            />
            {showErrors && !formData.title.trim() && (
              <p className="mt-1 text-xs text-red-500">Job title is required</p>
            )}
          </div>
  
          <div>
            <label className="block text-sm font-medium text-secondary dark:text-gray-300 mb-1">
              Period
            </label>
            <input
              required
              type="text"
              name="period"
              value={formData.period}
              onChange={(e) => onChange('period', e.target.value)}
              className={`w-full px-3 sm:px-4 py-1.5 sm:py-2 text-sm sm:text-base rounded-md border ${showErrors && !formData.period.trim() ? 'border-red-500' : 'border-gray-200 dark:border-gray-700'} bg-background dark:bg-darkBackground text-secondary dark:text-gray-300 focus:ring-2 focus:ring-primary`}
              placeholder="e.g., 2020-Present"
            />
            {showErrors && !formData.period.trim() && (
              <p className="mt-1 text-xs text-red-500">Period is required</p>
            )}
          </div>
        </form>
  
        <div>
          <div className="flex justify-between items-center mb-1">
            <label className="block text-sm font-medium text-secondary dark:text-gray-300">
              Achievements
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
            name="achievements"
            value={formData.achievements.join('\n')}
            onChange={(e) => {
              const achievements = e.target.value.split('\n').filter(item => item.trim() !== '');
              onChange('achievements', achievements);
            }}
            rows={4}
            className="w-full px-3 sm:px-4 py-1.5 sm:py-2 text-sm sm:text-base rounded-md border border-gray-200 dark:border-gray-700 bg-background dark:bg-darkBackground text-secondary dark:text-gray-300 focus:ring-2 focus:ring-primary"
            placeholder="List your key achievements (one per line)..."
          />
        </div>
      </div>
    );
  };

export default ExperienceForm