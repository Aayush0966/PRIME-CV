'use client'

import React, { useRef } from 'react';
import DevelopersCv from '../CV/DevelopersCv';
import ModernCv from '../CV/ModernCv';
import MinimalistCv from '../CV/MinimalistCv';
import ShinyButton from '../ui/shiny-button';
import { handleDownload } from '@/lib/utils/utils';
import { useCvData } from '@/context/CvDataContext';
import CreativeCv from '../CV/CreativeCv';
import { useUser } from '@/context/UserContext';
const CvBox = () => {
  const { preview, selectedTemplate } = useUser();
  const {cvData} = useCvData();
  const cvRef = useRef<HTMLDivElement>(null);

  

  const renderTemplate = () => {
    if (preview === 0 && selectedTemplate !== 0) {
      switch (selectedTemplate) {
        case 1:
          return <DevelopersCv ref={cvRef} cvData={cvData} />;
        case 2:
          return <ModernCv ref={cvRef} cvData={cvData} />;
        case 3:
          return <MinimalistCv ref={cvRef} cvData={cvData} />;
        case 4:
          return <CreativeCv ref={cvRef} cvData={cvData} />;  
      }
    }
    switch (preview) {
      case 1:
        return <DevelopersCv cvData={cvData} />;
      case 2:
        return <ModernCv cvData={cvData} />;
      case 3:
        return <MinimalistCv cvData={cvData} />;
      case 4:
        return <CreativeCv cvData={cvData} />;
      default:
        return <div>Select a template to preview.</div>;
    }
  };

  return (
    <div className="p-6 w-full h-full bg-white dark:bg-darkBackground shadow-md flex flex-col">
      <h2 className="text-2xl text-darkBackground dark:text-white font-bold mb-4">Your CV</h2>
      <ShinyButton onClick={() => handleDownload(cvRef)} className='mb-4 bg-green-500 dark:bg-darkBackground'>
        Download CV
      </ShinyButton>
      <div className="border-2 w-full flex-1 overflow-y-scroll scrollbar-hide border-dashed border-gray-300 h-full rounded-lg p-4">
        {renderTemplate()}
      </div>
    </div>
  );
};

export default CvBox;
