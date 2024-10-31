// Dashboard.tsx
'use client'; // This will allow using hooks like useState

import React, { useState, useEffect, useRef } from 'react';
import Sidebar from '@/components/dashboard/Sidebar';
import TemplateSelection from '@/components/dashboard/sections/TemplateSelection';
import AboutSection from './sections/AboutSection';
import EducationSection from './sections/EducationSection';
import ExperienceSection from './sections/ExperienceSection';
import ProjectSection from './sections/ProjectSection';
import AchievementSection from './sections/ReferenceSection';
import SkillSection from './sections/SkillSection';
import { useTemplate } from '@/lib/TemplateContext';
import { toast } from 'react-hot-toast';
import DevelopersCv from '../CV/DevelopersCv';
import CvTemplate2 from '../CV/CvTemplate2';
import CvTemplate3 from '../CV/CvTemplate3';
import CvTemplate4 from '../CV/CvTemplate4';
import CvTemplate5 from '../CV/CvTemplate5';
import CvTemplate6 from '../CV/CvTemplate6';
import ShinyButton from '../ui/shiny-button';
import { handleDownload } from '@/lib/utils';

const Dashboard = () => {
  const [activeMenu, setActiveMenu] = useState(0); // State to manage active menu item
  const {template} = useTemplate();
  const loadInitialData = template === 0;
  const [showPreview, setShowPreview] = useState(false);
  const cvRef = useRef<HTMLDivElement>(null);

  // Add effect to show toast when template is selected
  useEffect(() => {
    if (template) {
      toast.success('Template selected! Now let\'s fill in your details.', {
        duration: 3000,
        position: 'bottom-right',
        style: {
          background: '#4B5563',
          color: '#fff',
        },
      });
      
      setActiveMenu(1);
    }
  }, [template]);

  // Function to render the selected component based on active menu
  const renderSelectedComponent = () => {
    switch (activeMenu) {
      case 0:
        return <TemplateSelection />;
      case 1:
        return  <AboutSection changeMenu={(id: number) => setActiveMenu(id)} />; 
      case 2:
        return <EducationSection changeMenu={(id: number) => setActiveMenu(id)} />; 
      case 3:
        return <ExperienceSection changeMenu={(id: number) => setActiveMenu(id)} />; 
      case 4:
        return <ProjectSection changeMenu={(id: number) => setActiveMenu(id)} />; 
      case 5:
        return <SkillSection changeMenu={(id: number) => setActiveMenu(id)} />; 
      case 6:
        return <AchievementSection changeMenu={(id: number) => setActiveMenu(id)} />; 
      
      default:
        return <TemplateSelection />;
    }
  };

  // Function to render the selected CV template
  const renderCvTemplate = () => {
    switch (template) {
      case 1:
        return <DevelopersCv ref={cvRef} loadInitialData={loadInitialData}/>;
      case 2:
        return <CvTemplate2 ref={cvRef} loadInitialData={loadInitialData}/>;
      case 3:
        return <CvTemplate3 ref={cvRef} loadInitialData={loadInitialData}/>;
      case 4:
        return <CvTemplate4 ref={cvRef} loadInitialData={loadInitialData} />;
      case 5:
        return <CvTemplate5 ref={cvRef} loadInitialData={loadInitialData} />;
      case 6:
        return <CvTemplate6 ref={cvRef} loadInitialData={loadInitialData} />;
      default:
        return null;
    }
  };

  return (
    <div className="flex flex-1 overflow-hidden">
      <Sidebar activeMenu={activeMenu} setActiveMenu={setActiveMenu} />
      <main className="flex flex-1 p-4 md:p-8 gap-4 lg:flex-row flex-col relative">
        <div className="w-full overflow-auto scrollbar-hide">
          {renderSelectedComponent()}
        </div>

        {/* Preview button (only visible below xl breakpoint) */}
        {template !== 0 && (
          <button
            onClick={() => setShowPreview(true)}
            className="fixed bottom-4 right-4 xl:hidden bg-blue-600 text-white px-4 py-2 rounded-lg shadow-lg hover:bg-blue-700"
          >
            Preview CV
          </button>
        )}

        {/* CV Preview Modal (only visible when showPreview is true) */}
        {showPreview && (
          <div className="fixed inset-0 bg-black bg-opacity-50 z-50 xl:hidden flex items-center justify-center">
            <div className="relative rounded-lg w-[95%] h-[90%] p-4 m-auto">
            <ShinyButton onClick={() => handleDownload(cvRef)} className='absolute top-2 left-2 bg-green-500 dark:bg-darkBackground'>
                Download CV
              </ShinyButton>
              <button
                onClick={() => setShowPreview(false)}
                className="absolute top-2 right-2 bg-gray-100 rounded-full p-2 hover:bg-gray-200"
              >
                <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
              <div className="h-full w-full flex items-center justify-center">
                <div className="transform overflow-auto scale-[0.4] sm:scale-[0.6] lg:scale-[0.7] xl:scale-[1] origin-center">
                  {renderCvTemplate()}
                </div>
              </div>
            </div>
          </div>
        )}
      </main>
    </div>
  );
};

export default Dashboard;
