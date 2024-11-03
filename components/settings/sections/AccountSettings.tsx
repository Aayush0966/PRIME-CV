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
    <div className="space-y-10">
      <div className="space-y-3">
        <h2 className="text-3xl font-bold bg-gradient-to-r from-secondary to-primary bg-clip-text text-transparent dark:from-white dark:to-primary-300">
          Account Settings
        </h2>
        <p className="text-secondaryText dark:text-gray-400 text-lg">
          Manage your account preferences and security
        </p>
      </div>

      <div className="space-y-8">
        <form action={handlePasswordChange} className="p-8 bg-white dark:bg-gray-800/50 rounded-3xl border-2 border-gray-100 dark:border-gray-700 hover:border-primary/50 transition-all duration-300 hover:shadow-xl hover:shadow-primary/5">
          <h3 className="text-xl font-bold text-secondary dark:text-white mb-6 flex items-center gap-3">
            <span className="p-2 bg-primary/10 dark:bg-primary/20 rounded-lg">
              🔒
            </span>
            Change Password
          </h3>
          <div className="space-y-6">
            <div className="space-y-2">
              <label className="text-sm font-semibold text-secondary dark:text-gray-300">Current Password</label>
              <input
                name="currentPassword"
                type="password"
                placeholder="Enter current password"
                className="w-full px-5 py-3.5 rounded-2xl border-2 border-gray-100 dark:border-gray-700 bg-white dark:bg-gray-800/50 focus:border-primary dark:focus:border-primary outline-none transition-all duration-300 focus:shadow-lg focus:shadow-primary/10"
              />
            </div>
            <div className="space-y-2">
              <label className="text-sm font-semibold text-secondary dark:text-gray-300">New Password</label>
              <input
                name="newPassword"
                type="password"
                placeholder="Enter new password"
                className="w-full px-5 py-3.5 rounded-2xl border-2 border-gray-100 dark:border-gray-700 bg-white dark:bg-gray-800/50 focus:border-primary dark:focus:border-primary outline-none transition-all duration-300 focus:shadow-lg focus:shadow-primary/10"
              />
            </div>
            <div className="space-y-2">
              <label className="text-sm font-semibold text-secondary dark:text-gray-300">Confirm New Password</label>
              <input
                name="confirmPassword"
                type="password"
                placeholder="Confirm new password"
                className="w-full px-5 py-3.5 rounded-2xl border-2 border-gray-100 dark:border-gray-700 bg-white dark:bg-gray-800/50 focus:border-primary dark:focus:border-primary outline-none transition-all duration-300 focus:shadow-lg focus:shadow-primary/10"
              />
            </div>
            <button 
              type="submit" 
              className="w-full md:w-auto px-8 py-3.5 bg-primary text-white rounded-2xl hover:bg-primary/90 transition-all duration-300 shadow-lg shadow-primary/25 hover:shadow-xl hover:shadow-primary/30 font-medium"
            >
              Update Password
            </button>
          </div>
        </form>

        <form action={handleDeleteAccount} className="p-8 bg-white dark:bg-gray-800/50 rounded-3xl border-2 border-red-100 dark:border-red-900/50 hover:border-red-300 dark:hover:border-red-800/50 transition-all duration-300 hover:shadow-xl hover:shadow-red-500/5">
          <h3 className="text-xl font-bold text-red-600 dark:text-red-500 mb-4 flex items-center gap-3">
            <span className="p-2 bg-red-100 dark:bg-red-900/30 rounded-lg">
              ⚠️
            </span>
            Danger Zone
          </h3>
          <div className="space-y-6">
            <p className="text-base text-gray-600 dark:text-gray-400 leading-relaxed">
              Once you delete your account, there is no going back. This action will permanently delete your account and remove all your data from our servers.
            </p>
            <div className="flex items-center gap-4">
              <button 
                type="button" 
                className="px-8 py-3.5 bg-white dark:bg-gray-800 text-red-600 border-2 border-red-200 dark:border-red-900/50 rounded-2xl hover:bg-red-50 dark:hover:bg-red-900/20 transition-all duration-300 font-medium"
              >
                Cancel
              </button>
              <button 
                type="submit" 
                className="px-8 py-3.5 bg-red-600 text-white rounded-2xl hover:bg-red-700 transition-all duration-300 shadow-lg shadow-red-600/25 hover:shadow-xl hover:shadow-red-600/30 font-medium"
              >
                Delete Account
              </button>
            </div>
          </div>
        </form>
      </div>
    </div>
  )
}
