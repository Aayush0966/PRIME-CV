// app/settings/SettingsLayoutWrapper.tsx
import SettingsLayout from './SettingsLayout';
import { getUser } from "@/app/actions/profile";
import { auth } from '@/auth';
import { User } from 'next-auth';
import { redirect } from 'next/navigation';



export default async function SettingsLayoutWrapper() {
    
  const session = await auth();

  if (!session) {
    console.log('No session found, redirecting to signin');
    redirect('/signin');
  }

  // Use the cached version instead of direct getUser call
  const userData = await getUser(session.user._id);

  if (!userData) {
    console.log('No user data found, redirecting to signin');
    redirect('/signin');
  }

  return <SettingsLayout userData={userData as User} />;
}
