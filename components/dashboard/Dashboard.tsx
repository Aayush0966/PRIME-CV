// Dashboard.tsx
'use client'; // This will allow using hooks like useState

import React, { useState, useEffect } from 'react';
import Sidebar from '@/components/dashboard/Sidebar';
import TemplateSelection from '@/components/dashboard/sections/TemplateSelection';
import AboutSection from './sections/AboutSection';
import EducationSection from './sections/EducationSection';
import ExperienceSection from './sections/ExperienceSection';
import ProjectSection from './sections/ProjectSection';
import AchievementSection from './sections/AchievementSection';
import SkillSection from './sections/SkillSection';
import { useTemplate } from '@/lib/TemplateContext';
import { toast } from 'react-hot-toast';
// Import other components as needed

const Dashboard = () => {
  const [activeMenu, setActiveMenu] = useState(0); // State to manage active menu item
  const {template} = useTemplate();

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

  return (
    <div className="flex flex-1 overflow-hidden">
      <Sidebar activeMenu={activeMenu} setActiveMenu={setActiveMenu} />
      <main className="flex flex-1 p-4 md:p-8 gap-4 lg:flex-row flex-col">
        <div className="w-full overflow-auto scrollbar-hide">
          {renderSelectedComponent()}
        </div>
      </main>
    </div>
  );
};

export default Dashboard;
