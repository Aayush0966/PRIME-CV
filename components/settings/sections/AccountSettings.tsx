import { deleteAccount, updatePassword } from "@/app/actions/profile";
import { auth, signOut } from "@/auth";
import { Session } from "next-auth";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { useState } from "react";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";

export default function AccountSettings({session}: {session: Session}) {  
  async function handlePasswordChange(formData: FormData) {
    const currentPassword = formData.get('currentPassword')?.toString();
    const newPassword = formData.get('newPassword')?.toString();
    const confirmPassword = formData.get('confirmPassword')?.toString();
    
    if (!currentPassword || !newPassword || !confirmPassword || confirmPassword !== newPassword) {
      return;
    }

    await updatePassword(currentPassword, newPassword, session.user._id);
    console.log('Password updated');
  }

  async function handleDeleteAccount() {
    await deleteAccount(session.user._id);
    await signOut();
    redirect('/signin');
  }

  return (
    <div className="max-w-4xl mx-auto space-y-10 p-4 sm:p-6">
      <div className="space-y-3">
        <h2 className="text-2xl sm:text-3xl font-bold bg-gradient-to-r from-secondary to-primary bg-clip-text text-transparent dark:from-white dark:to-primary-300">
          Account Settings
        </h2>
        <p className="text-secondaryText dark:text-gray-400 text-base sm:text-lg">
          Manage your account preferences and security
        </p>
      </div>

      <div className="space-y-8">
        <form action={handlePasswordChange} className="p-6 sm:p-8 bg-white dark:bg-gray-800/50 rounded-3xl border-2 border-gray-100 dark:border-gray-700 hover:border-primary/50 transition-all duration-300 hover:shadow-xl hover:shadow-primary/5">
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
              className="w-full sm:w-auto px-8 py-3.5 bg-primary text-white rounded-2xl hover:bg-primary/90 transition-all duration-300 shadow-lg shadow-primary/25 hover:shadow-xl hover:shadow-primary/30 font-medium"
            >
              Update Password
            </button>
          </div>
        </form>

        <div className="p-6 sm:p-8 bg-white dark:bg-gray-800/50 rounded-3xl border-2 border-red-100 dark:border-red-900/50 hover:border-red-300 dark:hover:border-red-800/50 transition-all duration-300 hover:shadow-xl hover:shadow-red-500/5">
          <h3 className="text-lg sm:text-xl font-bold text-red-600 dark:text-red-500 mb-4 flex items-center gap-3">
            <span className="p-2 bg-red-100 dark:bg-red-900/30 rounded-lg">
              ⚠️
            </span>
            Danger Zone
          </h3>
          <div className="space-y-6">
            <p className="text-sm sm:text-base text-gray-600 dark:text-gray-400 leading-relaxed">
              Once you delete your account, there is no going back. This action will permanently delete your account and remove all your data from our servers.
            </p>
            <AlertDialog>
              <AlertDialogTrigger asChild>
                <button 
                  type="button" 
                  className="w-full sm:w-auto px-8 py-3.5 bg-red-600 text-white rounded-2xl hover:bg-red-700 transition-all duration-300 shadow-lg shadow-red-600/25 hover:shadow-xl hover:shadow-red-600/30 font-medium"
                >
                  Delete Account
                </button>
              </AlertDialogTrigger>
              <AlertDialogContent className="bg-white dark:bg-gray-800 border-2 border-gray-100 dark:border-gray-700">
                <AlertDialogHeader>
                  <AlertDialogTitle className="text-xl font-bold text-secondary dark:text-white">
                    Are you absolutely sure?
                  </AlertDialogTitle>
                  <AlertDialogDescription className="text-gray-600 dark:text-gray-400">
                    This action cannot be undone. This will permanently delete your account and remove all your data from our servers.
                  </AlertDialogDescription>
                </AlertDialogHeader>
                <AlertDialogFooter>
                  <AlertDialogCancel className="px-6 py-2.5 bg-white dark:bg-gray-800 text-gray-600 border-2 border-gray-200 dark:border-gray-700 rounded-xl hover:bg-gray-50 dark:hover:bg-gray-700/50 transition-all duration-300 font-medium">
                    Cancel
                  </AlertDialogCancel>
                  <AlertDialogAction
                    onClick={handleDeleteAccount}
                    className="px-6 py-2.5 bg-red-600 text-white rounded-xl hover:bg-red-700 transition-all duration-300 shadow-lg shadow-red-600/25 hover:shadow-xl hover:shadow-red-600/30 font-medium"
                  >
                    Delete Account
                  </AlertDialogAction>
                </AlertDialogFooter>
              </AlertDialogContent>
            </AlertDialog>
          </div>
        </div>
      </div>
    </div>
  );
}