// app/settings/page.tsx
export const dynamic = 'force-dynamic';

import SettingsLayout from '@/components/settings/SettingsLayout';
import { getUser } from "@/app/actions/profile";
import { auth } from '@/auth';
import { User } from 'next-auth';

export default async function SettingsPage() {
  const session = await auth();

  if (!session) {
    return null;
  }

  const userData = await getUser(session.user._id);
  if (!userData) {
    return null;
  }

  return <SettingsLayout userData={userData as User} />;
}