export default function ThemeSettings() {
  return (
    <div className="space-y-8">
      <div className="space-y-2">
        <h2 className="text-2xl font-bold tracking-tight text-gray-900 dark:text-gray-50">
          Appearance
        </h2>
        <p className="text-muted-foreground dark:text-gray-400">
          Customize how the app looks and feels
        </p>
      </div>

      <div className="grid gap-6">
        <div className="space-y-4">
          <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-50">
            Theme Mode
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <label className="relative group cursor-pointer">
              <input type="radio" name="theme" className="peer sr-only" />
              <div className="p-4 rounded-xl border-2 border-gray-200 dark:border-gray-800 hover:border-primary dark:hover:border-primary peer-checked:border-primary peer-checked:bg-primary/5 dark:peer-checked:bg-primary/10 transition-all">
                <div className="flex items-center gap-4">
                  <div className="p-3 bg-white dark:bg-gray-800 rounded-xl shadow-sm">
                    <svg className="w-6 h-6 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707" strokeWidth="2" strokeLinecap="round"/>
                    </svg>
                  </div>
                  <div>
                    <h4 className="font-medium text-secondary dark:text-white">Light Mode</h4>
                    <p className="text-sm text-secondaryText dark:text-gray-400">Use light theme</p>
                  </div>
                </div>
              </div>
            </label>

            <label className="relative group cursor-pointer">
              <input type="radio" name="theme" className="peer sr-only" />
              <div className="p-4 rounded-xl border-2 border-gray-200 dark:border-gray-800 hover:border-primary dark:hover:border-primary peer-checked:border-primary peer-checked:bg-primary/5 dark:peer-checked:bg-primary/10 transition-all">
                <div className="flex items-center gap-4">
                  <div className="p-3 bg-white dark:bg-gray-800 rounded-xl shadow-sm">
                    <svg className="w-6 h-6 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z" strokeWidth="2" strokeLinecap="round"/>
                    </svg>
                  </div>
                  <div>
                    <h4 className="font-medium text-secondary dark:text-white">Dark Mode</h4>
                    <p className="text-sm text-secondaryText dark:text-gray-400">Use dark theme</p>
                  </div>
                </div>
              </div>
            </label>
          </div>
        </div>

        <div className="space-y-4">
          <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-50">
            Color Scheme
          </h3>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
            {['Orange', 'Blue', 'Green', 'Purple'].map((color) => (
              <label key={color} className="relative group cursor-pointer">
                <input type="radio" name="color" className="peer sr-only" />
                <div className="p-4 rounded-xl border-2 border-gray-200 dark:border-gray-800 hover:border-primary dark:hover:border-primary peer-checked:border-primary peer-checked:bg-primary/5 dark:peer-checked:bg-primary/10 transition-all text-center">
                  <span className="font-medium text-gray-900 dark:text-gray-50">
                    {color}
                  </span>
                </div>
              </label>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
