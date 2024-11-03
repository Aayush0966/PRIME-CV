'use client'

import ProfileSettings from './sections/ProfileSettings'
import ThemeSettings from './sections/ThemeSettings'
import NotificationSettings from './sections/NotificationSettings'
import AccountSettings from './sections/AccountSettings'
import { useEffect, useState } from 'react'
import { useRouter, useSearchParams } from 'next/navigation'
import { useSession } from 'next-auth/react'
import { Session, User } from 'next-auth'
import { toast } from 'react-hot-toast'

const SettingsLayout = ({userData}: { userData: User}) => {
  const [activeSection, setActiveSection] = useState('profile')
  const router = useRouter()
  const searchParams = useSearchParams();
  const successMessage = searchParams.get('success');
  const {data: session} = useSession();

  const menuItems = [
    { id: 'profile', label: 'Profile', icon: '👤', component: ProfileSettings },
    { id: 'theme', label: 'Theme', icon: '🎨', component: ThemeSettings },
    { id: 'notifications', label: 'Notifications', icon: '🔔', component: NotificationSettings },
    ...(userData.provider === "credentials" ? [{ id: 'account', label: 'Account', icon: '⚙️', component: AccountSettings }] : []),
  ]

  const getActiveComponent = () => {
    switch (activeSection) {
      case 'profile':
        return session ? <ProfileSettings userData={userData} session={session} /> : null;
      case 'theme':
        return <ThemeSettings />;
      case 'notifications':
        return <NotificationSettings />;
      case 'account':
        return userData?.provider === "credentials" ? session ? <AccountSettings session={session} /> : null : null;
      default:
        return (
          <div className="text-center text-gray-500 dark:text-gray-400">
            Select a section to view settings
          </div>
        );
    }
  }

  useEffect(() => {
    let toastId: string | undefined;
    if (successMessage) {
      toastId = toast.success(successMessage);
    }
    return () => {
      if (toastId) {
        toast.dismiss(toastId);
      }
    };
  }, [successMessage]);

  return (
    <div className="min-h-screen w-full bg-background dark:bg-gray-950 transition-colors duration-300">
      <div className="w-full h-full p-4 sm:p-6 lg:p-8">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-3xl font-bold text-secondary dark:text-white mb-2">Settings</h1>
            <p className="text-secondaryText dark:text-gray-400">Manage your account preferences and settings</p>
          </div>
          <button 
            onClick={() => router.back()}
            className="px-6 py-2.5 bg-white dark:bg-gray-800 text-secondary dark:text-gray-200 border border-gray-200 dark:border-gray-700 rounded-xl hover:bg-gray-50 dark:hover:bg-gray-700 transition-all duration-200 shadow-sm hover:shadow-md"
          >
            ← Back
          </button>
        </div>

        <div className="bg-white dark:bg-gray-900 rounded-2xl shadow-2xl overflow-hidden h-[calc(100vh-12rem)] border dark:border-gray-800">
          <div className="h-full lg:grid lg:grid-cols-12">
            {/* Sidebar */}
            <div className="lg:col-span-3 bg-gray-50 dark:bg-gradient-to-b dark:from-gray-900 dark:to-gray-950 h-full">
              <nav className="sticky top-0 p-4 sm:p-6 space-y-2">
                {menuItems.map((item) => (
                  <button
                    key={item.id}
                    onClick={() => setActiveSection(item.id)}
                    className={`w-full flex items-center px-4 py-3.5 text-sm font-medium rounded-xl transition-all duration-200 
                    ${activeSection === item.id
                      ? 'bg-primary/10 text-primary dark:bg-primary/20 dark:text-primary-300 shadow-lg dark:shadow-primary/10'
                      : 'text-secondary hover:bg-gray-100 dark:text-gray-300 dark:hover:bg-gray-800/50'
                    } group`}
                  >
                    <span className={`mr-3 text-xl group-hover:scale-110 transition-transform duration-200 
                      ${activeSection === item.id ? 'scale-110' : ''}`}>
                      {item.icon}
                    </span>
                    <span className="font-semibold">{item.label}</span>
                    {activeSection === item.id && (
                      <span className="ml-auto w-1.5 h-1.5 rounded-full bg-primary dark:bg-primary-400 animate-blob" />
                    )}
                  </button>
                ))}
              </nav>
            </div>

            {/* Content Area */}
            <div className="lg:col-span-9 px-4 sm:px-8 py-6 lg:py-8 bg-white dark:bg-gradient-to-br dark:from-gray-900 dark:to-gray-950 border-t lg:border-t-0 lg:border-l border-gray-200 dark:border-gray-800 h-full overflow-y-auto">
              <div className="max-w-4xl mx-auto h-full">
                <div className=" dark:bg-gradient-to-br dark:from-gray-900 dark:to-gray-950  rounded-2xl p-6h-full ">
                  {getActiveComponent()}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default SettingsLayout