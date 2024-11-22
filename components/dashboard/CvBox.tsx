'use client'

import React, { useRef, useState } from 'react';
import DevelopersCv from '../CV/DevelopersCv';
import ModernCv from '../CV/ModernCv';
import MinimalistCv from '../CV/MinimalistCv';
import ShinyButton from '../ui/shiny-button';
import { handleDownload } from '@/lib/utils/pdf-utils';
import { useCvData } from '@/context/CvDataContext';
import CreativeCv from '../CV/CreativeCv';
import { useUser } from '@/context/UserContext';
import ExtraCv from '../CV/ExtraCv';
import DownloadingSection from './DownloadingSection';

const CvBox = () => {
  const { preview, selectedTemplate } = useUser();
  const {cvData} = useCvData();
  const cvRef = useRef<HTMLDivElement>(null);
  const [showDownloadModal, setShowDownloadModal] = useState(false);

  const cvTemplates: { [key: number]: JSX.Element } = {
    1: <DevelopersCv ref={cvRef} cvData={cvData} />,
    2: <ModernCv ref={cvRef} cvData={cvData} />,
    3: <MinimalistCv ref={cvRef} cvData={cvData} />,
    4: <CreativeCv ref={cvRef} cvData={cvData} />,
    5: <ExtraCv ref={cvRef} cvData={cvData} />,
  }
  
  const renderTemplate = () => {
    if (preview === 0 && selectedTemplate !== 0) {
      return cvTemplates[selectedTemplate];
    } else {
      const selectedTemplateKey = preview || selectedTemplate;
      const selectedCv = cvTemplates[selectedTemplateKey];
      return selectedCv ? selectedCv : <div>Select a template to preview.</div>;
    }
  };

  const handleDownloadClick = async () => {
    setShowDownloadModal(true);
    await handleDownload(cvRef);
  };

  return (
    <div className="p-6 w-full h-full bg-white dark:bg-darkBackground shadow-md flex flex-col">
      <h2 className="text-2xl text-darkBackground dark:text-white font-bold mb-4">Your CV</h2>
      <ShinyButton onClick={handleDownloadClick} className='mb-4 bg-green-500 dark:bg-darkBackground'>
        Download CV
      </ShinyButton>
      <div className="border-2 w-full flex-1 overflow-y-scroll scrollbar-hide border-dashed border-gray-300 h-full rounded-lg p-4">
        {renderTemplate()}
      </div>

      <DownloadingSection 
        isOpen={showDownloadModal}
        onClose={() => setShowDownloadModal(false)}
      />
    </div>
  );
};

export default CvBox;
