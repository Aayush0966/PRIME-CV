import React from 'react';

import { templates } from '@/lib/utils';
import TemplateCard from './TemplateCard';


const TemplateSelection = () => {

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 p-8">
      <div className="max-w-7xl mx-auto">
        {/* Header Section */}
        <div className="mb-12 text-center">
          <h1 className="text-4xl font-bold text-gray-900 dark:text-white mb-4">
            Choose Your Perfect CV Template
          </h1>
          <p className="text-lg text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
            Select from our professionally designed templates to create a standout CV that matches your style and industry.
          </p>
        </div>

        {/* Templates Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {templates.map((template) => (
           <TemplateCard template={template} key={template.id} />
          ))}
        </div>
      </div>
    </div>
  );
};

export default TemplateSelection;