export const dynamic = 'force-dynamic';
import DashboardHeader from '@/components/dashboard/DashboardHeader';
import Dashboard from '@/components/dashboard/Dashboard'; // Import the new Dashboard component
import CvBox from '@/components/dashboard/CvBox'; // Import CvBox


async function Page() {

  return (
    <>
      <div className="flex overflow-hidden flex-col h-screen bg-background dark:bg-darkBackground">
        <DashboardHeader />
        <div className="flex flex-1 overflow-hidden">
          <Dashboard />
          <div className="flex-1 h-full w-full hidden xl:block">
            <CvBox />
          </div>
        </div>
      </div>
    </>
  );
}

export default Page;
