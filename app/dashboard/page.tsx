import React from 'react'
import DashboardHeader from '@/components/dashboard/Navbar'
import Sidebar from '@/components/dashboard/Sidebar'
import TemplateSelection from '@/components/dashboard/templates/TemplateSelection'
import CvBox from '@/components/dashboard/CvBox'

function Page() {  
  return (
    <div className="flex flex-col h-screen bg-background dark:bg-darkBackground">
      <DashboardHeader />
      <div className="flex flex-1 overflow-hidden">
        <Sidebar />
        <main className="flex flex-1 p-4 md:p-8 gap-4 lg:flex-row flex-col">
          <div className="lg:w-2/5 w-full overflow-auto scrollbar-hide">
            <TemplateSelection />
          </div>
          <div className="flex-1 h-full hidden lg:block">
            <CvBox />
          </div>
        </main>
      </div>
    </div>
  )
}

export default Page
