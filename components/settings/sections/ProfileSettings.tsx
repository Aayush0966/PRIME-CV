export default function ProfileSettings() {
  return (
    <div className="space-y-8">
      <div className="flex flex-col md:flex-row md:items-center gap-6">
        <div className="relative group">
          <img
            src="/placeholder-avatar.jpg"
            alt="Profile"
            className="w-28 h-28 rounded-2xl object-cover border-4 border-primary/10 dark:border-primary/20 transition-transform group-hover:scale-105"
          />
          <button className="absolute bottom-2 right-2 bg-primary text-white p-2.5 rounded-xl shadow-lg hover:bg-primary/90 transition-all duration-200 hover:scale-110">
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path d="M12 4v16m8-8H4" strokeWidth="2" strokeLinecap="round"/>
            </svg>
          </button>
        </div>
        <div className="space-y-2 flex-1">
          <h2 className="text-2xl font-bold tracking-tight text-gray-900 dark:text-gray-50">
            Profile Information
          </h2>
          <p className="text-muted-foreground dark:text-gray-400">
            Update your photo and personal details here
          </p>
        </div>
      </div>
      
      <div className="space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="space-y-2">
            <label className="text-sm font-medium text-gray-900 dark:text-gray-300">
              First Name
            </label>
            <input
              type="text"
              placeholder="Enter your first name"
              className="w-full px-4 py-3 rounded-xl border border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900 text-gray-900 dark:text-gray-50 focus:border-primary dark:focus:border-primary outline-none transition-colors"
            />
          </div>
          <div className="space-y-2">
            <label className="text-sm font-medium text-gray-900 dark:text-gray-300">
              Last Name
            </label>
            <input
              type="text"
              placeholder="Enter your last name"
              className="w-full px-4 py-3 rounded-xl border border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900 text-gray-900 dark:text-gray-50 focus:border-primary dark:focus:border-primary outline-none transition-colors"
            />
          </div>
        </div>

        <div className="space-y-2">
          <label className="text-sm font-medium text-gray-900 dark:text-gray-300">
            Email Address
          </label>
          <input
            type="email"
            placeholder="Enter your email"
            className="w-full px-4 py-3 rounded-xl border border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900 text-gray-900 dark:text-gray-50 focus:border-primary dark:focus:border-primary outline-none transition-colors"
          />
        </div>

        <div className="space-y-2">
          <label className="text-sm font-medium text-gray-900 dark:text-gray-300">
            Bio
          </label>
          <textarea
            placeholder="Tell us about yourself"
            className="w-full px-4 py-3 rounded-xl border border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900 text-gray-900 dark:text-gray-50 focus:border-primary dark:focus:border-primary outline-none transition-colors min-h-[120px] resize-none"
          />
        </div>

        <div className="flex justify-end space-x-4">
          <button className="px-6 py-2.5 rounded-xl border border-gray-200 dark:border-gray-800 text-gray-900 dark:text-gray-50 hover:bg-gray-50 dark:hover:bg-gray-800/50 transition-colors">
            Cancel
          </button>
          <button className="bg-primary text-white px-6 py-2.5 rounded-xl hover:bg-primary/90 transition-colors shadow-lg shadow-primary/25">
            Save Changes
          </button>
        </div>
      </div>
    </div>
  )
}
