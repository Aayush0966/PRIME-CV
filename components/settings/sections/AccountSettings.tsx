export default function AccountSettings() {
  return (
    <div className="space-y-8">
      <div className="space-y-2">
        <h2 className="text-2xl font-bold text-secondary dark:text-white">Account Settings</h2>
        <p className="text-secondaryText dark:text-gray-400">Manage your account preferences and security</p>
      </div>

      <div className="space-y-6">
        <div className="p-6 bg-white dark:bg-gray-800/50 rounded-2xl border border-gray-200 dark:border-gray-700 hover:border-primary/50 transition-colors">
          <h3 className="text-lg font-semibold text-secondary dark:text-white mb-4">Change Password</h3>
          <div className="space-y-4">
            <div className="space-y-2">
              <label className="text-sm font-medium text-secondary dark:text-gray-300">Current Password</label>
              <input
                type="password"
                placeholder="Enter current password"
                className="w-full px-4 py-3 rounded-xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800/50 focus:border-primary dark:focus:border-primary outline-none transition-colors"
              />
            </div>
            <div className="space-y-2">
              <label className="text-sm font-medium text-secondary dark:text-gray-300">New Password</label>
              <input
                type="password"
                placeholder="Enter new password"
                className="w-full px-4 py-3 rounded-xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800/50 focus:border-primary dark:focus:border-primary outline-none transition-colors"
              />
            </div>
            <div className="space-y-2">
              <label className="text-sm font-medium text-secondary dark:text-gray-300">Confirm New Password</label>
              <input
                type="password"
                placeholder="Confirm new password"
                className="w-full px-4 py-3 rounded-xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800/50 focus:border-primary dark:focus:border-primary outline-none transition-colors"
              />
            </div>
            <button className="w-full md:w-auto px-6 py-2.5 bg-primary text-white rounded-xl hover:bg-primary/90 transition-colors shadow-lg shadow-primary/25">
              Update Password
            </button>
          </div>
        </div>

        <div className="p-6 bg-white dark:bg-gray-800/50 rounded-2xl border border-gray-200 dark:border-gray-700 hover:border-primary/50 transition-colors">
          <h3 className="text-lg font-semibold text-secondary dark:text-white mb-4">Language Preferences</h3>
          <div className="space-y-2">
            <label className="text-sm font-medium text-secondary dark:text-gray-300">Select Language</label>
            <select className="w-full px-4 py-3 rounded-xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800/50 focus:border-primary dark:focus:border-primary outline-none transition-colors">
              <option value="en-US">English (US)</option>
              <option value="es">Spanish</option>
              <option value="fr">French</option>
              <option value="de">German</option>
            </select>
          </div>
        </div>

        <div className="p-6 bg-white dark:bg-gray-800/50 rounded-2xl border border-red-200 dark:border-red-900/50 hover:border-red-300 dark:hover:border-red-800/50 transition-colors">
          <h3 className="text-lg font-semibold text-red-600 dark:text-red-500 mb-2">Danger Zone</h3>
          <div className="space-y-4">
            <p className="text-sm text-gray-600 dark:text-gray-400">
              Once you delete your account, there is no going back. This will permanently delete your account and remove all your data.
            </p>
            <div className="flex items-center gap-4">
              <button className="px-6 py-2.5 bg-white dark:bg-gray-800 text-red-600 border-2 border-red-200 dark:border-red-900/50 rounded-xl hover:bg-red-50 dark:hover:bg-red-900/20 transition-colors">
                Cancel
              </button>
              <button className="px-6 py-2.5 bg-red-600 text-white rounded-xl hover:bg-red-700 transition-colors shadow-lg shadow-red-600/25">
                Delete Account
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
