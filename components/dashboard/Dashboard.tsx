'use client';

import React, { useState, useEffect, useRef, useMemo } from 'react';
import Sidebar from '@/components/dashboard/Sidebar';
import TemplateSelection from '@/components/dashboard/sections/TemplateSelection';
import { toast } from 'react-hot-toast';
import { useCvData } from '@/context/CvDataContext';
import { useUser } from '@/context/UserContext';
import { useSession } from 'next-auth/react';
import ShinyButton from '../ui/shiny-button';
import { handleDownload } from '@/lib/utils/utils';
import cvTemplates from '../CV/CV'; 
import Sections from './sections/Sections';

const Dashboard = () => {
  const [activeMenu, setActiveMenu] = useState(0); 
  const { selectedTemplate } = useUser();
  const { cvData } = useCvData();
  const [showPreview, setShowPreview] = useState(false);
  const cvRef = useRef<HTMLDivElement>(null);
  const { data: session } = useSession(); 
  const { setUser } = useUser();

  useEffect(() => {
    if (session?.user) {
      const userData = session.user;
      
      const storedCvData = localStorage.getItem('cvData');
      
      if (storedCvData) {
        userData.cvData = JSON.parse(storedCvData);
      } else if (session.user.cvData) {
        localStorage.setItem('cvData', JSON.stringify(session.user.cvData));
      }
      
      setUser(userData);
    }
  }, [session, setUser]);

  useEffect(() => {
    if (selectedTemplate) {
      toast.success('Template selected! Now let\'s fill in your details.', {
        duration: 3000,
        position: 'bottom-right',
        style: { background: '#4B5563', color: '#fff' },
      });
      setActiveMenu(1);
    }
  }, [selectedTemplate]);

  const renderSelectedComponent = useMemo(() => {
    const components = [
      <TemplateSelection key="template" />,
      <Sections.AboutSection key="about" changeMenu={setActiveMenu} />,
      <Sections.EducationSection key="education" changeMenu={setActiveMenu} />,
      <Sections.ExperienceSection key="experience" changeMenu={setActiveMenu} />,
      <Sections.ProjectsSection key="projects" changeMenu={setActiveMenu} />,
      <Sections.SkillsSection key="skills" changeMenu={setActiveMenu} />,
      <Sections.ReferencesSection key="references" />,
    ];
    return components[activeMenu] || <TemplateSelection key="template-default" />;
  }, [activeMenu]);

  const renderCvTemplate = useMemo(() => {
    const Template = cvTemplates[selectedTemplate];
    return Template ? <Template ref={cvRef} cvData={cvData} /> : null;
  }, [selectedTemplate, cvData]);

  return (
    <div className="flex flex-1 ">
      <Sidebar activeMenu={activeMenu} setActiveMenu={setActiveMenu} />
      <main className="flex flex-1 h-[calc(100vh-5rem)] overflow-hidden lg:flex-row flex-col relative">
        <div className="w-full overflow-auto scrollbar-hide ">
          {renderSelectedComponent}
        </div>
        {selectedTemplate !== 0 && (
          <button
            onClick={() => setShowPreview(true)}
            className="fixed bottom-4 right-4 xl:hidden bg-blue-600 text-white px-4 py-2 rounded-lg shadow-lg hover:bg-blue-700"
          >
            Preview CV
          </button>
        )}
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
                <div className="w-full transform scale-[0.4] sm:scale-[0.6] lg:scale-[0.8] xl:scale-[1] origin-top">
                  {renderCvTemplate}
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
