import { deleteAccount } from "@/app/actions/profile";
import { signOut } from "@/auth";
import { redirect } from "next/navigation";

export function DangerZone({ userId }: { userId: string }) {

    async function handleDeleteAccount() {
        await deleteAccount(userId);
        await signOut();
        redirect('/signin');
      }

  return (
    <div className="p-6 sm:p-8 bg-white dark:bg-gray-800/50 rounded-3xl border-2 border-red-200 dark:border-red-900/50 hover:border-red-500/50 transition-all duration-300 hover:shadow-xl hover:shadow-red-500/5">
      <h3 className="text-xl font-bold text-red-600 dark:text-red-400 mb-6 flex items-center gap-3">
        <span className="p-2 bg-red-500/10 dark:bg-red-500/20 rounded-lg">
          ⚠️
        </span>
        Danger Zone
      </h3>
      <div className="space-y-4">
        <p className="text-gray-600 dark:text-gray-300">
          Once you delete your account, there is no going back. Please be certain.
        </p>
        <button
          onClick={handleDeleteAccount}
          className="w-full rounded-lg bg-red-600 px-4 py-2 text-white hover:bg-red-700 focus:outline-none focus:ring-2 focus:ring-red-500 focus:ring-offset-2"
        >
          Delete Account
        </button>
      </div>
    </div>
  );
} 