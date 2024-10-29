import { auth } from '@/auth';
import LandingPage from '@/components/landing page/LandingPage';
import { redirect } from 'next/navigation';


export default async function Home() {

  const session = await auth()

  return (
    <div className="bg-background dark:bg-darkBackground min-h-screen">
      {
        session && session?.user ?
         redirect('/dashboard')
         :
          <LandingPage />
        
      }
    </div>
  );
}
