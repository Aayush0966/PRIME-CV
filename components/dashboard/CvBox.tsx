'use client'

import React, { useRef } from 'react';
import { useTemplate } from '@/lib/TemplateContext';
import DevelopersCv from '../CV/DevelopersCv';
import CvTemplate2 from '../CV/CvTemplate2';
import CvTemplate3 from '../CV/CvTemplate3';
import CvTemplate4 from '../CV/CvTemplate4';
import CvTemplate5 from '../CV/CvTemplate5';
import CvTemplate6 from '../CV/CvTemplate6';
import ShinyButton from '../ui/shiny-button';
import { handleDownload } from '@/lib/utils';

const CvBox = () => {
  const { preview, template } = useTemplate();
  const loadInitialData = template === 0;
  const cvRef = useRef<HTMLDivElement>(null);

  

  const renderTemplate = () => {
    if (preview === 0 && template !== 0) {
      switch (template) {
        case 1:
          return <DevelopersCv ref={cvRef} loadInitialData={loadInitialData} />;
        case 2:
          return <CvTemplate2 ref={cvRef} loadInitialData={loadInitialData} />;
        case 3:
          return <CvTemplate3 ref={cvRef} loadInitialData={loadInitialData} />;
        case 4:
          return <CvTemplate4 ref={cvRef} loadInitialData={loadInitialData} />;
        case 5:
          return <CvTemplate5 ref={cvRef} loadInitialData={loadInitialData} />;
        case 6:
          return <CvTemplate6 ref={cvRef} loadInitialData={loadInitialData} />;
      }
    }
    switch (preview) {
      case 1:
        return <DevelopersCv loadInitialData={loadInitialData} />;
      case 2:
        return <CvTemplate2 loadInitialData={loadInitialData} />;
      case 3:
        return <CvTemplate3 loadInitialData={loadInitialData} />;
      case 4:
        return <CvTemplate4 loadInitialData={loadInitialData} />;
      case 5:
        return <CvTemplate5 loadInitialData={loadInitialData} />;
      case 6:
        return <CvTemplate6 loadInitialData={loadInitialData} />;
      default:
        return <div>Select a template to preview.</div>;
    }
  };

  return (
    <div className="p-6 w-full mt-2 bg-white dark:bg-darkBackground shadow-md h-full overflow-auto">
      <h2 className="text-2xl text-darkBackground dark:text-white font-bold mb-4">Your CV</h2>
      <ShinyButton onClick={() => handleDownload(cvRef)} className='mb-4 bg-green-500 dark:bg-darkBackground'>
        Download CV
      </ShinyButton>
      <div className="border-2 w-full h-auto border-dashed border-gray-300 rounded-lg p-4">
        {renderTemplate()}
      </div>
    </div>
  );
};

export default CvBox;
