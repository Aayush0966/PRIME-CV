import { Session, User } from "next-auth";
import { updateProfile } from "@/app/actions/profile";
import { redirect } from "next/navigation";

export default function ProfileSettings({userData, session}: {userData: User, session: Session}) {
 
  async function handleSubmit(formData: FormData) {
        const isUpdated = await updateProfile(formData, session.user._id);

        if (isUpdated.success === true) {
            redirect('/settings?success=Profile updated successfully!');
        } else {
            console.error('Update failed: profile update returned false.');
            redirect('/settings?error=Failed to update profile.');
        }
}


  

  return (
    <form action={handleSubmit}  className="p-6 bg-white/50 dark:bg-gray-800/50 rounded-2xl backdrop-blur-sm border border-gray-100 dark:border-gray-700 space-y-8">
      <div className="flex flex-col md:flex-row md:items-center gap-6">
        <div className="relative group">
          <img
            src={userData.image || '/placeholder-avatar.jpg'}
            alt="Profile"
            className="w-28 h-28 rounded-full object-cover border-4 border-primary/10 dark:border-primary/20 transition-transform group-hover:scale-105"
          />
        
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
            <input
              name="name"
              type="text"
              defaultValue={userData.name || ''}
              placeholder="Enter your full name"
              className="w-full px-4 py-3 rounded-xl border border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900 text-gray-900 dark:text-gray-50 focus:ring-2 focus:ring-primary/20 focus:border-primary dark:focus:border-primary outline-none transition-all"
            />
          </div>
          <div className="space-y-2">
            <input
              name="email"
              type="email"
              defaultValue={userData.email || ''}
              placeholder="Enter your email"
              className="w-full px-4 py-3 rounded-xl border border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900 text-gray-900 dark:text-gray-50 focus:ring-2 focus:ring-primary/20 focus:border-primary dark:focus:border-primary outline-none transition-all"
            />
          </div>
        </div>

        <div className="flex justify-end space-x-4 pt-4">
         
          <button type="submit" className="flex items-center gap-2 bg-primary text-white px-6 py-2.5 rounded-xl hover:bg-primary/90 transition-all hover:scale-105 shadow-lg shadow-primary/25">
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path d="M4.5 12.75l6 6 9-13.5" strokeWidth="2" strokeLinecap="round"/>
            </svg>
            Save Changes
          </button>
        </div>
      </div>
    </form>
  )
}
