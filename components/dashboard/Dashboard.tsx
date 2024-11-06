// Dashboard.tsx
'use client'; // This will allow using hooks like useState

import React, { useState, useEffect, useRef } from 'react';
import Sidebar from '@/components/dashboard/Sidebar';
import TemplateSelection from '@/components/dashboard/sections/TemplateSelection';
import AboutSection from './sections/AboutSection';
import EducationSection from './sections/EducationSection';
import ExperienceSection from './sections/ExperienceSection';
import ProjectSection from './sections/ProjectSection';
import SkillSection from './sections/SkillSection';
import { toast } from 'react-hot-toast';
import DevelopersCv from '../CV/DevelopersCv';
import ProfessionalClassic from '../CV/ModernCv';
import MinimalistCv from '../CV/MinimalistCv';
import ShinyButton from '../ui/shiny-button';
import { handleDownload } from '@/lib/utils/utils';
import CreativeCv from '../CV/CreativeCv';
import { useCvData } from '@/context/CvDataContext';
import { useUser } from '@/context/UserContext';
import { useSession } from 'next-auth/react';
import ReferenceSection from './sections/ReferenceSection';


const Dashboard = () => {
  const [activeMenu, setActiveMenu] = useState(0); 
  const {selectedTemplate} = useUser();
  const {cvData} = useCvData();
  const [showPreview, setShowPreview] = useState(false);
  const cvRef = useRef<HTMLDivElement>(null);
  const { data: session } = useSession(); 
  const { setUser } = useUser();

  useEffect(() => {
    if (session) {
      setUser(session.user);  
    }
  }, [session, setUser]);

  // Add effect to show toast when template is selected
  useEffect(() => {
    if (selectedTemplate) {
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
  }, [selectedTemplate]);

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
        return <ReferenceSection />; 
      
      default:
        return <TemplateSelection />;
    }
  };

  // Function to render the selected CV template
  const renderCvTemplate = () => {
    switch (selectedTemplate) {
      case 1:
        return <DevelopersCv ref={cvRef} cvData={cvData}/>;
      case 2:
        return <ProfessionalClassic ref={cvRef} cvData={cvData}/>;
      case 3:
          return <MinimalistCv ref={cvRef} cvData={cvData} />;
      case 4:
        return <CreativeCv ref={cvRef} cvData={cvData} />;
      default:
        return null;
    }
  };

  return (
    <div className="flex flex-1 ">
        <Sidebar activeMenu={activeMenu} setActiveMenu={setActiveMenu} />
        <main className="flex flex-1 h-[calc(100vh-5rem)] overflow-hidden lg:flex-row flex-col relative">
          <div className="w-full overflow-auto scrollbar-hide ">
            {renderSelectedComponent()}
          </div>

        {/* Preview button (only visible below xl breakpoint) */}
        {selectedTemplate !== 0 && (
          <button
            onClick={() => setShowPreview(true)}
            className="fixed bottom-4 right-4 xl:hidden bg-blue-600 text-white px-4 py-2 rounded-lg shadow-lg hover:bg-blue-700"
          >
            Preview CV
          </button>
        )}

        {/* CV Preview Modal (only visible when showPreview is true) */}
        {showPreview && (
          <div className="fixed inset-0 bg-black bg-opacity-50 z-50 xl:hidden flex items-center justify-center p-4">
            <div className="relative rounded-lg w-full h-[90vh] max-w-4xl overflow-hidden">
              <ShinyButton onClick={() => handleDownload(cvRef)} className='absolute top-4 left-4 z-10 bg-green-500 dark:bg-darkBackground'>
                Download CV
              </ShinyButton>
              <button
                onClick={() => setShowPreview(false)}
                className="absolute top-4 right-4 z-10 bg-gray-100 rounded-full p-2 hover:bg-gray-200"
              >
                <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
              <div className="h-full w-full overflow-y-auto scrollbar-hide pt-16 px-4 pb-4">
                <div className="w-full transform  scale-[0.4] sm:scale-[0.6] lg:scale-[0.8] xl:scale-[1] origin-top">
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
