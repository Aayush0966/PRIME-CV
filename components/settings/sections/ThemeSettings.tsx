import { useTheme } from "next-themes"

export default function ThemeSettings() {
  const { theme, setTheme } = useTheme()

  return (
    <div className="space-y-10">
      <div className="space-y-3">
        <h2 className="text-3xl font-bold bg-gradient-to-r from-secondary to-primary bg-clip-text text-transparent dark:from-white dark:to-primary-300">
          Appearance
        </h2>
        <p className="text-secondaryText dark:text-gray-400 text-lg">
          Customize how the app looks and feels
        </p>
      </div>

      <div className="p-8 bg-white dark:bg-gray-800/50 rounded-3xl border-2 border-gray-100 dark:border-gray-700 hover:border-primary/50 transition-all duration-300 hover:shadow-xl hover:shadow-primary/5">
        <h3 className="text-xl font-bold text-secondary dark:text-white mb-6 flex items-center gap-3">
          <span className="p-2 bg-primary/10 dark:bg-primary/20 rounded-lg">
            🎨
          </span>
          Theme Mode
        </h3>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <label className="relative group cursor-pointer">
            <input 
              type="radio" 
              name="theme" 
              className="peer sr-only" 
              checked={theme === 'light'}
              onChange={() => setTheme('light')}
            />
            <div className="p-6 rounded-2xl border-2 border-gray-100 dark:border-gray-700 hover:border-primary dark:hover:border-primary peer-checked:border-primary peer-checked:bg-primary/5 dark:peer-checked:bg-primary/10 transition-all duration-300 hover:shadow-lg">
              <div className="flex flex-col items-center gap-4 text-center">
                <div className="p-4 bg-white dark:bg-gray-800 rounded-xl shadow-md">
                  <svg className="w-8 h-8 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707" strokeWidth="2" strokeLinecap="round"/>
                  </svg>
                </div>
                <div>
                  <h4 className="text-lg font-semibold text-secondary dark:text-white mb-1">Light Mode</h4>
                  <p className="text-sm text-secondaryText dark:text-gray-400">Use light theme</p>
                </div>
              </div>
            </div>
          </label>

          <label className="relative group cursor-pointer">
            <input 
              type="radio" 
              name="theme" 
              className="peer sr-only" 
              checked={theme === 'dark'}
              onChange={() => setTheme('dark')}
            />
            <div className="p-6 rounded-2xl border-2 border-gray-100 dark:border-gray-700 hover:border-primary dark:hover:border-primary peer-checked:border-primary peer-checked:bg-primary/5 dark:peer-checked:bg-primary/10 transition-all duration-300 hover:shadow-lg">
              <div className="flex flex-col items-center gap-4 text-center">
                <div className="p-4 bg-white dark:bg-gray-800 rounded-xl shadow-md">
                  <svg className="w-8 h-8 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z" strokeWidth="2" strokeLinecap="round"/>
                  </svg>
                </div>
                <div>
                  <h4 className="text-lg font-semibold text-secondary dark:text-white mb-1">Dark Mode</h4>
                  <p className="text-sm text-secondaryText dark:text-gray-400">Use dark theme</p>
                </div>
              </div>
            </div>
          </label>

          <label className="relative group cursor-pointer">
            <input 
              type="radio" 
              name="theme" 
              className="peer sr-only" 
              checked={theme === 'system'}
              onChange={() => setTheme('system')}
            />
            <div className="p-6 rounded-2xl border-2 border-gray-100 dark:border-gray-700 hover:border-primary dark:hover:border-primary peer-checked:border-primary peer-checked:bg-primary/5 dark:peer-checked:bg-primary/10 transition-all duration-300 hover:shadow-lg">
              <div className="flex flex-col items-center gap-4 text-center">
                <div className="p-4 bg-white dark:bg-gray-800 rounded-xl shadow-md">
                  <svg className="w-8 h-8 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path d="M4 6a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v7a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6z" strokeWidth="2" strokeLinecap="round"/>
                    <path d="M14 15c0 3 2 5 2 5H8s2-2 2-5" strokeWidth="2" strokeLinecap="round"/>
                  </svg>
                </div>
                <div>
                  <h4 className="text-lg font-semibold text-secondary dark:text-white mb-1">System</h4>
                  <p className="text-sm text-secondaryText dark:text-gray-400">Match system theme</p>
                </div>
              </div>
            </div>
          </label>
        </div>
      </div>
    </div>
  )
}
