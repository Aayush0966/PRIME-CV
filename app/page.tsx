import LandingPage from '@/components/landing page/LandingPage';

export default function Home() {
  return (
    <div className="bg-background dark:bg-darkBackground min-h-screen">
      <div className="overflow-y-auto scrollbar-hide max-h-screen">
        <LandingPage />
      </div>
    </div>
  );
}
