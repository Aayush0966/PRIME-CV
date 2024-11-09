import { User } from "next-auth";
import { DangerZone } from "./DangerZone";
import { PasswordChangeForm } from "./PasswordChangeForm";

export default function AccountSettings({userData}: {userData: User}) {  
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
        <PasswordChangeForm userId={userData._id} />
        <DangerZone userId={userData._id} />
      </div>
    </div>
  );
}