import React from 'react';

import { templates } from '@/lib/utils/utils';
import TemplateCard from './TemplateCard';


const TemplateSelection = () => {

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-darkBackground p-4 sm:p-8">
      <div className="max-w-7xl mx-auto">
        {/* Header Section */}
        <div className="mb-8 text-center">
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-4">
            Choose Your Perfect CV Template
          </h1>
          <p className="text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
            Select from our professionally designed templates to create a standout CV that matches your style and industry.
          </p>
        </div>

        {/* Templates Grid */}
        <div className="flex flex-wrap gap-6 justify-center">
          {templates.map((template) => (
            <div className="max-w-56" key={template.id}>
              <TemplateCard template={template} />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default TemplateSelection;