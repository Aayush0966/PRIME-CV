import { updatePassword } from "@/app/actions/profile";

export function PasswordChangeForm({ userId }: { userId: string }) {

  async function handlePasswordChange(formData: FormData) {
    const currentPassword = formData.get('currentPassword')?.toString();
    const newPassword = formData.get('newPassword')?.toString();
    const confirmPassword = formData.get('confirmPassword')?.toString();
    
    if (!currentPassword || !newPassword || !confirmPassword || confirmPassword !== newPassword) {
      return;
    }

    await updatePassword(currentPassword, newPassword, userId);
  }

  return (
    <form action={handlePasswordChange} className="p-6 sm:p-8 bg-white dark:bg-gray-800/50 rounded-3xl border-2 border-gray-100 dark:border-gray-700 hover:border-primary/50 transition-all duration-300 hover:shadow-xl hover:shadow-primary/5">
      <h3 className="text-xl font-bold text-secondary dark:text-white mb-6 flex items-center gap-3">
        <span className="p-2 bg-primary/10 dark:bg-primary/20 rounded-lg">
          🔒
        </span>
        Change Password
      </h3>
      <div className="space-y-4">
        <div>
          <label htmlFor="currentPassword" className="block text-sm font-medium text-gray-700 dark:text-gray-200">
            Current Password
          </label>
          <input
            type="password"
            name="currentPassword"
            id="currentPassword"
            className="mt-1 block w-full rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 px-3 py-2 text-gray-900 dark:text-white focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
            required
          />
        </div>
        <div>
          <label htmlFor="newPassword" className="block text-sm font-medium text-gray-700 dark:text-gray-200">
            New Password
          </label>
          <input
            type="password"
            name="newPassword"
            id="newPassword"
            className="mt-1 block w-full rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 px-3 py-2 text-gray-900 dark:text-white focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
            required
          />
        </div>
        <div>
          <label htmlFor="confirmPassword" className="block text-sm font-medium text-gray-700 dark:text-gray-200">
            Confirm New Password
          </label>
          <input
            type="password"
            name="confirmPassword"
            id="confirmPassword"
            className="mt-1 block w-full rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 px-3 py-2 text-gray-900 dark:text-white focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
            required
          />
        </div>
        <button
          type="submit"
          className="w-full rounded-lg bg-primary px-4 py-2 text-white hover:bg-primary/90 focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2"
        >
          Update Password
        </button>
      </div>
    </form>
  );
} 