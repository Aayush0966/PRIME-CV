import React from 'react';
import DashboardHeader from '@/components/dashboard/Navbar';
import Dashboard from '@/components/dashboard/Dashboard'; // Import the new Dashboard component
import CvBox from '@/components/dashboard/CvBox'; // Import CvBox

function Page() {
  return (
    <div className="flex flex-col h-screen bg-background dark:bg-darkBackground">
      <DashboardHeader />
      <div className="flex flex-1 overflow-hidden">
        <Dashboard /> {/* Use the new Dashboard component here */}
        <div className="flex-1 h-full hidden lg:block">
          <CvBox /> {/* Keep CvBox outside of Dashboard to avoid re-render */}
        </div>
      </div>
    </div>
  );
}

export default Page;
