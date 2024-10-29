'use client'

import ProfileSettings from './sections/ProfileSettings'
import ThemeSettings from './sections/ThemeSettings'
import NotificationSettings from './sections/NotificationSettings'
import AccountSettings from './sections/AccountSettings'
import { useState } from 'react'
import { useRouter } from 'next/navigation'

const SettingsLayout = () => {
  const [activeSection, setActiveSection] = useState('profile')
  const router = useRouter()

  const menuItems = [
    { id: 'profile', label: 'Profile', icon: '👤', component: ProfileSettings },
    { id: 'theme', label: 'Theme', icon: '🎨', component: ThemeSettings },
    { id: 'notifications', label: 'Notifications', icon: '🔔', component: NotificationSettings },
    { id: 'account', label: 'Account', icon: '⚙️', component: AccountSettings },
  ]

  const ActiveComponent = menuItems.find(item => item.id === activeSection)?.component

  return (
    <div className="min-h-screen bg-background dark:bg-darkBackground transition-colors duration-300">
      <div className="max-w-[1400px] mx-auto p-4 sm:p-6 lg:p-8">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-3xl font-bold text-secondary dark:text-white mb-2">Settings</h1>
            <p className="text-secondaryText dark:text-gray-400">Manage your account preferences and settings</p>
          </div>
          <button 
            onClick={() => router.back()}
            className="px-6 py-2.5 bg-white dark:bg-gray-800 text-secondary dark:text-white border border-gray-200 dark:border-gray-700 rounded-xl hover:bg-gray-50 dark:hover:bg-gray-700/50 transition-colors shadow-sm"
          >
            ← Back
          </button>
        </div>

        <div className="bg-white dark:bg-secondary rounded-lg shadow-xl overflow-hidden">
          <div className="lg:grid lg:grid-cols-12 min-h-[700px]">
            {/* Sidebar */}
            <div className="lg:col-span-3 bg-gray-50 dark:bg-gray-800/50">
              <nav className="sticky top-0 p-4 sm:p-6 space-y-2">
                {menuItems.map((item) => (
                  <button
                    key={item.id}
                    onClick={() => setActiveSection(item.id)}
                    className={`w-full flex items-center px-4 py-3.5 text-sm font-medium rounded-xl transition-all duration-200 
                    ${activeSection === item.id
                      ? 'bg-primary/10 text-primary dark:bg-primary/20 dark:text-lightAccent shadow-sm'
                      : 'text-secondary hover:bg-gray-100 dark:text-gray-300 dark:hover:bg-gray-700/50'
                    } group`}
                  >
                    <span className={`mr-3 text-xl group-hover:scale-110 transition-transform duration-200 
                      ${activeSection === item.id ? 'scale-110' : ''}`}>
                      {item.icon}
                    </span>
                    <span className="font-semibold">{item.label}</span>
                    {activeSection === item.id && (
                      <span className="ml-auto w-1.5 h-1.5 rounded-full bg-primary dark:bg-lightAccent animate-blob" />
                    )}
                  </button>
                ))}
              </nav>
            </div>

            {/* Content Area */}
            <div className="lg:col-span-9 px-4 sm:px-8 py-6 lg:py-8 bg-white dark:bg-secondary border-t lg:border-t-0 lg:border-l border-gray-200 dark:border-gray-700">
              <div className="max-w-4xl mx-auto">
                <div className="bg-gray-50 dark:bg-gray-800/30 rounded-2xl p-6 shadow-sm">
                  {ActiveComponent ? (
                    <ActiveComponent />
                  ) : (
                    <div className="text-center text-gray-500 dark:text-gray-400">
                      Select a section to view settings
                    </div>
                  )}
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
