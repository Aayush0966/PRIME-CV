'use client'

import ProfileSettings from './sections/ProfileSettings'
import ThemeSettings from './sections/ThemeSettings'
import AccountSettings from './sections/AccountSettings'
import { useEffect, useState } from 'react'
import { useRouter, useSearchParams } from 'next/navigation'
import { useSession } from 'next-auth/react'
import { Session, User } from 'next-auth'
import { toast } from 'react-hot-toast'

const SettingsLayout = ({userData}: { userData: User}) => {
  const [activeSection, setActiveSection] = useState('profile')
  const router = useRouter()
  const searchParams = useSearchParams()
  const successMessage = searchParams.get('success')
  const {data: session} = useSession()

  const menuItems = [
    { id: 'profile', label: 'Profile', icon: '👤', component: ProfileSettings },
    { id: 'theme', label: 'Theme', icon: '🎨', component: ThemeSettings },
    ...(userData.provider === "credentials" ? [{ id: 'account', label: 'Account', icon: '⚙️', component: AccountSettings }] : []),
  ]

  const getActiveComponent = () => {
    switch (activeSection) {
      case 'profile':
        return session ? <ProfileSettings userData={userData} session={session} /> : null;
      case 'theme':
        return <ThemeSettings />;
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
      <div className="w-full h-full p-3 sm:p-4 md:p-6 lg:p-8">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6 sm:mb-8">
          <div>
            <h1 className="text-2xl sm:text-3xl font-bold text-secondary dark:text-white mb-1 sm:mb-2">Settings</h1>
            <p className="text-sm sm:text-base text-secondaryText dark:text-gray-400">Manage your account preferences and settings</p>
          </div>
          <button 
            onClick={() => router.back()}
            className="self-start sm:self-auto px-4 sm:px-6 py-2 sm:py-2.5 bg-white dark:bg-gray-800 text-secondary dark:text-gray-200 border border-gray-200 dark:border-gray-700 rounded-xl hover:bg-gray-50 dark:hover:bg-gray-700 transition-all duration-200 shadow-sm hover:shadow-md text-sm sm:text-base"
          >
            ← Back
          </button>
        </div>

        <div className="bg-white dark:bg-gray-900 rounded-xl sm:rounded-2xl shadow-xl sm:shadow-2xl overflow-hidden h-[calc(100vh-11rem)] sm:h-[calc(100vh-12rem)] border dark:border-gray-800">
          <div className="h-full flex flex-col lg:grid lg:grid-cols-12">
            {/* Navigation - Horizontal on mobile, Vertical on desktop */}
            <div className="lg:col-span-3 bg-gray-50 dark:bg-gradient-to-b dark:from-gray-900 dark:to-gray-950">
              <nav className="flex lg:flex-col p-2 lg:p-6 space-x-2 lg:space-x-0 lg:space-y-2 overflow-hidden lg:overflow-x-visible">
                {menuItems.map((item) => (
                  <button
                    key={item.id}
                    onClick={() => setActiveSection(item.id)}
                    className={`
                      flex items-center whitespace-nowrap px-2 lg:px-4 py-2.5 lg:py-3.5 text-sm font-medium rounded-xl transition-all duration-200 
                      flex-shrink-0 lg:flex-shrink
                      ${activeSection === item.id
                        ? 'bg-primary/10 text-primary dark:bg-primary/20 dark:text-primary-300 shadow-lg dark:shadow-primary/10'
                        : 'text-secondary hover:bg-gray-100 dark:text-gray-300 dark:hover:bg-gray-800/50'
                      } group
                    `}
                  >
                    <span className={`mr-2 lg:mr-3 text-lg lg:text-xl group-hover:scale-110 transition-transform duration-200 
                      ${activeSection === item.id ? 'scale-110' : ''}`}>
                      {item.icon}
                    </span>
                    <span className="font-semibold">{item.label}</span>
                    {activeSection === item.id && (
                      <span className="ml-2 lg:ml-auto w-1.5 h-1.5 rounded-full bg-primary dark:bg-primary-400 animate-blob" />
                    )}
                  </button>
                ))}
              </nav>
            </div>

            {/* Content Area */}
            <div className="lg:col-span-9 flex-1 px-3 sm:px-6 lg:px-8 py-4 sm:py-6 lg:py-8 bg-white dark:bg-gradient-to-br dark:from-gray-900 dark:to-gray-950 border-t lg:border-t-0 lg:border-l border-gray-200 dark:border-gray-800 overflow-y-auto scrollbar-hide">
              <div className="max-w-4xl mx-auto">
                <div className="dark:bg-gradient-to-br dark:from-gray-900 dark:to-gray-950 rounded-xl sm:rounded-2xl p-4 sm:p-6">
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