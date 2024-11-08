// app/settings/page.tsx
import SettingsLayout from '@/components/settings/SettingsLayout';
import { getUser } from "@/app/actions/profile";
import { auth } from '@/auth';
import { unstable_cache } from 'next/cache';
import { User } from 'next-auth';

// Cache duration in seconds
const CACHE_DURATION = 300; // 5 minutes

export default async function SettingsPage() {
  const session = await auth();
  if (!session) return null;

  const userId = session.user._id;
  
  // Enhanced cache configuration with tags
  const getCachedUser = unstable_cache(
    async () => getUser(userId),
    [`user-${userId}`],
    {
      revalidate: CACHE_DURATION,
      tags: [
        'settings'
      ]
    }
  );

  const userData = await getCachedUser();
  if (!userData) return null;

  return <SettingsLayout userData={userData as User} />;
}