export default function NotificationSettings() {
  const notifications = [
    {
      title: 'Push Notifications',
      description: 'Get notified when someone messages you',
      icon: (
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9" />
        </svg>
      )
    },
    {
      title: 'Email Notifications', 
      description: 'Receive email updates about your account activity',
      icon: (
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
        </svg>
      )
    },
    {
      title: 'Security Alerts',
      description: 'Get notified about important security updates',
      icon: (
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
        </svg>
      )
    }
  ]

  return (
    <div className="space-y-10">
      <div className="space-y-3">
        <h2 className="text-3xl font-bold bg-gradient-to-r from-secondary to-primary bg-clip-text text-transparent dark:from-white dark:to-primary-300">
          Notification Settings
        </h2>
        <p className="text-secondaryText dark:text-gray-400 text-lg">
          Manage how you receive notifications
        </p>
      </div>

      <div className="grid gap-6">
        {notifications.map((item, index) => (
          <div 
            key={index} 
            className="p-8 bg-white dark:bg-gray-800/50 rounded-3xl border-2 border-gray-100 dark:border-gray-700 hover:border-primary/50 transition-all duration-300 hover:shadow-xl hover:shadow-primary/5"
          >
            <div className="flex items-center justify-between gap-8">
              <div className="flex items-center gap-6">
                <div className="p-4 bg-primary/10 dark:bg-primary/20 rounded-xl text-primary dark:text-primary-400">
                  {item.icon}
                </div>
                <div className="space-y-1">
                  <h3 className="text-xl font-semibold text-secondary dark:text-white">
                    {item.title}
                  </h3>
                  <p className="text-base text-secondaryText dark:text-gray-400">
                    {item.description}
                  </p>
                </div>
              </div>
              <label className="relative inline-flex items-center cursor-pointer">
                <input type="checkbox" className="sr-only peer" />
                <div className="w-16 h-8 bg-gray-200 dark:bg-gray-700 peer-focus:ring-4 peer-focus:ring-primary/20 rounded-full peer peer-checked:after:translate-x-full after:content-[''] after:absolute after:top-1 after:left-1 after:bg-white after:border-gray-300 after:border after:rounded-full after:h-6 after:w-6 after:transition-all peer-checked:bg-primary"></div>
              </label>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
