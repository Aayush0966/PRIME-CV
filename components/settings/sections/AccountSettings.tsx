import { deleteAccount, updatePassword } from "@/app/actions/profile";
import { auth, signOut } from "@/auth";
import { Session } from "next-auth";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";

export default function AccountSettings({session}: {session: Session}) {  



  async function handlePasswordChange(formData: FormData) {
    const currentPassword = formData.get('currentPassword')?.toString()
    const newPassword = formData.get('newPassword')?.toString()
    const confirmPassword = formData.get('confirmPassword')?.toString()
    
    if (!currentPassword || !newPassword || !confirmPassword || confirmPassword !== newPassword) {
      return
    }

    await updatePassword(currentPassword, newPassword, session.user._id)
    console.log('Password updated')

  }

  async function handleDeleteAccount() {
    await deleteAccount(session.user._id);
    await signOut();
    redirect('/signin')
  }

  return (
    <div className="space-y-8">
      <div className="space-y-2">
        <h2 className="text-2xl font-bold text-secondary dark:text-white">Account Settings</h2>
        <p className="text-secondaryText dark:text-gray-400">Manage your account preferences and security</p>
      </div>

      <div className="space-y-6">
        <form action={handlePasswordChange} className="p-6 bg-white dark:bg-gray-800/50 rounded-2xl border border-gray-200 dark:border-gray-700 hover:border-primary/50 transition-colors">
          <h3 className="text-lg font-semibold text-secondary dark:text-white mb-4">Change Password</h3>
          <div className="space-y-4">
            <div className="space-y-2">
              <label className="text-sm font-medium text-secondary dark:text-gray-300">Current Password</label>
              <input
                name="currentPassword"
                type="password"
                placeholder="Enter current password"
                className="w-full px-4 py-3 rounded-xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800/50 focus:border-primary dark:focus:border-primary outline-none transition-colors"
              />
            </div>
            <div className="space-y-2">
              <label className="text-sm font-medium text-secondary dark:text-gray-300">New Password</label>
              <input
                name="newPassword"
                type="password"
                placeholder="Enter new password"
                className="w-full px-4 py-3 rounded-xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800/50 focus:border-primary dark:focus:border-primary outline-none transition-colors"
              />
            </div>
            <div className="space-y-2">
              <label className="text-sm font-medium text-secondary dark:text-gray-300">Confirm New Password</label>
              <input
                name="confirmPassword"
                type="password"
                placeholder="Confirm new password"
                className="w-full px-4 py-3 rounded-xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800/50 focus:border-primary dark:focus:border-primary outline-none transition-colors"
              />
            </div>
            <button type="submit" className="w-full md:w-auto px-6 py-2.5 bg-primary text-white rounded-xl hover:bg-primary/90 transition-colors shadow-lg shadow-primary/25">
              Update Password
            </button>
          </div>
        </form>

        <form action={handleDeleteAccount} className="p-6 bg-white dark:bg-gray-800/50 rounded-2xl border border-red-200 dark:border-red-900/50 hover:border-red-300 dark:hover:border-red-800/50 transition-colors">
          <h3 className="text-lg font-semibold text-red-600 dark:text-red-500 mb-2">Danger Zone</h3>
          <div className="space-y-4">
            <p className="text-sm text-gray-600 dark:text-gray-400">
              Once you delete your account, there is no going back. This will permanently delete your account and remove all your data.
            </p>
            <div className="flex items-center gap-4">
              <button type="button" className="px-6 py-2.5 bg-white dark:bg-gray-800 text-red-600 border-2 border-red-200 dark:border-red-900/50 rounded-xl hover:bg-red-50 dark:hover:bg-red-900/20 transition-colors">
                Cancel
              </button>
              <button type="submit" className="px-6 py-2.5 bg-red-600 text-white rounded-xl hover:bg-red-700 transition-colors shadow-lg shadow-red-600/25">
                Delete Account
              </button>
            </div>
          </div>
        </form>
      </div>
    </div>
  )
}
