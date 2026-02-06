'use client'

import React, { useRef, useState, useCallback } from 'react';
import DevelopersCv from '../CV/DevelopersCv';
import ModernCv from '../CV/ModernCv';
import MinimalistCv from '../CV/MinimalistCv';
import ShinyButton from '../ui/shiny-button';
import { handleDownload } from '@/lib/utils/pdf-utils';
import { useCvData } from '@/context/CvDataContext';
import CreativeCv from '../CV/CreativeCv';
import { useUser } from '@/context/UserContext';
import ExtraCv from '../CV/ExtraCv';
import { toast } from 'sonner';

const CvBox = () => {
  const { preview, selectedTemplate } = useUser();
  const { cvData } = useCvData();
  const cvRef = useRef<HTMLDivElement>(null);
  const [isDownloading, setIsDownloading] = useState(false);

  const renderTemplate = () => {
    const templateKey = preview !== 0 ? preview : selectedTemplate;

    switch (templateKey) {
      case 1:
        return <DevelopersCv ref={cvRef} cvData={cvData} />;
      case 2:
        return <ModernCv ref={cvRef} cvData={cvData} />;
      case 3:
        return <MinimalistCv ref={cvRef} cvData={cvData} />;
      case 4:
        return <CreativeCv ref={cvRef} cvData={cvData} />;
      case 5:
        return <ExtraCv ref={cvRef} cvData={cvData} />;
      default:
        return <div>Select a template to preview.</div>;
    }
  };

  const handleDownloadClick = useCallback(async () => {
    if (isDownloading) return;

    // Validate ref is available
    if (!cvRef.current) {
      toast.error('Please wait for the CV to fully load.');
      return;
    }

    setIsDownloading(true);
    const loadingToast = toast.loading('Generating PDF...');

    try {
      await handleDownload(cvRef, `${cvData?.profile?.firstName || 'cv'}_resume.pdf`);
      toast.success('PDF downloaded successfully!', { id: loadingToast });
    } catch (error) {
      console.error('Download error:', error);
      toast.error('Failed to download PDF. Please try again.', { id: loadingToast });
    } finally {
      setIsDownloading(false);
    }
  }, [isDownloading, cvData?.profile?.firstName]);

  return (
    <div className="p-6 w-full h-full bg-white dark:bg-darkBackground shadow-md flex flex-col">
      <h2 className="text-2xl text-darkBackground dark:text-white font-bold mb-4">Your CV</h2>
      <ShinyButton
        onClick={isDownloading || selectedTemplate === 0 ? undefined : handleDownloadClick}
        className={`mb-4 bg-green-500 dark:bg-darkBackground ${isDownloading ? 'opacity-50 cursor-not-allowed' : ''}`}
      >
        {isDownloading ? 'Generating PDF...' : 'Download CV'}
      </ShinyButton>
      <div className="border-2 w-full flex-1 overflow-y-scroll scrollbar-hide border-dashed border-gray-300 h-full rounded-lg p-4">
        {renderTemplate()}
      </div>
    </div>
  );
};

export default CvBox;
